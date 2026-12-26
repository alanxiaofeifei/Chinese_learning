-- 旧课没有板书，新课堂第一次写入时才会分配版本号。
ALTER TABLE sessions ADD COLUMN board_text TEXT;
ALTER TABLE sessions ADD COLUMN board_revision INTEGER;
