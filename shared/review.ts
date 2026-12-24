import { addDays } from "./date.ts";
import type { Rating } from "./types.ts";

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
