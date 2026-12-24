import { addDays } from "./date.ts";
import type { Mistake, Rating, Snapshot } from "./types.ts";

/**
 * 莱特纳盒子（Leitner）：错句在第 n 级时，隔 INTERVALS[n] 天再复习。
 * 五级都“脱口而出”，就算掌握，不再出现。
 */
export const INTERVALS = [1, 3, 7, 14, 30] as const;
export const MASTERED = INTERVALS.length;

export interface Schedule {
  box: number;
  dueOn: string | null;
}

export function firstReview(today: string): Schedule {
  return { box: 0, dueOn: addDays(today, INTERVALS[0]) };
}

/** again：没想起来，退回第一级；hint：提示后说对，原地再来；good：脱口而出，升一级。 */
export function nextReview(box: number, rating: Rating, today: string): Schedule {
  const next = rating === "good" ? box + 1 : rating === "hint" ? box : 0;
  const wait = INTERVALS[next];
  return wait === undefined ? { box: MASTERED, dueOn: null } : { box: next, dueOn: addDays(today, wait) };
}

export function isDue(dueOn: string | null, today: string): boolean {
  return dueOn !== null && dueOn <= today;
}

export const MAX_TAKEAWAYS = 3;
export const DAILY_LIMIT = 15;

/** 两端共享当天的份额，撤销不占名额。每天给复发和目标句各留三个位置，其余先复习等得最久的。 */
export function reviewQueue(snap: Snapshot) {
  const done = snap.reviews.filter((r) => r.reviewedOn === snap.today);
  const left = Math.max(0, DAILY_LIMIT - done.length);
  if (!left) return [];
  const repeated = new Set(snap.relapses.map((r) => r.mistakeId));
  const targets = new Set(snap.takeaways?.map((m) => m.id));
  const due = [...snap.mistakes, ...(snap.takeaways ?? [])]
    .filter((m) => isDue(m.dueOn, snap.today))
    .sort((a, b) => a.dueOn!.localeCompare(b.dueOn!) || a.id.localeCompare(b.id));
  const selected = new Set<Mistake>();
  for (const group of [repeated, targets]) {
    let slots = MAX_TAKEAWAYS - done.filter((r) => group.has(r.mistakeId)).length;
    for (const m of due) {
      if (slots <= 0) break;
      if (group.has(m.id)) {
        selected.add(m);
        slots--;
      }
    }
  }
  for (const m of due) {
    if (selected.size >= left) break;
    selected.add(m);
  }
  return [...selected].slice(0, left);
}
