import { describe, expect, it } from "vitest";
import { EXPRESSIONS } from "../../content/expressions.ts";
import { sourcesFor, type Practice } from "../../shared/examples.ts";
import { expressionIndex, expressionTexts, newExamples, requestedExpression } from "../../shared/expressionReview.ts";
import { buildReadings, practicePinyin } from "../../shared/practicePinyin.ts";
import { annotate } from "../../src/pinyin.ts";

const cards = Object.values(EXPRESSIONS).flat();
const index = expressionIndex(cards);
const lookup = (input: Practice) => requestedExpression(sourcesFor(input), index);

describe("复习教练点出的说法", () => {
  it("每个词目都能从板书或反馈定位，歇后语可以只写上半句", () => {
    for (const card of cards) {
      const { term } = card;
      expect(lookup({ text: term, board: true })?.term).toBe(term);
      expect(lookup({ text: "下次试试“" + term + "”。" })?.term).toBe(term);
      expect(lookup({ text: term.split("——")[0] + "——？" })?.term).toBe(term);
      expect(newExamples(card, sourcesFor({ text: term }))).toEqual([card.spoken, card.retell]);
    }
    for (const card of cards) {
      const written = sourcesFor({ text: card.spoken.zh });
      expect(requestedExpression(written, index)?.term).toBe(card.term);
      expect(newExamples(card, written)).toEqual([card.retell]);
    }
  });

  it("只认教练明确点出的词，保留原句。旧说法、错句原话、引号外的普通用法都不乱套", () => {
    expect(lookup({ text: "今天试试ＡＩ味儿！" })?.term).toBe("AI 味儿");
    expect(lookup({ text: "加油。下次练习「吃谷」。" })).toEqual({ term: "吃谷", source: { text: "下次练习「吃谷」。" } });
    expect(lookup({ text: "说走就走 → 吃谷" })?.term).toBe("吃谷");
    expect(lookup({ text: "外甥打灯笼—照旧" })?.term).toBe("外甥打灯笼——照旧");
    expect(lookup({ text: "外甥打灯笼" })?.term).toBe("外甥打灯笼——照旧");
    expect(lookup({ text: "“真香”用得好。" })?.term).toBe("真香");
    for (const text of ["这碗面真香！", "他不吃谷物。", "照旧。", "只写这里。", "吃谷 → 收集小徽章。", "今天学了几个网络用语。"]) {
      expect(lookup({ text })).toBeUndefined();
    }
    const better = "最近买周边的时候，听人说吃谷。";
    expect(lookup({ corrections: [{ better, kind: "word", note: "留意“吃谷”的场合。" }] })?.source.text).toBe(better);
    expect(lookup({ corrections: [{ better, kind: "word", note: "别说“真香”。" }] })).toBeUndefined();
  });

  it("教练给了完整例句时只练另一种说法，原板书和两条内置例句不变", () => {
    const card = EXPRESSIONS["ai-photo"]![0];
    const copy = structuredClone(card);
    const first = sourcesFor({ text: card.term + "\n" + card.spoken.zh });
    const second = sourcesFor({ text: card.retell.zh });
    expect(newExamples(card, first)).toEqual([card.retell]);
    expect(newExamples(card, second)).toEqual([card.spoken]);
    expect(newExamples(card, [...first, ...second])).toEqual([]);
    expect(card).toEqual(copy);
  });

  it("两种说法的预设拼音都和课堂一样，不用为首页例句下载整本词典", () => {
    const texts = Array.from(expressionTexts(cards));
    expect(texts).toHaveLength(cards.length * 2);
    const readings = buildReadings(texts, annotate);
    for (const text of texts) expect(practicePinyin(text, readings)).toEqual(annotate(text));
  });
});
