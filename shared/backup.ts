// 表名由代码指定。新表必须同步加入名单，所有表都按主键排序，便于校验恢复结果。
export const BACKUP_TABLES = ["sessions", "mistakes", "reviews", "relapses", "content_issues", "topic_checks", "recordings", "shadow_texts"] as const;
export const BACKUP_FORMAT = "chinese-learning-v6";

export function createBackup(rows: unknown[][]) {
  if (rows.length !== BACKUP_TABLES.length) throw new Error("备份表不完整");
  return {
    format: BACKUP_FORMAT,
    tables: Object.fromEntries(BACKUP_TABLES.map((name, i) => [name, rows[i]!])),
  };
}
