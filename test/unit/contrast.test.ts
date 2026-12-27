import { expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { lessons } from "../../content/listening.ts";
import { lineParts, sourceLine } from "../../shared/proofread.ts";
import { expressionLine } from "../../content/expressions.ts";

const map = [
  ["lobby-greeting", "hello", "很好。", "很忙。"],
  ["cafe-here", "way", "在这儿喝。", "女儿那杯带走。"],
  ["flower-count", "days", "七八枝。", "七十八枝。"],
  ["broken-call", "reach", "听得见。", "听不见。"],
  ["boss-confirm-shipment", "if", "周五能发。", "周五能到。"],
] as const;

it("真人原话和课堂对照句分开，每课唯一匹配一题，先听原声再练接话", () => {
  expect(TOPICS.filter((t) => t.contrast).map((t) => t.id)).toEqual(map.map(([id]) => id));
  for (const [id, lesson, a, b] of map) {
    const topic = TOPICS.find((t) => t.id === id)!;
    expect(topic.floor).toBe(11);
    expect(topic.unreviewed).toBe(true);
    expect(topic.source?.url).toMatch(/^https:\/\//);
    expect(lessons.filter((l) => l.topics.includes(id)).map((l) => l.id)).toEqual([lesson]);
    expect(topic.contrast!.map((item) => item.cue.zh)).toEqual([a, b]);
    for (const [i, { cue, clue, reply }] of topic.contrast!.entries()) {
      expect(cue.sound).toMatch(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/);
      for (const [key, line] of Object.entries({ hear: cue, clue, reply })) {
        expect(line.zh).toMatch(/\p{Script=Han}/u);
        expect(line.en).toMatch(/[a-z]/i);
        expect(line.vi).toMatch(/[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/iu);
        expect(sourceLine(topic, key + "-" + i)).toEqual(line);
        expect(lineParts(line)).toEqual(["zh", "pinyin", "en", "vi"]);
        expect(expressionLine(id, key + "-" + i)).toBeUndefined();
      }
    }
    for (const key of ["hear-2", "clue-01", "reply--1", "cue-0", "sound-0", "hear-1-extra"]) {
      expect(sourceLine(topic, key)).toBeUndefined();
    }
    expect(expressionLine(id, "cue-0")).toBeDefined();
  }
  expect(sourceLine(TOPICS[0]!, "hear-0")).toBeUndefined();
});
