-- 0009 已建立同等的分学员唯一索引。本版只移除旧全站限制，不删除记录。
DROP INDEX sessions_one_active;
DROP INDEX takeaway_once;
DROP INDEX one_pending_issue;
DROP INDEX recordings_by_slot;
