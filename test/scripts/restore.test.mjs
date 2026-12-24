import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";
import { dump, restore } from "../../scripts/restore-data.mjs";
import { demo } from "../../scripts/demo.mjs";
import { BACKUP_TABLES } from "../../shared/backup.ts";

function database() {
  const db = new DatabaseSync(":memory:");
  for (const f of readdirSync("migrations").filter((n) => n.endsWith(".sql")).sort()) {
    db.exec(readFileSync("migrations/" + f, "utf8"));
  }
  return db;
}

test("导出、恢复、再导出，三个月的所有表和字段逐项相同", () => {
  const source = database();
  const tables = source.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all();
  assert.deepEqual(tables.map((row) => row.name).sort(), [...BACKUP_TABLES].sort());
  for (const [table, rows] of Object.entries(demo("2026-09-01"))) {
    const fields = Object.keys(rows[0]);
    const insert = source.prepare(`INSERT INTO ${table} (${fields}) VALUES (${fields.map(() => "?")})`);
    for (const row of rows) insert.run(...Object.values(row));
  }
  const file = JSON.parse(JSON.stringify(dump(source)));
  const target = database();
  restore(target, file);
  assert.deepEqual(dump(target), file);
  assert.throws(() => restore(target, file), /不为空/);
  assert.deepEqual(dump(target), file);
  const bad = database();
  delete file.tables.reviews[2].reviewed_on;
  assert.throws(() => restore(bad, file), /缺列/);
  assert.equal(dump(bad).tables.sessions.length, 0);
  source.close();
  target.close();
  bad.close();
});
