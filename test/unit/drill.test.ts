import { describe, expect, it } from "vitest";
import { variations } from "../../content/drillCopy.ts";
import { drillPlan, fillBlank } from "../../shared/drill.ts";
import { recentFocus } from "../../shared/stats.ts";
import type { Mistake, Snapshot } from "../../shared/types.ts";
import { demoState } from "../demo-state.mjs";

const sample = () => demoState() as Snapshot;
describe("专项小练", () => {
  it("29 句加上带走的目标句和删除记录仍不开，30 句才开", () => {
    const s = sample();
    s.mistakes = s.mistakes.slice(0, 30);
    const last = s.mistakes.pop()!;
    s.takeaways = [{ ...last, targetTopicId: "what-to-eat" }];
    s.removed = [{ ...last, deletedAt: "2026-09-01T11:00:00Z" }];
    expect(drillPlan(s)).toBeNull();
    s.mistakes.push({ ...last, id: "new" });
    expect(drillPlan(s)?.examples).toHaveLength(2);
  });

  it("从和备课一致的两类里选，优先非到期句子，练习不改任何评分", () => {
    const s = sample();
    const before = structuredClone(s);
    const plan = drillPlan(s)!;
    expect(plan.recent).toBe(true);
    expect(plan.examples.map((m) => m.kind)).toEqual(recentFocus(s).focus.map((g) => g.kind));
    for (const m of plan.examples) {
      expect(s.mistakes).toContain(m);
      expect(!m.dueOn || m.dueOn > s.today).toBe(true);
      const cue = variations[m.kind];
      expect(cue.zh && cue.en && cue.vi).toBeTruthy();
    }
    expect(s).toEqual(before);
  });

  it("只有一类、近期样本少、全到期，仍能从历史选两个不同的例子", () => {
    const s = sample();
    s.today = "2028-02-03";
    s.mistakes = s.mistakes.map((m): Mistake => ({ ...m, kind: "tone", dueOn: s.today }));
    const plan = drillPlan(s)!;
    expect(plan.recent).toBe(false);
    expect(plan.examples[0]!.better).not.toBe(plan.examples[1]!.better);
    expect(plan.examples.every((m) => m.kind === "tone")).toBe(true);
  });

  it.each([
    ["雨下很大。", "雨下得很大。", "雨下____很大。"],
    ["买了两个衣服。", "买了两件衣服。", "买了两____衣服。"],
    ["我没去过了。", "我没去过。", "我没去____。"],
    ["喝汤", "喝汤", "喝____"],
    ["新鞋子", "鞋子新", "____"],
    ["我想🈳", "我想走", "我想____"],
  ])("把原话“%s”变成口头填空", (from, to, result) => {
    expect(fillBlank(from, to)).toBe(result);
  });
});
