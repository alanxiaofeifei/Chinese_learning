-- 录音字节只在私有 R2。一个位置可以边重录边听原件，提交成功后旧文件进入清理队列。
CREATE TABLE recordings (
  id TEXT PRIMARY KEY,
  slot TEXT,
  owner TEXT NOT NULL CHECK(owner IN ('learner', 'coach')),
  status TEXT NOT NULL CHECK(status IN ('saving', 'ready', 'retired')),
  bytes INTEGER NOT NULL,
  duration_ms INTEGER NOT NULL,
  recorded_on TEXT NOT NULL,
  created_at TEXT NOT NULL,
  CHECK ((slot IS NULL) = (status = 'retired'))
);

CREATE UNIQUE INDEX recordings_by_slot ON recordings(slot, status);
CREATE INDEX recordings_pending ON recordings(status, created_at);
