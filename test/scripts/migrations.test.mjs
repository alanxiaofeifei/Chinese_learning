import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { BACKUP_TABLES, createBackup } from "../../shared/backup.ts";
import { demo } from "../../scripts/demo.mjs";
import { dump } from "../../scripts/restore-data.mjs";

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

test("5.24 的八张表经两次发布后原样导出，新账号没有历史数据，每个课堂保留独立约束", () => {
  const db = new DatabaseSync(":memory:");
  const files = readdirSync("migrations").filter((f) => f.endsWith(".sql")).sort();
  const apply = (file) => db.exec(readFileSync("migrations/" + file, "utf8"));
  try {
    files.slice(0, 8).forEach(apply);
    for (const [table, rows] of Object.entries(demo("2026-09-01"))) {
      const fields = Object.keys(rows[0]);
      const add = db.prepare(`INSERT INTO ${table} (${fields}) VALUES (${fields.map(() => "?")})`);
      for (const row of rows) add.run(...Object.values(row));
    }
    db.exec(`
      UPDATE sessions SET board_text = '模拟板书', board_revision = 3 WHERE id = 'demo-s0';
      INSERT INTO sessions(id,topic_id,held_on,started_at)
        VALUES ('live-a','tea-house','2026-09-01','2026-09-01T11:00:00Z');
      INSERT INTO topic_checks(id,checked_at) VALUES ('tea-house','t1');
      INSERT INTO content_issues(id,topic_id,line_key,part,marked_by,marked_at)
        VALUES ('issue-a','tea-house','title','vi','coach','t1');
      INSERT INTO recordings(id,slot,owner,status,bytes,duration_ms,recorded_on,created_at)
        VALUES ('voice-a','monthly/2026-08','learner','ready',32044,1000,'2026-08-30','t1');
      INSERT INTO shadow_texts(id,owner,title,lines,created_at)
        VALUES ('self-a','coach','演示课文','["吃饭了吗？"]','t1');
    `);
    const old = createBackup(BACKUP_TABLES.map((table) => db.prepare("SELECT * FROM " + table + " ORDER BY id").all()
      .map((row) => ({ ...row }))));
    for (const entries of Object.values(old.tables)) assert.ok(entries.length);
    apply(files[8]);
    assert.deepEqual(dump(db), old);
    apply(files[9]);
    assert.deepEqual(dump(db), old);
    db.exec("INSERT INTO students(id,name,username,password_hash) VALUES ('b','第二间示范课堂','demo-b','placeholder')");
    for (const group of Object.values(dump(db, "b").tables)) assert.equal(group.length, 0);
    db.exec(`
      INSERT INTO sessions(id,topic_id,held_on,started_at,student_id)
        VALUES ('live-b','tea-house','2026-09-01','2026-09-01T11:00:00Z','b');
      INSERT INTO content_issues(id,topic_id,line_key,part,marked_by,marked_at,student_id)
        VALUES ('issue-b','tea-house','title','vi','learner','t2','b');
      INSERT INTO recordings(id,slot,owner,status,bytes,duration_ms,recorded_on,created_at,student_id)
        VALUES ('voice-b','monthly/2026-08','learner','ready',32044,1000,'2026-08-31','t2','b');
    `);
    assert.throws(() => db.exec(`INSERT INTO sessions(id,topic_id,held_on,started_at,student_id)
      VALUES ('extra','tea-house','2026-09-01','t3','b')`), /UNIQUE/);
    assert.deepEqual(dump(db), old);
    assert.equal(dump(db, "b").tables.sessions.length, 1);
    assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
    assert.equal(db.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
  } finally {
    db.close();
  }
});
