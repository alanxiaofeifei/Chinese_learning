import { describe, expect, it } from "vitest";
import { dishes, menuLine } from "../../content/cuisines.ts";
import { foodClips } from "../../content/foodClips.ts";
import { passages } from "../../content/shadow.ts";
import { TOPICS, topicById } from "../../content/index.ts";

describe("图菜单", () => {
  it("五课都能找到配套原声，四篇共 28 句，原文逐条取自公开录音", () => {
    const keys = TOPICS.filter((topic) => topic.floor === 12).map((topic) => topic.id);
    expect([...foodClips.keys()]).toEqual(keys);
    const chosen = new Set([...foodClips.values()].flat());
    expect(chosen.size).toBe(4);
    const lines = [...chosen].flatMap((id) => passages.find((p) => p.id === id)!.lines);
    expect(lines).toHaveLength(28);
    expect(lines.some((l) => l.zh.includes("麦香味儿"))).toBe(true);
  });

  it("八个菜系各选一道代表菜，校对索引固定", () => {
    expect(topicById.get("eight-cuisines")?.floor).toBe(12);
    expect(dishes.map((d) => [d.id, d.cuisine.zh, d.dish.zh])).toEqual([
      ["lu", "鲁菜 · 山东", "葱烧海参"],
      ["chuan", "川菜 · 四川", "麻婆豆腐"],
      ["yue", "粤菜 · 广东", "白切鸡"],
      ["su", "苏菜 · 江苏", "松鼠鳜鱼"],
      ["min", "闽菜 · 福建", "佛跳墙"],
      ["zhe", "浙菜 · 浙江", "龙井虾仁"],
      ["xiang", "湘菜 · 湖南", "剁椒鱼头"],
      ["hui", "徽菜 · 安徽", "毛豆腐"],
    ]);
  });

  it("菜系、菜名、做法、问题和接话均可查回三语原文", () => {
    const seen = { zh: new Set<string>(), en: new Set<string>(), vi: new Set<string>() };
    for (const [i, item] of dishes.entries()) {
      expect(item.ask.zh).toMatch(/？$/);
      for (const part of ["cuisine", "dish", "taste", "ask", "answer"] as const) {
        const row = menuLine("eight-cuisines", part + "-" + i);
        expect(row).toBe(item[part]);
        for (const lang of ["zh", "en", "vi"] as const) {
          const value = row![lang];
          expect(value.trim()).toBeTruthy();
          expect(value).toMatch(lang === "zh" ? /\p{Script=Han}/u : /[a-z]/i);
          seen[lang].add(value);
        }
      }
    }
    for (const lines of Object.values(seen)) expect(lines.size).toBe(40);
    for (const bad of ["answer-8", "taste-01", "ask--1", "dish-2.5", "id-0", "dish", "name-1"]) {
      expect(menuLine("eight-cuisines", bad)).toBeUndefined();
    }
    expect(menuLine("steamed-buns", "dish-0")).toBeUndefined();
  });
});
