-- 旧行读取时使用默认值，不回填或重写学习记录。旧程序仍可按原列名写入。
CREATE TABLE students (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  username TEXT COLLATE NOCASE UNIQUE,
  password_hash TEXT,
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1)),
  ai_enabled INTEGER NOT NULL DEFAULT 0 CHECK (ai_enabled IN (0, 1)),
  login_version INTEGER NOT NULL DEFAULT 0,
  revision INTEGER NOT NULL DEFAULT 0,
  CHECK ((username IS NULL AND password_hash IS NULL AND id = 'original') OR
    (username IS NOT NULL AND password_hash IS NOT NULL))
);
INSERT INTO students (id, name, ai_enabled) VALUES ('original', '原学员', 1);

ALTER TABLE sessions ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE mistakes ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE reviews ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE relapses ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE content_issues ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE topic_checks ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE recordings ADD COLUMN student_id TEXT DEFAULT 'original';
ALTER TABLE shadow_texts ADD COLUMN student_id TEXT DEFAULT 'original';

CREATE INDEX student_sessions ON sessions(student_id, started_at);
CREATE INDEX student_mistakes ON mistakes(student_id, created_at);
CREATE INDEX student_reviews ON reviews(student_id, reviewed_at);
CREATE INDEX student_relapses ON relapses(student_id, occurred_at);
CREATE INDEX student_issues ON content_issues(student_id, resolved_at);
CREATE INDEX student_checks ON topic_checks(student_id);
CREATE INDEX student_recordings ON recordings(student_id, status, created_at);
CREATE INDEX student_texts ON shadow_texts(student_id, created_at);

-- 先保留旧版依赖的全站唯一索引，等能隔离读取的版本发布后再开放第二间课堂。
CREATE UNIQUE INDEX class_active ON sessions(student_id) WHERE finished_at IS NULL;
CREATE UNIQUE INDEX class_takeaway ON mistakes(student_id, target_topic_id, better) WHERE target_topic_id IS NOT NULL;
CREATE UNIQUE INDEX class_pending ON content_issues(student_id, topic_id, line_key, part) WHERE resolved_at IS NULL;
CREATE UNIQUE INDEX class_slot ON recordings(student_id, slot, status);
