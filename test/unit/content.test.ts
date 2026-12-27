import { describe, expect, it } from "vitest";
import { lineParts, sourceLine } from "../../shared/proofread.ts";
import { FLOORS, TOPICS } from "../../content/index.ts";

describe("话题内容", () => {
  it("保留前六层和文化四层，十二层合计六十个话题，每层三节生活、两节工作", () => {
    const original = TOPICS.filter((t) => t.floor <= 6);
    expect(FLOORS.slice(0, 6).map((f) => f.floor)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(original).toHaveLength(30);
    expect(original.filter((t) => t.kind === "life")).toHaveLength(18);
    expect(original.filter((t) => t.kind === "work")).toHaveLength(12);
    expect(FLOORS.slice(6, 10).map((f) => f.floor)).toEqual([7, 8, 9, 10]);
    const throughTen = TOPICS.filter((t) => t.floor <= 10);
    expect(throughTen).toHaveLength(50);
    expect(throughTen.filter((t) => t.kind === "life")).toHaveLength(30);
    expect(throughTen.filter((t) => t.kind === "work")).toHaveLength(20);
    const throughEleven = TOPICS.filter((t) => t.floor <= 11);
    expect(throughEleven).toHaveLength(55);
    expect(throughEleven.filter((t) => t.kind === "life")).toHaveLength(33);
    expect(throughEleven.filter((t) => t.kind === "work")).toHaveLength(22);
    expect(FLOORS.map((f) => f.floor)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(TOPICS).toHaveLength(60);
    expect(TOPICS.filter((t) => t.kind === "life")).toHaveLength(36);
    expect(TOPICS.filter((t) => t.kind === "work")).toHaveLength(24);
    for (const { floor, name } of FLOORS) {
      expect(TOPICS.filter((t) => t.floor === floor)).toHaveLength(5);
      expect(name.zh && name.en && name.vi).toBeTruthy();
    }
    for (const n of [5, 6, 7, 8, 9, 10, 11, 12]) {
      expect(TOPICS.filter((t) => t.floor === n).map((t) => t.kind)).toEqual(["life", "life", "life", "work", "work"]);
    }
  });

  it("新话题有六句目标句和能校对的三语背景，新闻事实可溯源，模拟场景有提示", () => {
    const more = TOPICS.filter((t) => t.floor >= 7);
    const culture = more.filter((t) => t.floor <= 10);
    expect(culture).toHaveLength(20);
    expect(new Set(culture.flatMap((t) => t.phrases.map((p) => p.zh))).size).toBe(120);
    const throughEleven = more.filter((t) => t.floor <= 11);
    expect(throughEleven).toHaveLength(25);
    expect(new Set(throughEleven.flatMap((t) => t.phrases.map((p) => p.zh))).size).toBe(150);
    expect(more).toHaveLength(30);
    expect(new Set(more.flatMap((t) => t.phrases.map((p) => p.zh))).size).toBe(180);
    for (const t of more) {
      expect(t.phrases).toHaveLength(6);
      expect(t.background?.zh && t.background.en && t.background.vi).toBeTruthy();
      expect(sourceLine(t, "background")).toEqual(t.background);
      if (t.source) {
        expect(new URL(t.source.url).protocol).toBe("https:");
        const { zh, vi, en } = t.source.name;
        expect(zh && vi && en).toBeTruthy();
      }
      if (t.floor === 10) {
        if (["news-source", "rainy-delivery"].includes(t.id)) {
          expect(t.scene.zh).toContain("模拟");
          expect(t.scene.en).toContain("Imagine");
          expect(t.scene.vi).toContain("Giả sử");
        } else {
          expect(t.source).toBeDefined();
          for (const text of Object.values(t.background!)) expect(text).toMatch(/202[56]/);
        }
      }
    }
    expect(sourceLine(TOPICS[0]!, "background")).toBeUndefined();
  });

  it("id 不重复", () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
  });

  it.each(FLOORS)("$floor 楼：最后一个是闯关任务，且只有一个", ({ floor }) => {
    const topics = TOPICS.filter((t) => t.floor === floor);
    expect(topics.filter((t) => t.boss)).toHaveLength(1);
    expect(topics.at(-1)?.boss).toBe(true);
  });

  it("生活 60%，工作 40%", () => {
    const life = TOPICS.filter((t) => t.kind === "life").length;
    expect(life / TOPICS.length).toBeCloseTo(0.6, 1);
  });

  it.each(TOPICS)("$id：内容完整", (topic) => {
    expect(topic.openers.length).toBeGreaterThanOrEqual(4);
    expect(topic.followUps.length).toBeGreaterThanOrEqual(3);
    expect(topic.phrases.length).toBeGreaterThanOrEqual(5);
    expect(topic.upgrades.length).toBeGreaterThanOrEqual(2);
    // 目标句用原文当标识，同一话题里不能重复。
    expect(new Set(topic.phrases.map((p) => p.zh)).size).toBe(topic.phrases.length);

    const lines = [topic.title, topic.scene, topic.homework, ...topic.openers, ...topic.phrases];
    for (const line of lines) {
      expect(line.zh.trim() && line.en.trim() && line.vi.trim(), line.zh).toBeTruthy();
    }
    expect(topic.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const follow of topic.followUps) expect(follow.trim()).toBeTruthy();
    for (const u of topic.upgrades) {
      expect(u.from).not.toBe(u.to);
      expect(u.from.trim() && u.to.trim() && u.why.en.trim() && u.why.vi.trim()).toBeTruthy();
    }
  });
});

describe("每个教材位置都能在待改清单里还原", () => {
  it("从标题到作业包含追问、替换前后、两种翻译和台湾用词", () => {
    for (const t of TOPICS) {
      expect(t.unreviewed).toBe(true);
      for (const key of ["title", "scene", "homework"] as const) expect(sourceLine(t, key)).toEqual(t[key]);
      t.openers.forEach((line, i) => expect(sourceLine(t, "opener-" + i)).toEqual(line));
      t.followUps.forEach((zh, i) => expect(sourceLine(t, "follow-" + i)).toEqual({ zh }));
      t.phrases.forEach((line, i) => {
        const value = sourceLine(t, "phrase-" + i)!;
        expect(value).toEqual(line);
        expect(lineParts(value)).toEqual(["zh", "pinyin", "en", "vi", ...(line.tw ? ["tw"] : [])]);
      });
      t.upgrades.forEach((pair, i) => {
        expect(sourceLine(t, "from-" + i)).toEqual({ zh: pair.from });
        expect(sourceLine(t, "to-" + i)).toEqual({ zh: pair.to, ...pair.why });
      });
      expect(sourceLine(t, "opener-" + t.openers.length)).toBeUndefined();
    }
  });
});
