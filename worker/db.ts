import type { Mistake, MistakeKind, Session } from "../shared/types.ts";

interface SessionRow {
  id: string;
  topic_id: string;
  held_on: string;
  started_at: string;
  finished_at: string | null;
  phrases_used: string;
  reviews_cleared: number;
  feedback: string;
}

interface MistakeRow {
  id: string;
  session_id: string | null;
  said: string;
  better: string;
  kind: MistakeKind;
  note: string;
  box: number;
  due_on: string | null;
  created_on: string;
  created_at: string;
}

const toSession = (r: SessionRow): Session => ({
  id: r.id,
  topicId: r.topic_id,
  heldOn: r.held_on,
  startedAt: r.started_at,
  finishedAt: r.finished_at,
  phrasesUsed: JSON.parse(r.phrases_used),
  reviewsCleared: r.reviews_cleared === 1,
  feedback: r.feedback,
});

const toMistake = (r: MistakeRow): Mistake => ({
  id: r.id,
  sessionId: r.session_id,
  said: r.said,
  better: r.better,
  kind: r.kind,
  note: r.note,
  box: r.box,
  dueOn: r.due_on,
  createdOn: r.created_on,
  createdAt: r.created_at,
});

export async function loadAll(db: D1Database) {
  const [sessions, mistakes, reviews] = await db.batch([
    db.prepare("SELECT * FROM sessions ORDER BY started_at DESC"),
    db.prepare("SELECT * FROM mistakes ORDER BY created_at DESC"),
    db.prepare("SELECT count(*) AS n FROM reviews"),
  ]);
  return {
    sessions: (sessions!.results as SessionRow[]).map(toSession),
    mistakes: (mistakes!.results as MistakeRow[]).map(toMistake),
    reviewCount: (reviews!.results as { n: number }[])[0]!.n,
  };
}

export async function findMistake(db: D1Database, id: string): Promise<Mistake | null> {
  const row = await db.prepare("SELECT * FROM mistakes WHERE id = ?").bind(id).first<MistakeRow>();
  return row && toMistake(row);
}
