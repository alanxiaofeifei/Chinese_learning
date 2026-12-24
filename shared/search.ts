import { isDue } from "./review.ts";
import type { Mistake, MistakeKind } from "./types.ts";

export const SEARCH_THRESHOLD = 100;

function normalize(s: string) {
  return s.normalize("NFKC").toLowerCase().replace(/[\s\p{P}]+/gu, "");
}

/** 只在当前页面匹配，搜索词不放进地址栏、存储或请求。到期的命中单列，默认不揭晓。 */
export function findNotes(notes: Mistake[], today: string, query: string, kind: MistakeKind | "all") {
  const needle = notes.length >= SEARCH_THRESHOLD ? normalize(query) : "";
  const visible: Mistake[] = [], due: Mistake[] = [];
  for (const m of notes) {
    if (kind !== "all" && kind !== m.kind) continue;
    if (needle && ![m.said, m.better, m.note].some((s) => normalize(s).includes(needle))) continue;
    if (isDue(m.dueOn, today)) {
      if (needle) due.push(m);
    } else visible.push(m);
  }
  return { searching: !!needle, visible, due };
}
