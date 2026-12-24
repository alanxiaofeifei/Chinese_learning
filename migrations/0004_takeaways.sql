-- 目标句和错句共用排期、评分、撤销。在快照中分开，不能把目标句算成说错的话。
ALTER TABLE sessions ADD COLUMN takeaways TEXT;
ALTER TABLE mistakes ADD COLUMN target_topic_id TEXT;
CREATE UNIQUE INDEX takeaway_once ON mistakes(target_topic_id, better) WHERE target_topic_id IS NOT NULL;
CREATE INDEX reviews_day ON reviews(reviewed_on) WHERE undone_at IS NULL;
