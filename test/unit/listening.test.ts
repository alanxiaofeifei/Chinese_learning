import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { lessons, units } from "../../content/listening.ts";
import { CLIPS, SOURCES } from "../../content/listeningClips.ts";

describe("听真人说", () => {
  it("四组练习覆盖每一节预习和开聊，没有重复分配或孤立素材", () => {
    expect(Object.keys(units)).toHaveLength(4);
    for (const key of Object.keys(units)) expect(lessons.filter((l) => l.unit === key)).toHaveLength(4);
    expect(lessons.flatMap((l) => l.topics).sort()).toEqual(TOPICS.map((t) => t.id).sort());
    const used = lessons.flatMap(({ id, compare }) => compare ? [id, compare.id] : [id]);
    expect(used.sort()).toEqual(Object.keys(CLIPS).sort());
    expect(new Set(Object.values(CLIPS).map((c) => c.source))).toEqual(new Set(Object.keys(SOURCES)));
  });

  it("每题能听辨、揭晓、换场景接话，全程有三语提示", () => {
    for (const l of lessons) {
      const lines = [units[l.unit], l.title, l.question, ...l.options, l.transcript, l.tip, l.situation, l.reply];
      if (l.compare) lines.push(l.compare.transcript);
      for (const line of lines) {
        expect(line.zh).toMatch(/\p{Script=Han}/u);
        expect(line.en).toMatch(/[a-z]/i);
        expect(line.vi).toMatch(/[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/iu);
      }
      expect(l.options[0].zh).not.toBe(l.options[1].zh);
      expect(l.options[l.answer]).toBeDefined();
      expect(l.reply.zh).not.toBe(l.transcript.zh);
      expect(l.focus).toMatch(/\p{Script=Han}/u);
      expect(l.sound).toMatch(/[āáǎàēéěèīíǐìōóǒòūúǔù]/);
    }
  });

  it("署名、原出处、许可、音量和片段区间可核对", () => {
    for (const [id, clip] of Object.entries(CLIPS)) {
      const source = SOURCES[clip.source]!;
      expect(clip.start).toBeGreaterThanOrEqual(0);
      expect(clip.end - clip.start).toBeGreaterThan(1);
      expect(clip.end - clip.start).toBeLessThan(6);
      expect(clip.wave).toMatch(/^[0-9a-z]{60}$/);
      expect(source.title).toBeTruthy();
      expect(source.commons).toBeGreaterThan(0);
      if (id === "hello") {
        expect(source.author).toBe("Sjors Provoost");
        expect(source.license).toBe("CC BY-SA 3.0");
      } else {
        expect(source.author).toBe("中国新闻社");
        expect(source.youtube).toMatch(/^[\w-]{11}$/);
        expect(source.license).toMatch(/^CC BY [34]\.0$/);
      }
    }
    expect(CLIPS.fire.source).toBe(CLIPS.news.source);
    expect(CLIPS.news.end).toBeLessThan(CLIPS.fire.start);
  });
});
