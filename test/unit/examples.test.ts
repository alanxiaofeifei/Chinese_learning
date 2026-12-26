import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { expressions } from "../../content/reviewExamples.ts";
import { buildReadings, practicePinyin } from "../../shared/practicePinyin.ts";
import { practiceTexts, practiceFor, sentences, sourcesFor, type Practice } from "../../shared/examples.ts";
import { MISTAKE_KINDS, type MistakeKind } from "../../shared/types.ts";
import { annotate } from "../../src/pinyin.ts";

const sample = (text: string) => practiceFor(sourcesFor({ text }));
const zh = (text: string) => sample(text)?.lines.map((l) => l.zh);

describe("从教练的改法生成短例句", () => {
  it("保留原句里的地点和动作，三语一起换，避免照抄", () => {
    expect(sample("我在公司吃饭。")?.lines[1]).toEqual({
      zh: "你也在公司吃饭吗？", en: "Do you also eat at work?", vi: "Bạn cũng ăn cơm ở công ty à?",
    });
    expect(sample("周末我在图书馆看书。")?.lines[0]).toEqual({
      zh: "我平时在图书馆看书。", en: "I usually read in the library.", vi: "Mình thường đọc sách ở thư viện.",
    });
    expect(zh("我平时在家吃饭。")).toEqual(["你也在家吃饭吗？", "我有时候会在家吃饭。"]);
    expect(zh("我现在在家里看书。")?.[0]).toBe("我平时在家里看书。");
    expect(zh("我在公司上班。")?.[0]).toBe("我平时在公司上班。");
  });

  it("能读整点、半点和阿拉伯数字，保留常用量词，不乱拼陌生词", () => {
    expect(sample("我6点半下班。")?.lines[0]).toEqual({
      zh: "我平时六点半下班。", en: "I usually finish work at 6:30.", vi: "Mình thường tan làm lúc 6 giờ rưỡi.",
    });
    expect(zh("我二点上课。")?.[0]).toContain("两点上课");
    expect(zh("我十二点吃午饭。")?.[1]).toContain("十二点吃午饭");
    expect(zh("我买了两件外套。")).toContain("帮我买一件外套吧。");
    expect(zh("我在月亮上修自行车。")).toBeUndefined();
    expect(zh("我一百一十二点起床。")).toBeUndefined();
    expect(zh("我二十三点起床。")).toBeUndefined();
  });

  it("板书按行和标点拆开，丢弃箭头左边、空行、重复项和纯序号", () => {
    const text = "  1. 我吃饭在家 → 我在家吃饭。\r\n  \n我在家吃饭。你呢？\n2、我下班六点 -> 我六点下班！\n3.\n改法：总算";
    expect(sentences(text)).toEqual(["我在家吃饭。", "你呢？", "我六点下班！", "总算"]);
    expect(sentences("我买两个衣服，改成“我买了两件衣服。”")).toEqual(["“我买了两件衣服。”"]);
    expect(zh("错句 → 我在家吃饭。")?.[1]).toBe("你也在家吃饭吗？");
    expect(zh("例句：我在公园散步。")?.[0]).toBe("我平时在公园散步。");
  });

  it("区分教练强调的词、具体改法和泛泛的夸奖", () => {
    expect(zh("“总算”说得很自然。")?.every((s) => s.includes("总算"))).toBe(true);
    expect(zh("下次先说地点，再说动作。")?.every((s) => s.includes("在"))).toBe(true);
    expect(zh("例子讲得真清楚。下次先说时间。")?.[0]).toContain("明天早上");
    const props: Practice = {
      text: "说得很好。",
      corrections: [{ better: "这本书我已经看完了。", note: "把“看完”放在一起。", kind: "complement" }],
      takeaways: ["我在家做饭。"],
    };
    const before = structuredClone(props);
    const chosen = practiceFor(sourcesFor(props));
    expect(chosen?.source.text).toBe(props.corrections![0]!.better);
    expect(chosen?.lines[0]?.zh).toContain("看完");
    expect(props).toEqual(before);
    expect(zh("我没去过。")?.every((s) => s.includes("过"))).toBe(true);
  });

  it("识别教练特意圈出的单字和短语，保留常见动宾搭配", () => {
    expect(zh("“把”用得不错。")?.[0]).toContain("把");
    expect(zh("‘得’说得很清楚。")?.[0]).toContain("得");
    expect(zh("“在家吃饭”比“吃饭在家”自然。")?.[0]).toBe("我平时在家吃饭。");
    expect(zh("我昨天在家里吃了晚饭。")?.[0]).toBe("我平时在家里吃晚饭。");
    expect(zh("我在图书馆看了书。")?.[0]).toBe("我平时在图书馆看书。");
  });

  it("不把猜不到的反馈当成语法指令，话题和类别备选有明确标记", () => {
    for (const topic of TOPICS) {
      const source = [{ text: "继续加油。" }];
      const result = practiceFor(source, topic);
      expect(result?.basis).toBe("topic");
      expect(result?.lines.length).toBeGreaterThanOrEqual(2);
      expect(result?.lines).toEqual(topic.phrases);
    }
    for (const kind of Object.keys(MISTAKE_KINDS) as MistakeKind[]) {
      const result = practiceFor([{ text: "试着换个场景。", kind }]);
      expect(result?.basis).toBe("kind");
      expect(result?.lines.length).toBe(2);
    }
    expect(practiceFor([], TOPICS[0])).toBeUndefined();
    expect(sample("  \n")).toBeUndefined();
  });

  it("所有例句和话题备选的预设拼音逐字等于完整词典，包括多音字和轻声", () => {
    const texts = new Set(practiceTexts(TOPICS));
    expect(texts.size).toBeGreaterThan(2000);
    const table = buildReadings(texts, annotate);
    expect(Object.keys(table.special).length).toBeLessThan(texts.size);
    for (const text of texts) {
      expect(practicePinyin(text, table), text).toEqual(annotate(text));
    }
  });

  it("每组场景例句都有中英越三语和拼音，组内两句不重复", () => {
    for (const [, first, second] of expressions) {
      expect(first.zh).not.toEqual(second.zh);
      for (const l of [first, second]) {
        expect(l.zh.length).toBeLessThanOrEqual(28);
        expect(l.en.trim()).not.toBe("");
        expect(l.vi.trim()).not.toBe("");
        const syllables = annotate(l.zh);
        expect(syllables.filter((s) => /\p{Script=Han}/u.test(s.char)).every((s) => s.reading)).toBe(true);
      }
    }
  });
});
