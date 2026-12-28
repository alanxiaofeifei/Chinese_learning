import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readdirSync, readFileSync } from "node:fs";
import { dump, restore } from "../../scripts/restore-data.mjs";
import { demo } from "../../scripts/demo.mjs";
import { DATABASE_TABLES } from "../../shared/backup.ts";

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
  assert.deepEqual(tables.map((row) => row.name).sort(), [...DATABASE_TABLES].sort());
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

test("目标句功能上线之前的 JSON 能直接导入新库，旧字段仍严格校验", () => {
  const db = database();
  const file = {
    format: "chinese-learning-v1",
    tables: {
      sessions: [{ id: "s", topic_id: "what-to-eat", held_on: "2026-12-25", started_at: "2026-12-25T11:00:00Z",
        finished_at: null, phrases_used: "[]", feedback: "", reviews_cleared: 0, guess: null }],
      mistakes: [{ id: "m", session_id: "s", said: "我吃饭在家。", better: "我在家吃饭。", kind: "order", note: "",
        box: 0, due_on: "2026-12-26", created_on: "2026-12-25", created_at: "2026-12-25T11:20:00Z", deleted_at: null }],
      reviews: [], relapses: [],
    },
  };
  restore(db, file);
  assert.deepEqual(dump(db).tables.sessions, [{ ...file.tables.sessions[0], takeaways: null, board_text: null, board_revision: null }]);
  assert.deepEqual(dump(db).tables.mistakes, [{ ...file.tables.mistakes[0], target_topic_id: null }]);
  db.close();
  const bad = database();
  delete file.tables.mistakes[0].better;
  assert.throws(() => restore(bad, file), /缺列/);
  assert.equal(dump(bad).tables.sessions.length, 0);
  bad.close();
});

test("旧课不添板书，新课的换行和版本能完整恢复，发布过渡时也保留新列", () => {
  const source = database();
  source.exec("INSERT INTO sessions(id,topic_id,held_on,started_at) VALUES ('s','what-to-eat','2026-12-25','2026-12-25T11:00:00Z')");
  const old = dump(source);
  old.format = "chinese-learning-v4";
  delete old.tables.sessions[0].board_text;
  delete old.tables.sessions[0].board_revision;
  const before = database();
  restore(before, old);
  assert.deepEqual(dump(before), dump(source));
  source.prepare("UPDATE sessions SET board_text=?, board_revision=2").run("饭好了。\n快来吃！");
  const file = dump(source);
  for (const format of [file.format, "chinese-learning-v4"]) {
    const target = database();
    restore(target, { ...file, format });
    assert.deepEqual(dump(target), file);
    target.close();
  }
  before.close();
  source.close();
});

test("校对前的 JSON 仍可导入，新 JSON 包含校对表和待改项", () => {
  const source = database();
  const old = dump(source);
  old.format = "chinese-learning-v2";
  delete old.tables.content_issues;
  delete old.tables.topic_checks;
  delete old.tables.recordings;
  restore(source, old);
  source.exec("INSERT INTO topic_checks (id, checked_at) VALUES ('t', '2026-12-25T11:00:00Z')");
  source.exec("INSERT INTO content_issues (id, topic_id, line_key, part, marked_by, marked_at) VALUES ('i', 't2', 'title', 'zh', 'learner', '2026-12-25T11:00:00Z')");
  const target = database();
  const file = dump(source);
  restore(target, file);
  assert.deepEqual(dump(target), file);
  source.close();
  target.close();
});

test("录音上线前的 JSON 仍能导入，录音目录能完整往返", () => {
  const source = database();
  const old = dump(source);
  old.format = "chinese-learning-v3";
  delete old.tables.recordings;
  restore(source, old);
  assert.deepEqual(dump(source).tables.recordings, []);
  source.exec("INSERT INTO recordings(id,slot,owner,status,bytes,duration_ms,recorded_on,created_at) VALUES ('example', 'homework/demo', 'learner', 'ready', 32044, 1000, '2026-12-25', '2026-12-25T15:00:00Z')");
  const target = database();
  const file = dump(source);
  restore(target, file);
  assert.deepEqual(dump(target), file);
  source.close();
  target.close();
});

test("旧版备份没有跟读表可以恢复，新版保留课文、分句和归属", () => {
  const source = database();
  const old = dump(source);
  old.format = "chinese-learning-v5";
  delete old.tables.shadow_texts;
  restore(source, old);
  assert.deepEqual(dump(source).tables.shadow_texts, []);
  source.exec(`INSERT INTO shadow_texts(id,owner,title,lines,created_at) VALUES ('test','learner','早茶','["这是什么？","虾饺。"]','2026-12-27T00:00:00Z')`);
  const current = dump(source);
  const target = database();
  restore(target, current);
  assert.deepEqual(dump(target), current);
  source.close();
  target.close();
});

test("独立导出只带本课学习表，旧版过渡文件能恢复，不能混入其他课堂", () => {
  const source = database();
  const target = database();
  const old = database();
  source.exec(`INSERT INTO students (id, name, username, password_hash) VALUES ('other', '示例', 'sample', 'placeholder');
    INSERT INTO sessions(id, topic_id, held_on, started_at, finished_at) VALUES ('a','tea-house','2026-12-27','t1','t2');
    INSERT INTO sessions(id, student_id, topic_id, held_on, started_at) VALUES ('b','other','tea-house','2026-12-28','t3');
    INSERT INTO topic_checks(id, student_id, checked_at) VALUES ('other:tea-house','other','t4');`);
  const file = dump(source, "other");
  assert.deepEqual(file.tables.sessions.map((r) => r.id), ["b"]);
  assert.deepEqual(file.tables.topic_checks.map((r) => r.id), ["tea-house"]);
  assert.doesNotMatch(JSON.stringify(file), /other|placeholder|password_hash|student_id/);
  restore(target, file);
  assert.deepEqual(dump(target), file);
  const transitional = dump(source);
  transitional.tables.sessions[0].student_id = "other";
  assert.throws(() => restore(old, transitional), /归属/);
  transitional.tables.sessions[0].student_id = "original";
  restore(old, transitional);
  assert.deepEqual(dump(old), dump(source));
  for (const db of [source, target, old]) db.close();
});
