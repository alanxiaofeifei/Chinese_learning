import { gzipSync, gunzipSync } from "node:zlib";
import { APP_TIMEZONE } from "../timezone.ts";
import { localDate, weekStart } from "../shared/date.ts";
import { BACKUP_TABLES, DATABASE_TABLES } from "../shared/backup.ts";
import { RETAIN, WEEKLY_STATUS } from "../shared/weekly.ts";
import { exportSql, privateBucket } from "./release.mjs";

const PREFIX = "weekly-";

// 只管理规定命名的周一快照。迁移前的备份、恢复演练文件和其他对象绝不参与轮换。
function snapshots(rows, through) {
  if (!Array.isArray(rows) || rows.length >= 1000) throw new Error("周备份目录需要核对");
  const names = [];
  for (const { key } of rows) {
    const day = /^weekly-(\d{4}-\d\d-\d\d)\.sql\.gz$/.exec(key)?.[1];
    if (!day || day > through || !Number.isFinite(Date.parse(day))) continue;
    if (weekStart(day) === day) names.push(key);
  }
  return [...new Set(names)].sort().reverse();
}

function checkTables(sql, required = DATABASE_TABLES) {
  // 只识别建表语句，不执行线上导出的 SQL。
  const tables = new Set(Array.from(sql.toString().matchAll(
    /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:"|`|\[)?(\w+)/gi,
  ), (m) => m[1]));
  if (!required.every((name) => tables.has(name))) throw new Error("周备份表不完整");
}

export async function roundTrip(api, path, source) {
  const packed = gzipSync(source);
  await api(path, "PUT", packed);
  const stored = await api(path, "GET", undefined, true);
  if (!packed.equals(stored)) throw new Error("R2 读回内容不同");
  const unpacked = gunzipSync(stored);
  if (!unpacked.equals(source)) throw new Error("还原后内容不同");
  return unpacked;
}

export async function weeklyBackup(api, database, time = new Date(), getSql = exportSql) {
  const day = weekStart(localDate(time, APP_TIMEZONE));
  const name = PREFIX + day + ".sql.gz";
  const root = await privateBucket(api) + "/objects";
  const list = async () => snapshots(await api(root + "?prefix=" + PREFIX + "&per_page=1000"), day);
  const path = root + "/" + name;
  const existing = await list();
  const reused = existing.includes(name);
  if (reused) {
    // 同周重试先核对已有备份，可以接着完成上次中断的轮换。
    // 账号功能上线前已生成的同周文件只有八张学习表。
    checkTables(gunzipSync(await api(path, "GET", undefined, true)), day <= "2026-12-28" ? BACKUP_TABLES : DATABASE_TABLES);
  } else {
    const sql = await getSql(api, database);
    checkTables(sql);
    await roundTrip(api, path, sql);
  }
  const verified = await list();
  if (verified[0] !== name) throw new Error("本周文件没有出现在目录中");
  for (const key of verified.slice(RETAIN)) await api(root + "/" + key, "DELETE");
  if (verified.length > RETAIN && (await list()).length !== RETAIN) throw new Error("周备份轮换未完成");
  return { reused, retained: Math.min(RETAIN, verified.length) };
}

// 只写一个无学习内容的状态文件，不给站点 Worker 读取整个备份桶的权限。
export async function writeStatus(api, time, retained) {
  const root = await privateBucket(api, "chinese-learning-voice");
  const path = root + "/objects/" + WEEKLY_STATUS;
  const monday = weekStart(localDate(time, APP_TIMEZONE));
  const marker = Buffer.from(JSON.stringify({ monday, retained }));
  await api(path, "PUT", marker);
  if (!marker.equals(await api(path, "GET", undefined, true))) throw new Error("状态未确认");
}
