import { describe, expect, it } from "vitest";
import { lineParts, sourceLine } from "../../shared/proofread.ts";
import { FLOORS, TOPICS } from "../../content/index.ts";

describe("话题内容", () => {
  it("六层共三十个话题，十八个生活、十二个工作", () => {
    expect(FLOORS.map((f) => f.floor)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(TOPICS).toHaveLength(30);
    expect(TOPICS.filter((t) => t.kind === "life")).toHaveLength(18);
    expect(TOPICS.filter((t) => t.kind === "work")).toHaveLength(12);
    for (const { floor, name } of FLOORS) {
      expect(TOPICS.filter((t) => t.floor === floor)).toHaveLength(5);
      expect(name.zh && name.en && name.vi).toBeTruthy();
    }
    for (const n of [5, 6]) {
      expect(TOPICS.filter((t) => t.floor === n).map((t) => t.kind)).toEqual(["life", "life", "life", "work", "work"]);
    }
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
