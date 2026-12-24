import { isDue, MASTERED } from "./review.ts";
import { recentFocus } from "./stats.ts";
import { MISTAKE_KINDS, type Mistake, type MistakeKind, type Snapshot } from "./types.ts";

export const DRILL_THRESHOLD = 30;
export const DRILL_SECONDS = 5 * 60;

/** 挖掉和原话不同的部分。遇到删字或声调练习，至少遮住一个有读音的字。 */
export function fillBlank(said: string, better: string) {
  const from = Array.from(said.trim());
  const to = Array.from(better.trim());
  let start = 0, tail = 0;
  while (start < to.length && to[start] === from[start]) start++;
  while (tail < to.length - start && tail < from.length - start && to.at(-tail - 1) === from.at(-tail - 1)) tail++;
  let end = to.length - tail;
  if (!to.slice(start, end).some((c) => /[\p{L}\p{N}]/u.test(c))) {
    const letters = to.map((c, i) => (/[\p{L}\p{N}]/u.test(c) ? i : -1)).filter((i) => i >= 0);
    const index = letters.find((i) => i >= start) ?? letters.at(-1);
    if (index === undefined) return "____";
    start = index;
    end = index + 1;
  }
  return [...to.slice(0, start), "____", ...to.slice(end)].join("");
}

export function drillPlan(snap: Snapshot) {
  if (snap.mistakes.length < DRILL_THRESHOLD) return null;
  const recent = recentFocus(snap);
  const priority = recent.focus.map((g) => g.kind);
  const latest = new Map<string, string>();
  for (const r of snap.relapses) {
    if (r.occurredAt > (latest.get(r.mistakeId) ?? "")) latest.set(r.mistakeId, r.occurredAt);
  }

  // 近期样本少、原话已删或只剩一类时，用仍有原话的历史记录补足，不把它说成近期趋势。
  const kinds = Object.keys(MISTAKE_KINDS) as MistakeKind[];
  const groups = kinds.map((kind) => {
    const rows = snap.mistakes.filter((m) => m.kind === kind);
    const rank = priority.indexOf(kind);
    return { rows, rank: rank < 0 ? priority.length : rank };
  }).filter((g) => g.rows.length)
    .sort((a, b) => a.rank - b.rank || b.rows.length - a.rows.length);

  // 尽量不提前给出今天要复习的题，余下优先未掌握、最近又犯或刚记下的。
  const due = (m: Mistake) => Number(isDue(m.dueOn, snap.today));
  const last = (m: Mistake) => latest.get(m.id) ?? m.createdAt;
  function order(a: Mistake, b: Mistake) {
    return due(a) - due(b) || Number(a.box >= MASTERED) - Number(b.box >= MASTERED) ||
      last(b).localeCompare(last(a)) || a.id.localeCompare(b.id);
  }
  const first = groups[0]!.rows.sort(order)[0]!;
  const second = groups[1]?.rows.sort(order)[0] ??
    groups[0]!.rows.find((m) => m.better !== first.better) ?? groups[0]!.rows[1]!;
  const examples = [first, second];
  return { examples, recent: examples.every((m) => priority.includes(m.kind)) };
}
