import { addDays, weekStart } from "./date.ts";
import type { Mistake, Session, Snapshot } from "./types.ts";

export type Reason = "correction" | "repeat" | "phrase" | "due" | "reviewed" | "late";
export type PracticeNote = { note: Mistake; reason: Reason };

export interface ReviewDay {
  lessons: Session[];
  cards: Map<string, PracticeNote>;
}

/** 以课的当地日期为准。随手记、单独复发和评分按事件当天归档。只引用现有卡片，删掉的原话不会从历史中恢复。 */
export function reviewDays(snap: Snapshot) {
  const days = new Map<string, ReviewDay>();
  const lessons = new Map(snap.sessions.map((s) => [s.id, s.heldOn]));
  const notes = new Map([...snap.mistakes, ...(snap.takeaways ?? [])].map((m) => [m.id, m]));
  const phrases = new Map(snap.takeaways?.map((m) => [m.targetTopicId + "/" + m.better, m]));
  const classDate = (id: string | null, fallback: string) => (id && lessons.get(id)) || fallback;

  function day(date: string): ReviewDay {
    if (!days.has(date)) days.set(date, { lessons: [], cards: new Map() });
    return days.get(date)!;
  }

  function add(date: string, note: Mistake | undefined, reason: Reason) {
    if (!note || date > snap.today) return;
    const { cards } = day(date);
    if (!cards.has(note.id)) cards.set(note.id, { note, reason });
  }

  for (const m of snap.mistakes) add(classDate(m.sessionId, m.createdOn), m, "correction");
  for (const r of snap.relapses) add(classDate(r.sessionId, r.occurredOn), notes.get(r.mistakeId), "repeat");
  for (const s of snap.sessions) {
    if (!s.finishedAt || s.heldOn > snap.today) continue;
    day(s.heldOn).lessons.push(s);
    // 同一句第二次被带走时，共用最早那张卡，但两堂课都能找到。
    for (const zh of s.takeaways ?? []) add(s.heldOn, phrases.get(s.topicId + "/" + zh), "phrase");
  }
  for (const m of snap.takeaways ?? []) add(classDate(m.sessionId, m.createdOn), m, "phrase");
  // 到期后还没评的、当天已经练过的也能再练。同一天的同一张卡只出现一次。
  for (const m of notes.values()) if (m.dueOn) add(m.dueOn, m, "due");
  for (const r of snap.reviews) {
    const note = notes.get(r.mistakeId);
    add(r.reviewedOn, note, "reviewed");
    // 周六补评周五到期的卡。回到周五仍能找到，老记录没留日期就不猜。
    if (r.previousDueOn && r.previousDueOn < r.reviewedOn) add(r.previousDueOn, note, "late");
  }
  return { days, dates: [...days.keys()].sort() };
}

export function dayFromHash(hash: string) {
  const date = /^#day-([1-9]\d{3}-\d{2}-\d{2})$/.exec(hash)?.[1];
  if (!date || !Number.isFinite(Date.parse(date))) return;
  if (addDays(date, 0) === date) return date;
}

export function monthGrid(month: string) {
  const first = month + "-01";
  const start = weekStart(first);
  const next = addDays(first, 31).slice(0, 7);
  const dates = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  return { dates, previous: addDays(first, -1).slice(0, 7), next };
}
