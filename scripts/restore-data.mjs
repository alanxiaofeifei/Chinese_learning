import { isDeepStrictEqual } from "node:util";
import { BACKUP_FORMAT, BACKUP_TABLES, createBackup, lessonRows, ORIGINAL } from "../shared/backup.ts";

export function dump(db, student = ORIGINAL) {
  return createBackup(BACKUP_TABLES.map((table) =>
    lessonRows(table, db.prepare("SELECT * FROM " + table + " WHERE student_id = ? ORDER BY id").all(student))));
}

// 旧 JSON 仍可恢复。只补当时还没有的字段，缺原有字段或多出未知数据仍会拒绝。
function upgrade(input) {
  if (input?.format === "chinese-learning-v1" && input.tables) {
    input = {
      ...input, format: "chinese-learning-v2",
      tables: {
        ...input.tables,
        sessions: input.tables.sessions?.map((s) => ({ takeaways: null, ...s })),
        mistakes: input.tables.mistakes?.map((m) => ({ target_topic_id: null, ...m })),
      },
    };
  }
  if (input?.format === "chinese-learning-v2" && input.tables) {
    input = {
      ...input, format: "chinese-learning-v3",
      tables: { content_issues: [], topic_checks: [], ...input.tables },
    };
  }
  if (input?.format === "chinese-learning-v3" && input.tables) {
    input = { ...input, format: "chinese-learning-v4", tables: { recordings: [], ...input.tables } };
  }
  if (input?.format === "chinese-learning-v4" && input.tables) {
    input = {
      ...input, format: "chinese-learning-v5",
      tables: {
        ...input.tables,
        sessions: input.tables.sessions?.map((s) => ({ board_text: null, board_revision: null, ...s })),
      },
    };
  }
  if (input?.format === "chinese-learning-v5" && input.tables) {
    input = { ...input, format: "chinese-learning-v6", tables: { shadow_texts: [], ...input.tables } };
  }
  // 迁移执行后、旧程序退出前，SELECT * 导出的旧课堂可能带默认学员字段。
  if (input?.format === BACKUP_FORMAT && input.tables) {
    const tables = { ...input.tables };
    for (const key of BACKUP_TABLES) {
      if (!Array.isArray(tables[key])) continue;
      tables[key] = tables[key].map((row) => {
        if (!row || !Object.hasOwn(row, "student_id")) return row;
        if (row.student_id !== ORIGINAL) throw new Error("备份归属不明");
        const original = { ...row };
        delete original.student_id;
        return original;
      });
    }
    return { ...input, tables };
  }
  return input;
}

export function restore(db, input) {
  const data = upgrade(input);
  if (data?.format !== BACKUP_FORMAT || !data.tables ||
      Object.keys(data.tables).length !== BACKUP_TABLES.length) throw new Error("备份格式不对");
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const table of BACKUP_TABLES) {
      if (db.prepare("SELECT 1 FROM " + table + " LIMIT 1").get()) throw new Error("恢复库不为空");
      const rows = data.tables[table];
      if (!Array.isArray(rows)) throw new Error("备份缺表");
      const columns = db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name).filter((key) => key !== "student_id");
      const insert = db.prepare(`INSERT INTO ${table} (${columns.join(",")}) VALUES (${columns.map(() => "?").join(",")})`);
      for (const row of rows) {
        if (!row || !columns.every((key) => Object.hasOwn(row, key))) throw new Error("备份缺列");
        insert.run(...columns.map((key) => row[key]));
      }
    }
    if (db.prepare("PRAGMA foreign_key_check").all().length || !isDeepStrictEqual(dump(db), data)) {
      throw new Error("恢复内容核对失败");
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
