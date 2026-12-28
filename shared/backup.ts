// 教练下载每位学员的 v6 学习记录。账号和密码校验值只在私有整库备份中。
export const BACKUP_TABLES = ["sessions", "mistakes", "reviews", "relapses", "content_issues", "topic_checks", "recordings", "shadow_texts"] as const;
export const DATABASE_TABLES = [...BACKUP_TABLES, "students"] as const;
export const ORIGINAL = "original";

// 校对表的历史主键就是话题名。新课堂内部加前缀，导出和界面始终使用原话题名。
export function checkKey(student: string, topic: string) {
  return student === ORIGINAL ? topic : student + ":" + topic;
}

export function checkTopic(id: string) {
  return id.slice(id.indexOf(":") + 1);
}

export function lessonRows(table: string, rows: Record<string, unknown>[]) {
  return rows.map((row) => {
    const data = { ...row };
    delete data.student_id;
    if (table === "topic_checks") data.id = checkTopic(String(row.id));
    return data;
  });
}

export const BACKUP_FORMAT = "chinese-learning-v6";

export function createBackup(rows: unknown[][]) {
  if (rows.length !== BACKUP_TABLES.length) throw new Error("备份表不完整");
  return {
    format: BACKUP_FORMAT,
    tables: Object.fromEntries(BACKUP_TABLES.map((name, i) => [name, rows[i]!])),
  };
}
