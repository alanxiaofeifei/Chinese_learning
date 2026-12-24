-- 一次聊天。finished_at 为空表示正在进行；同一时间只允许一场。
CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL,
  held_on TEXT NOT NULL,                      -- 当地日期 YYYY-MM-DD
  started_at TEXT NOT NULL,                   -- ISO 8601 UTC
  finished_at TEXT,
  phrases_used TEXT NOT NULL DEFAULT '[]',    -- 用上的目标句，JSON 数组
  reviews_cleared INTEGER NOT NULL DEFAULT 0, -- 收工时到期的错句是否已复习完
  feedback TEXT NOT NULL DEFAULT ''
);
CREATE UNIQUE INDEX sessions_one_active ON sessions ((1)) WHERE finished_at IS NULL;

-- 错句本。session_id 为空表示工作中随手记的。
CREATE TABLE mistakes (
  id TEXT PRIMARY KEY,
  session_id TEXT REFERENCES sessions (id) ON DELETE SET NULL,
  said TEXT NOT NULL,
  better TEXT NOT NULL,
  kind TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  box INTEGER NOT NULL DEFAULT 0,             -- 复习等级，见 shared/review.ts
  due_on TEXT,                                -- 为空表示已掌握
  created_on TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX mistakes_due ON mistakes (due_on);

CREATE TABLE reviews (
  id TEXT PRIMARY KEY,
  mistake_id TEXT NOT NULL REFERENCES mistakes (id) ON DELETE CASCADE,
  rating TEXT NOT NULL,
  reviewed_on TEXT NOT NULL
);
