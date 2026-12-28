import { checkTopic } from "../shared/backup.ts";
import type { Recording } from "../shared/voice.ts";
import { PRIVATE_NOTE, type ContentIssue } from "../shared/proofread.ts";
import { undoable } from "./reviews.ts";
import type { Role, Mistake, MistakeKind, Relapse, RemovedMistake, Review, Session } from "../shared/types.ts";

interface SessionRow {
  id: string;
  topic_id: string;
  held_on: string;
  started_at: string;
  finished_at: string | null;
  phrases_used: string;
  takeaways: string | null;
  reviews_cleared: number;
  feedback: string;
  guess: Session["guess"];
  board_text: string | null;
  board_revision: number | null;
  has_board: number;
}

interface MistakeRow {
  id: string;
  session_id: string | null;
  target_topic_id: string | null;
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
  takeaways: r.takeaways ? JSON.parse(r.takeaways) : [],
  reviewsCleared: r.reviews_cleared === 1,
  feedback: r.feedback,
  guess: r.guess,
  ...(r.finished_at
    ? r.has_board ? { hasBoard: true } : {}
    : r.board_revision ? { board: { text: r.board_text ?? "", revision: r.board_revision } } : {}),
});

const toMistake = (r: MistakeRow): Mistake => ({
  id: r.id,
  sessionId: r.session_id,
  targetTopicId: r.target_topic_id ?? undefined,
  said: r.said,
  better: r.better,
  kind: r.kind,
  note: r.note,
  box: r.box,
  dueOn: r.due_on,
  createdOn: r.created_on,
  createdAt: r.created_at,
});

export async function loadAll(db: D1Database, role: Role, today: string, student: string) {
  const [sessions, mistakes, reviews, relapses, removed, undo, issues, checked, recordings] = await db.batch([
    db.prepare(`SELECT id, topic_id, held_on, started_at, finished_at, phrases_used, takeaways,
      reviews_cleared, feedback, guess, board_revision, board_text IS NOT NULL AS has_board,
      CASE WHEN finished_at IS NULL THEN board_text END AS board_text
      FROM sessions WHERE student_id = ? ORDER BY started_at DESC`).bind(student),
    db.prepare("SELECT * FROM mistakes WHERE student_id = ? AND deleted_at IS NULL ORDER BY created_at DESC").bind(student),
    db.prepare(`SELECT id, mistake_id AS mistakeId, rating, reviewed_on AS reviewedOn, rated_by AS ratedBy,
      reviewed_at AS reviewedAt, previous_box AS previousBox, previous_due_on AS previousDueOn FROM reviews WHERE student_id = ? AND undone_at IS NULL ORDER BY reviewed_on DESC, reviewed_at DESC, rowid DESC`).bind(student),
    db.prepare(`SELECT id, mistake_id AS mistakeId, session_id AS sessionId, occurred_on AS occurredOn,
      occurred_at AS occurredAt, previous_box AS previousBox FROM relapses WHERE student_id = ? ORDER BY occurred_at DESC`).bind(student),
    db.prepare(`SELECT id, kind, box, created_on AS createdOn, created_at AS createdAt, deleted_at AS deletedAt
      FROM mistakes WHERE student_id = ? AND deleted_at IS NOT NULL`).bind(student),
    undoable(db, role, today, student),
    db.prepare(`SELECT id, topic_id AS topicId, line_key AS lineKey, part, marked_at AS markedAt, marked_by AS markedBy
      FROM content_issues WHERE student_id = ?1 AND resolved_at IS NULL
        AND (topic_id != ?2 OR EXISTS (SELECT 1 FROM mistakes WHERE student_id = ?1 AND id = line_key AND deleted_at IS NULL))
      ORDER BY marked_at DESC`).bind(student, PRIVATE_NOTE),
    db.prepare("SELECT id FROM topic_checks WHERE student_id = ? AND reopened_at IS NULL").bind(student),
    db.prepare("SELECT id, slot, owner, recorded_on AS recordedOn, duration_ms AS durationMs FROM recordings WHERE student_id = ? AND status = 'ready' AND slot NOT GLOB 'shadow/*' ORDER BY created_at DESC").bind(student),
  ]);
  const cards = (mistakes!.results as MistakeRow[]).map(toMistake);
  return {
    recordings: recordings!.results as Recording[],
    issues: issues!.results as ContentIssue[],
    checkedTopics: (checked!.results as { id: string }[]).map((r) => checkTopic(r.id)),
    sessions: (sessions!.results as SessionRow[]).map(toSession),
    mistakes: cards.filter((m) => !m.targetTopicId),
    takeaways: cards.filter((m) => m.targetTopicId),
    reviewCount: reviews!.results.length,
    undoReviewId: (undo!.results as { id: string }[])[0]?.id ?? null,
    reviews: reviews!.results as Review[],
    relapses: relapses!.results as Relapse[],
    removed: removed!.results as RemovedMistake[],
  };
}

export async function findMistake(db: D1Database, id: string, student: string): Promise<Mistake | null> {
  const row = await db.prepare("SELECT * FROM mistakes WHERE id = ? AND student_id = ? AND deleted_at IS NULL").bind(id, student).first<MistakeRow>();
  return row && toMistake(row);
}
