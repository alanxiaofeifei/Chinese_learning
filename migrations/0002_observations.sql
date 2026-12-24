-- 旧记录没有听者感受和评分细节，不回填。
ALTER TABLE sessions ADD COLUMN guess TEXT CHECK (guess IN ('rare', 'sometimes', 'often'));
ALTER TABLE reviews ADD COLUMN rated_by TEXT CHECK (rated_by IN ('coach', 'learner'));
ALTER TABLE reviews ADD COLUMN reviewed_at TEXT;
ALTER TABLE reviews ADD COLUMN previous_box INTEGER;
ALTER TABLE reviews ADD COLUMN previous_due_on TEXT;
ALTER TABLE mistakes ADD COLUMN deleted_at TEXT;

CREATE TABLE relapses (
  id TEXT PRIMARY KEY,
  mistake_id TEXT NOT NULL REFERENCES mistakes(id) ON DELETE CASCADE,
  session_id TEXT REFERENCES sessions(id) ON DELETE SET NULL,
  occurred_on TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  previous_box INTEGER NOT NULL
);
CREATE INDEX relapses_mistake ON relapses(mistake_id, occurred_at);
CREATE INDEX reviews_mistake ON reviews(mistake_id, reviewed_at);
