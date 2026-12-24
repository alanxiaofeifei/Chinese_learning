import { readFileSync } from "node:fs";
import { localDatabase, localOnly } from "./local-db.mjs";
import { restore } from "./restore-data.mjs";

const [file, ...extra] = process.argv.slice(2);
localOnly(extra);
if (!file || file.startsWith("-") || !file.endsWith(".json")) throw new Error("用法：npm run restore -- 文件.json");
const db = localDatabase("restore");
try {
  restore(db, JSON.parse(readFileSync(file, "utf8")));
  console.log("已恢复到独立的 .cloudflare/restore，并逐项核对通过。开发库和线上库未改动。");
} catch {
  console.error("恢复失败。请检查格式和完整性，目标库必须为空。未覆盖已有数据。");
  process.exitCode = 1;
} finally {
  db.close();
}
