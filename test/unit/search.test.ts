import { describe, expect, it } from "vitest";
import { findNotes } from "../../shared/search.ts";
import type { Mistake } from "../../shared/types.ts";
import { demoState } from "../demo-state.mjs";

const today = "2026-09-10";
const notes: Mistake[] = demoState(today).mistakes.slice(0, 100).map((m: Mistake) => ({ ...m, dueOn: "2026-10-01" }));
const found = (query: string) => findNotes(notes, today, query, "all");

describe("错句本搜索", () => {
  it("第 99 句仍不执行搜索，第 100 句可搜原话、改法、说明", () => {
    expect(findNotes(notes.slice(0, 99), today, "不存在", "all").searching).toBe(false);
    expect(found("不存在").visible).toHaveLength(0);
    expect(found("吃饭在家").visible[0]?.kind).toBe("order");
    expect(found("在 家，吃饭").visible[0]?.kind).toBe("order");
    expect(found("动作前面").visible[0]?.kind).toBe("order");
    expect(findNotes(notes, today, "衣服", "natural").visible).toHaveLength(0);
  });

  it("全半角与大小写、到期结果单列，空词不暴露答案", () => {
    const example = { ...notes[0]!, note: "ABC 练习", dueOn: today };
    const list = [example, ...notes.slice(1)];
    expect(findNotes(list, today, "ａｂＣ", "all")).toEqual({ visible: [], due: [example], searching: true });
    expect(findNotes(list, today, "， 。 ", "all").due).toHaveLength(0);
    expect(findNotes(list, today, "", "all").visible).toHaveLength(99);
  });
});
