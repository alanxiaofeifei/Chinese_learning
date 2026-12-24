-- 只记录话题里的位置和问题类别，不接收任意粘贴的学习记录。
CREATE TABLE content_issues (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL,
  line_key TEXT NOT NULL,
  part TEXT NOT NULL,
  marked_by TEXT NOT NULL,
  marked_at TEXT NOT NULL,
  resolved_at TEXT
);
CREATE UNIQUE INDEX one_pending_issue ON content_issues(topic_id, line_key, part) WHERE resolved_at IS NULL;

-- 每次重新发现问题都会重开校对。再次确认前仍显示“还没校对”。
CREATE TABLE topic_checks (
  id TEXT PRIMARY KEY,
  checked_at TEXT NOT NULL,
  reopened_at TEXT
);
