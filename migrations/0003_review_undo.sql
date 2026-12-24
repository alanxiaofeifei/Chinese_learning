-- 保留已经撤销的标记，防止连续撤到更早的记录。
ALTER TABLE reviews ADD COLUMN undone_at TEXT;
CREATE INDEX reviews_last ON reviews(reviewed_at DESC);
