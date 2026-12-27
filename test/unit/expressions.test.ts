import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { EXPRESSIONS, expressionLine, kinds, listeners } from "../../content/expressions.ts";
import { lineParts } from "../../shared/proofread.ts";

describe("地道说法", () => {
  const cards = Object.values(EXPRESSIONS).flat();

  it("每课两张，六类都有可选内容，词目不会互相覆盖", () => {
    expect(Object.keys(EXPRESSIONS)).toEqual(TOPICS.map((t) => t.id));
    const old = TOPICS.filter((t) => t.floor <= 10).flatMap((t) => EXPRESSIONS[t.id]!);
    expect(new Set(old.map((c) => c.term)).size).toBe(100);
    expect(old.filter((c) => c.kind === "成语")).toHaveLength(22);
    const throughEleven = TOPICS.filter((t) => t.floor <= 11).flatMap((t) => EXPRESSIONS[t.id]!);
    expect(new Set(throughEleven.map((c) => c.term)).size).toBe(110);
    expect(throughEleven.filter((c) => c.kind === "成语")).toHaveLength(24);
    expect(new Set(cards.map((c) => c.term)).size).toBe(120);
    expect(cards.filter((c) => c.kind === "成语")).toHaveLength(26);
    expect(Object.keys(kinds)).toEqual(["习语", "成语", "俗语", "歇后语", "流行表达", "网络用语"]);
    for (const kind of Object.keys(kinds)) expect(cards.filter((c) => c.kind === kind).length).toBeGreaterThanOrEqual(10);
    for (const { id } of TOPICS) expect(EXPRESSIONS[id]).toHaveLength(2);
  });

  it("先给情境，例句用上词目，换听众时换一种说法，歇后语可以先猜下半句", () => {
    for (const card of cards) {
      expect(card.cue.zh).not.toContain(card.term);
      expect(card.spoken.zh).toContain(card.term);
      expect(card.retell.zh).not.toContain(card.term);
      expect(card.term.includes("——")).toBe(card.kind === "歇后语");
      if (card.kind === "歇后语") {
        const parts = card.term.split("——");
        expect(parts).toHaveLength(2);
        expect(parts.every(Boolean)).toBe(true);
        expect(card.cue.zh).not.toContain(parts[1]);
      }
      for (const line of [kinds[card.kind], listeners[card.listener], card.cue, card.spoken, card.usage, card.retell]) {
        expect(line.zh).toMatch(/\p{Script=Han}/u);
        expect(line.en).toMatch(/[a-z]/i);
        expect(line.vi).toMatch(/[a-z]/i);
        expect(new Set([line.zh.trim(), line.en.trim(), line.vi.trim()]).size).toBe(3);
      }
    }
  });

  it("按课内序号定位，不受全站分类和列表顺序影响", () => {
    for (const [topicId, pair] of Object.entries(EXPRESSIONS)) {
      for (const [i, card] of pair.entries()) {
        expect(expressionLine(topicId, "term-" + i)).toEqual({ zh: card.term });
        expect(lineParts(expressionLine(topicId, "term-" + i)!)).toEqual(["zh", "pinyin"]);
        for (const part of ["cue", "spoken", "usage", "retell"] as const) {
          const line = expressionLine(topicId, part + "-" + i);
          expect(line).toEqual(card[part]);
          expect(lineParts(line!)).toEqual(["zh", "pinyin", "en", "vi"]);
        }
      }
    }
    for (const key of ["cue-00", "usage-2", "spoken-1-0", "retell", "other-0"]) {
      expect(expressionLine("pin-trade", key)).toBeUndefined();
    }
    expect(expressionLine("missing", "term-0")).toBeUndefined();
  });
});
