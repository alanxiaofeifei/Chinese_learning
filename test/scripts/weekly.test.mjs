import assert from "node:assert/strict";
import { test } from "node:test";
import { gzipSync } from "node:zlib";
import { DATABASE_TABLES } from "../../shared/backup.ts";
import { addDays } from "../../shared/date.ts";
import { readStatus, overdue } from "../../shared/weekly.ts";
import { weeklyBackup, writeStatus } from "../../scripts/weekly.mjs";
import { cloudflare } from "../../scripts/release.mjs";
import { restoreDrill } from "../../scripts/restore-drill.mjs";

const time = new Date("2026-12-27T20:17:00Z");
const monday = "2026-12-28";
const thisWeek = "weekly-" + monday + ".sql.gz";
const data = Buffer.from(DATABASE_TABLES.map((name) => 'CREATE TABLE "' + name + '"(id TEXT);').join("\n"));

function fake({ broken = false, exposed = false, failedRemoval = false } = {}) {
  const objects = new Map();
  const removed = [];
  const api = async (path, method = "GET", body, download) => {
    assert.ok(path.startsWith("/r2/buckets/chinese-learning-backups"));
    if (path.endsWith("/domains/managed")) return { enabled: exposed };
    if (path.endsWith("/domains/custom")) return { domains: [] };
    if (path.includes("/objects?prefix=")) return [...objects.keys()].map((key) => ({ key }));
    if (!path.includes("/objects/")) return {};
    const key = path.split("/").at(-1);
    if (method === "DELETE") {
      if (failedRemoval) throw new Error("暂时不能删除");
      removed.push(key);
      return objects.delete(key);
    }
    if (method === "PUT") return objects.set(key, body);
    assert.ok(download);
    return broken ? Buffer.from("读回异常") : objects.get(key);
  };
  return { api, objects, removed };
}

test("按越南时区跨周，轮换只动周备份，同一周重跑不覆盖", async () => {
  const { api, objects, removed } = fake();
  const preserve = ["before-other.sql", "weekly-other", "weekly-2026-12-27.sql.gz", "weekly-2026-12-21.txt", "restore-check-test.sql.gz"];
  for (const key of preserve) objects.set(key, data);
  const old = Array.from({ length: 14 }, (_, i) => "weekly-" + addDays(monday, -7 * (i + 1)) + ".sql.gz");
  for (const key of old.toReversed()) objects.set(key, gzipSync(data));
  assert.deepEqual(await weeklyBackup(api, "db", time, () => data), { reused: false, retained: 12 });
  assert.deepEqual(removed, old.slice(11));
  assert.ok(objects.has(thisWeek));
  for (const key of preserve) assert.ok(objects.has(key));
  assert.deepEqual(await weeklyBackup(api, "db", new Date("2027-01-02T23:59:59Z"), () => assert.fail("不该再导出")),
    { reused: true, retained: 12 });
  assert.equal(removed.length, 3);
});

test("桶公开、读回损坏、表不全都不能轮换", async () => {
  for (const options of [{ exposed: true }, { broken: true }, {}]) {
    const { api, objects, removed } = fake(options);
    for (let i = 1; i <= 12; i++) objects.set("weekly-" + addDays(monday, -i * 7) + ".sql.gz", data);
    const partial = Buffer.from("CREATE TABLE sessions (id TEXT);");
    await assert.rejects(weeklyBackup(api, "db", time, () => options.broken ? data : partial));
    assert.equal(removed.length, 0);
    if (!options.broken) assert.ok(!objects.has(thisWeek));
  }
});

test("本周已有损坏的文件不会动旧快照，轮换失败会报错", async () => {
  const { api, objects } = fake({ failedRemoval: true });
  objects.set(thisWeek, gzipSync(Buffer.from("部分文件")));
  await assert.rejects(weeklyBackup(api, "db", time), /表不完整/);
  for (let i = 0; i <= 12; i++) objects.set("weekly-" + addDays(monday, -i * 7) + ".sql.gz", gzipSync(data));
  await assert.rejects(weeklyBackup(api, "db", time), /暂时不能删除/);
  assert.equal(objects.size, 13);
});

test("演练只执行字节完全匹配的合成数据库，成功和失败都清掉演练对象", async () => {
  for (const broken of [false, true]) {
    const { api, objects, removed } = fake({ broken });
    if (broken) await assert.rejects(restoreDrill(api), /读回内容不同/);
    else await restoreDrill(api);
    assert.equal(objects.size, 0);
    assert.equal(removed.length, 1);
    assert.match(removed[0], /^restore-check-/);
  }
});

test("私有桶里的状态只含周一和保留份数，延迟到周二才提醒，意外字段不透传", async () => {
  let result;
  const api = async (path, method, data) => {
    assert.ok(path.startsWith("/r2/buckets/chinese-learning-voice"));
    if (path.endsWith("/domains/managed")) return { enabled: false };
    if (path.endsWith("/domains/custom")) return { domains: [] };
    if (path.endsWith("/objects/weekly-status.json")) {
      if (method === "PUT") result = data;
      return result;
    }
  };
  await writeStatus(api, time, 12);
  const stored = JSON.parse(result);
  assert.deepEqual(stored, { monday, retained: 12 });
  assert.deepEqual(readStatus({ ...stored, extra: true }, monday), stored);
  assert.equal(readStatus({ ...stored, retained: 13 }, monday), null);
  assert.equal(readStatus({ ...stored, monday: "2025-00-42" }, monday), null);
  assert.equal(readStatus(stored, "2026-12-27"), null);
  assert.equal(overdue(stored, "2027-01-04"), false);
  assert.equal(overdue(stored, "2027-01-05"), true);
});

test("删除允许 204 空响应，失败结果和不完整的读操作不能当成功", async () => {
  const empty = cloudflare("local", "local", async () => new Response(null, { status: 204 }));
  await empty("/objects/example", "DELETE");
  await assert.rejects(empty("/objects/example", "GET"));
  const denied = cloudflare("local", "local", async () => Response.json({ success: false }));
  await assert.rejects(denied("/objects/example", "DELETE"));
});

test("新增账号后，新备份必须包含学员表，已存的升级前快照仍能校验", async () => {
  const { api, objects } = fake();
  const legacy = Buffer.from(data.toString().replace('CREATE TABLE "students"(id TEXT);', ''));
  objects.set(thisWeek, gzipSync(legacy));
  assert.equal((await weeklyBackup(api, "db", time)).reused, true);
  const next = new Date("2027-01-04T10:00:00Z");
  await assert.rejects(weeklyBackup(api, "db", next, () => legacy), /不完整/);
  assert.equal(objects.size, 1);
});
