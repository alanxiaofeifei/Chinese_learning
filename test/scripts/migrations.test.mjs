import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

test("在原有数据上逐项升级，保留旧值，未知字段留空，旧写法仍可用", () => {
  const db = new DatabaseSync(":memory:");
  const files = readdirSync("migrations").filter((file) => file.endsWith(".sql")).sort();
  const migrate = (file) => db.exec(readFileSync("migrations/" + file, "utf8"));
  migrate(files[0]);
  db.exec(`
    INSERT INTO sessions(id,topic_id,held_on,started_at,finished_at,feedback)
    VALUES ('s','how-was-today','2026-06-01','2026-06-01T11:00:00Z','2026-06-01T12:00:00Z','演示反馈');
    INSERT INTO mistakes(id,session_id,said,better,kind,created_on,created_at)
    VALUES ('m','s','一个衣服','一件衣服','measure','2026-06-01','2026-06-01T11:30:00Z');
    INSERT INTO reviews(id,mistake_id,rating,reviewed_on) VALUES ('r','m','good','2026-06-02');
  `);
  const tables = ["sessions", "mistakes", "reviews"];
  const before = tables.map((t) => db.prepare("SELECT * FROM " + t).all());
  files.slice(1).forEach(migrate);
  tables.forEach((t, i) => {
    const columns = Object.keys(before[i][0]).join(",");
    assert.deepEqual(db.prepare(`SELECT ${columns} FROM ${t}`).all(), before[i]);
  });
  assert.equal(db.prepare("SELECT guess FROM sessions").get().guess, null);
  assert.deepEqual(Object.values(db.prepare("SELECT board_text, board_revision FROM sessions").get()), [null, null]);
  assert.deepEqual(Object.values(db.prepare("SELECT reviewed_at, rated_by, previous_box FROM reviews").get()), [null, null, null]);
  db.exec("INSERT INTO reviews(id,mistake_id,rating,reviewed_on) VALUES ('r2','m','hint','2026-06-03')");
  assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  db.close();
});
