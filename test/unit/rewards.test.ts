import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import {
  badges,
  bestStars,
  deletionImpact,
  bossUnlocked,
  longestStreak,
  recommendTopic,
  starsFor,
  weekProgress,
} from "../../shared/rewards.ts";
import type { Session, Snapshot } from "../../shared/types.ts";

let n = 0;
const session = (topicId: string, heldOn: string, over: Partial<Session> = {}): Session => ({
  id: String(n++),
  topicId,
  heldOn,
  startedAt: `${heldOn}T11:00:00Z`,
  finishedAt: `${heldOn}T12:00:00Z`,
  phrasesUsed: [],
  reviewsCleared: false,
  feedback: "",
  guess: null,
  ...over,
});

describe("星星", () => {
  it("没收工没有星；三个条件各一颗", () => {
    const phrasesUsed = ["a", "b", "c"];
    expect(starsFor(session("x", "2026-12-24", { finishedAt: null, phrasesUsed }))).toEqual([]);
    expect(starsFor(session("x", "2026-12-24"))).toEqual(["talk"]);
    expect(starsFor(session("x", "2026-12-24", { phrasesUsed, reviewsCleared: true }))).toHaveLength(3);
  });

  it("同一话题聊多次取最好成绩", () => {
    const best = bestStars([
      session("x", "2026-12-23", { reviewsCleared: true }),
      session("x", "2026-12-24"),
    ]);
    expect(best.get("x")).toBe(2);
  });
});

describe("闯关", () => {
  const floor1 = TOPICS.filter((t) => t.floor === 1);
  const normal = floor1.filter((t) => !t.boss);

  it("聊完 3 个普通话题才解锁闯关任务", () => {
    const after = (count: number) =>
      bestStars(normal.slice(0, count).map((t) => session(t.id, "2026-12-24")));
    expect(bossUnlocked(1, TOPICS, after(2))).toBe(false);
    expect(bossUnlocked(1, TOPICS, after(3))).toBe(true);
    expect(bossUnlocked(2, TOPICS, after(3))).toBe(false);
  });

  it("按顺序推荐没聊过的，闯关任务解锁后才推荐", () => {
    expect(recommendTopic(TOPICS, [])?.id).toBe(floor1[0]!.id);
    const all4 = normal.map((t) => session(t.id, "2026-12-24"));
    expect(recommendTopic(TOPICS, all4)?.boss).toBe(true);
  });

  it("原四层全部通关时保留所有徽章，下一题从五楼开始，两扇新门独立解锁", () => {
    const old = TOPICS.filter((t) => t.floor <= 4);
    const sessions = old.map((t) => session(t.id, "2026-12-24", { reviewsCleared: true }));
    const snap = { sessions, mistakes: [], reviewCount: 0 };
    const earned = badges(snap, old);
    const now = badges(snap, TOPICS);
    expect(badges(snap, TOPICS.filter((t) => t.floor <= 6))).toHaveLength(16);
    expect(badges(snap, TOPICS.filter((t) => t.floor <= 10))).toHaveLength(20);
    expect(badges(snap, TOPICS.filter((t) => t.floor <= 11))).toHaveLength(21);
    expect(now).toHaveLength(22);
    expect(now).toEqual(expect.arrayContaining(earned));
    expect(recommendTopic(TOPICS, sessions)?.id).toBe("give-and-take-compliments");
    for (const floor of [5, 6]) {
      const more = TOPICS.filter((t) => t.floor === floor && !t.boss).slice(0, 3)
        .map((t) => session(t.id, "2026-12-25"));
      expect(bossUnlocked(floor, TOPICS, bestStars([...sessions, ...more.slice(0, 2)]))).toBe(false);
      const best = bestStars([...sessions, ...more]);
      expect(bossUnlocked(floor, TOPICS, best)).toBe(true);
      expect(bossUnlocked(floor === 5 ? 6 : 5, TOPICS, best)).toBe(false);
    }
  });

  it("六层全亮以后成绩不变，先推荐中秋，每个新闯关都只看本层的进度", () => {
    const old = TOPICS.filter((t) => t.floor <= 6);
    const sessions = old.map((t) => session(t.id, "2026-12-24", {
      reviewsCleared: true, phrasesUsed: t.phrases.slice(0, 3).map((p) => p.zh),
    }));
    const snap = { sessions, mistakes: [], reviewCount: 0 };
    expect(badges(snap, TOPICS)).toEqual(expect.arrayContaining(badges(snap, old)));
    expect([...bestStars(sessions).values()]).toEqual(Array(30).fill(3));
    expect(recommendTopic(TOPICS, sessions)?.id).toBe("moon-festival");
    for (const floor of [7, 8, 9, 10, 11, 12]) {
      const done = TOPICS.filter((t) => t.floor === floor && !t.boss).slice(0, 3)
        .map((t) => session(t.id, "2026-12-25"));
      expect(bossUnlocked(floor, TOPICS, bestStars([...sessions, ...done.slice(0, 2)]))).toBe(false);
      for (const n of [7, 8, 9, 10, 11, 12]) {
        expect(bossUnlocked(n, TOPICS, bestStars([...sessions, ...done]))).toBe(n === floor);
      }
    }
  });

  it("前五十课全部通关时保留旧星星、徽章和解锁状态，优先推荐十一楼的第一节", () => {
    const old = TOPICS.filter((t) => t.floor <= 10);
    const sessions = old.map((t) => session(t.id, "2026-12-24", {
      reviewsCleared: true, phrasesUsed: t.phrases.slice(0, 3).map((p) => p.zh),
    }));
    const best = bestStars(sessions);
    const snap = { sessions, mistakes: [], reviewCount: 0 };
    expect([...best.values()]).toEqual(Array(50).fill(3));
    expect(badges(snap, TOPICS)).toEqual(expect.arrayContaining(badges(snap, old)));
    for (const t of old.filter((t) => t.boss)) expect(bossUnlocked(t.floor, TOPICS, best)).toBe(true);
    expect(bossUnlocked(11, TOPICS, best)).toBe(false);
    expect(recommendTopic(TOPICS, sessions)?.id).toBe("lobby-greeting");
  });

  it("前五十五课全部通关后，从早餐摊开始，旧徽章和解锁都保留", () => {
    const older = TOPICS.filter((t) => t.floor <= 11);
    const sessions = older.map((t) => session(t.id, "2026-12-24", {
      reviewsCleared: true, phrasesUsed: t.phrases.slice(0, 3).map((p) => p.zh),
    }));
    const best = bestStars(sessions);
    const snap = { sessions, mistakes: [], reviewCount: 0 };
    expect([...best.values()]).toEqual(Array(55).fill(3));
    expect(badges(snap, TOPICS)).toEqual(expect.arrayContaining(badges(snap, older)));
    for (const t of older.filter((t) => t.boss)) expect(bossUnlocked(t.floor, TOPICS, best)).toBe(true);
    expect(bossUnlocked(12, TOPICS, best)).toBe(false);
    expect(recommendTopic(TOPICS, sessions)?.id).toBe("steamed-buns");
  });

  it("全聊过以后推荐星最少的", () => {
    const sessions = TOPICS.map((t) =>
      session(t.id, "2026-12-24", { reviewsCleared: t.id !== "festivals" }),
    );
    expect(recommendTopic(TOPICS, sessions)?.id).toBe("festivals");
  });
});

describe("每周进度", () => {
  // 2026-12-21 是星期一
  const week = (days: string[]) => days.map((d) => session("x", d));
  const fullWeek = (monday: number) =>
    week([0, 1, 2, 3].map((i) => `2026-12-${String(monday + i).padStart(2, "0")}`));

  it("同一天聊两场只算一天", () => {
    expect(weekProgress(week(["2026-12-21", "2026-12-21"]), "2026-12-24").done).toBe(1);
  });

  it("本周还没达标，不会清掉之前的连续周数", () => {
    const p = weekProgress([...fullWeek(7), ...fullWeek(14), ...week(["2026-12-21"])], "2026-12-22");
    expect(p).toMatchObject({ done: 1, streak: 2 });
  });

  it("徽章看历史最长连续，断了也不会丢", () => {
    const old = [...fullWeek(7), ...fullWeek(14)];
    expect(longestStreak(old)).toBe(2);
    expect(weekProgress(old, "2027-02-01").streak).toBe(0);
  });
});

describe("徽章", () => {
  it("进度封顶，通关徽章跟着闯关任务走", () => {
    const boss = TOPICS.find((t) => t.boss)!;
    const list = badges({ sessions: [session(boss.id, "2026-12-24")], mistakes: [], reviewCount: 80 }, TOPICS);
    const get = (id: string) => list.find((b) => b.id === id)!;
    expect(get("first-light")).toMatchObject({ have: 1, need: 1 });
    expect(get("reviews-50").have).toBe(50);
    expect(get(`boss-${boss.id}`).have).toBe(1);
    expect(new Set(list.map((b) => b.id)).size).toBe(list.length);
  });
});

it("删除预览只列真正会失去的星星和徽章，同一话题还留着另一次最好成绩", () => {
  const first = session("x", "2026-12-24", { phrasesUsed: ["a", "b", "c"], reviewsCleared: true });
  const second = session("x", "2026-12-25");
  const snap: Snapshot = {
    role: "coach", today: "2026-12-25", timeZone: "Asia/Ho_Chi_Minh", sessions: [second, first],
    mistakes: [], removed: [], reviews: [], relapses: [], reviewCount: 0, undoReviewId: null,
  };
  expect(deletionImpact(snap, first, TOPICS)).toEqual({
    stars: ["开口星", "地道星", "温故星"], badges: ["满分之夜"], best: 1,
  });
  expect(deletionImpact(snap, second, TOPICS)).toEqual({ stars: ["开口星"], badges: [], best: 3 });
  expect(snap.sessions).toHaveLength(2);
});
