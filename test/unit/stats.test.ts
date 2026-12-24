import { reviewQueue } from "../../shared/review.ts";
import { demoState } from "../demo-state.mjs";
import { describe, expect, it } from "vitest";
import { weeklyNote, percentage, nextTip, preparation, fixedDates, recentFocus, statistics } from "../../shared/stats.ts";
import type { Mistake, MistakeKind, Relapse, Review, Session, Snapshot } from "../../shared/types.ts";

const today = "2027-01-03";
const base: Snapshot = {
  today, timeZone: "Asia/Ho_Chi_Minh", role: "learner", sessions: [], mistakes: [],
  reviewCount: 0, reviews: [], removed: [], relapses: [], undoReviewId: null,
};
const session = (id: string, heldOn = today, overrides: Partial<Session> = {}): Session => ({
  id, topicId: "what-to-eat", heldOn, startedAt: heldOn + "T11:00:00Z", finishedAt: heldOn + "T11:15:00Z",
  phrasesUsed: [], reviewsCleared: false, feedback: "", guess: null, ...overrides,
});
const review = (id: string, reviewedOn: string, overrides: Partial<Review> = {}): Review => ({
  id: id + reviewedOn, mistakeId: id, rating: "good", reviewedOn, ratedBy: "coach",
  reviewedAt: reviewedOn + "T10:00:00Z", previousBox: 4, ...overrides,
});
const mistake = (id: string, kind: MistakeKind, createdOn = today): Mistake => ({
  id, createdOn, kind, sessionId: null, said: "我吃饭昨天", better: "我昨天吃了饭", note: "",
  box: 0, dueOn: today, createdAt: createdOn + "T10:00:00Z",
});
const relapse = (mistakeId: string, occurredOn: string): Relapse => ({
  id: mistakeId + occurredOn, mistakeId, sessionId: null, occurredOn, previousBox: 5, occurredAt: occurredOn + "T10:00:00Z",
});

describe("成长统计，手算对照", () => {
  it("空库只有本周和本月，零次评分没有通过率", () => {
    const result = statistics(base);
    expect(result).toMatchObject({ nights: 0, minutes: 0, fixed: 0, stars: 0, phrases: 0, byKind: [], total: 0, mastered: 0 });
    expect(result.weeks).toMatchObject([{ start: "2026-12-28", end: today, nights: 0, ratings: 0, passRate: null }]);
    expect(result.months).toMatchObject([{ month: "2027-01", recorded: 0, missing: 0, ratios: null }]);
    expect(result.recent.focus).toEqual([]);
  });

  it("一场聊 15 分钟、两颗星，旧场次听感没记录，未收工不算", () => {
    const a = session("a", today, { phrasesUsed: ["一", "二", "三"] });
    const b = session("b", "2027-01-01", { phrasesUsed: ["四"], finishedAt: null });
    const result = statistics({ ...base, sessions: [a, b] });
    expect(result).toMatchObject({ nights: 1, minutes: 15, stars: 2, phrases: 3 });
    expect(result.months[0]).toMatchObject({ recorded: 0, missing: 1, ratios: null });
  });

  it("跨年同周，同晚算一天，120 分钟照计，多一秒不计但标出，累计句子去重", () => {
    const result = statistics({ ...base, sessions: [
      session("a", "2026-12-28", { phrasesUsed: ["甲", "乙"] }),
      session("b", "2026-12-28", { phrasesUsed: ["乙", "丙"], finishedAt: "2026-12-28T13:00:00Z" }),
      session("c", "2027-01-01", { phrasesUsed: ["甲"], finishedAt: "2027-01-01T13:00:01Z" }),
    ] });
    expect(result).toMatchObject({ nights: 2, minutes: 135, phrases: 3, excluded: new Set(["c"]) });
    expect(result.weeks).toMatchObject([{ start: "2026-12-28", nights: 2, minutes: 135, excluded: 1 }]);
    expect(result.months.map((m) => m.missing)).toEqual([2, 1]);
  });

  it("听感只在当月有 4 个实际记录后画，没选的不冒充几乎不用猜", () => {
    const sessions = [session("a", today, { guess: "rare" }), session("b", today, { guess: "sometimes" }),
      session("c", today, { guess: "often" }), session("d")];
    expect(statistics({ ...base, sessions }).months[0]).toMatchObject({
      recorded: 3, missing: 1, counts: { rare: 1, sometimes: 1, often: 1 }, ratios: null,
    });
    sessions.push(session("e", today, { guess: "rare" }));
    expect(statistics({ ...base, sessions }).months[0]?.ratios).toEqual({ rare: 0.5, sometimes: 0.25, often: 0.25 });
  });

  it("九次不画点，跨年周十次里八次脱口而出，含旧评分，区分教练与学员", () => {
    const reviews = Array.from({ length: 8 }, (_, i) => review(String(i), "2026-12-31"));
    reviews.push(review("i", today, { rating: "again", ratedBy: null, reviewedAt: null, previousBox: null }));
    expect(statistics({ ...base, reviews }).weeks[0]?.passRate).toBeNull();
    reviews.push(review("j", today, { rating: "hint", ratedBy: "learner" }));
    expect(statistics({ ...base, reviews }).weeks[0]).toMatchObject({ ratings: 10, good: 8, coach: 8, learner: 1, unknown: 1, passRate: 0.8 });
  });

  it("掌握正好三十天、二十九天、期间复发、再掌握和等级未知分开处理，输入顺序无关", () => {
    const reviews = [
      review("a", "2026-12-04"), review("b", "2026-12-05"), review("c", "2026-11-25"),
      review("d", "2026-12-01"), review("d", "2026-10-05"), review("e", "2026-11-29", { previousBox: null }),
    ];
    const relapses = [relapse("d", "2026-10-18"), relapse("c", "2026-12-02")];
    const expected = new Map([["a", today], ["d", "2026-12-31"]]);
    expect(fixedDates({ ...base, reviews, relapses })).toEqual(expected);
    expect(fixedDates({ ...base, reviews: reviews.toReversed(), relapses })).toEqual(expected);
  });

  it("近 28 天含起始当天，九条不下结论，第十条复发改变前两类排序", () => {
    const mistakes = Array.from({ length: 9 }, (_, i) => mistake(String(i), i < 4 ? "order" : i < 7 ? "word" : "tone", "2026-12-07"));
    mistakes.push(mistake("old", "word", "2026-12-06"));
    const snap = { ...base, mistakes, sessions: [session("a", "2026-12-07"), session("b", "2026-12-06")] };
    expect(recentFocus(snap)).toMatchObject({ count: 9, minutes: 15, focus: [] });
    const relapses = [relapse("old", today)];
    expect(recentFocus({ ...snap, relapses }).focus).toEqual([{ kind: "order", count: 4 }, { kind: "word", count: 4 }]);
    relapses.push(relapse("old", "2027-01-01"));
    expect(recentFocus({ ...snap, relapses }).focus).toEqual([{ kind: "word", count: 5 }, { kind: "order", count: 4 }]);
  });

  it("匿名计数仍保留，不跨过整月或整周没聊的空档", () => {
    const archived = { id: "a", kind: "tone" as const, createdOn: "2026-11-30", createdAt: "2026-11-30T11:00:00Z", box: 5, deletedAt: "2027-01-03T12:00:00Z" };
    const result = statistics({
      ...base, sessions: [session("a", "2026-11-30"), session("b")],
      mistakes: [mistake("b", "tone")], removed: [archived], reviews: [review("a", "2026-12-04")],
    });
    expect(result.weeks.map((w) => w.nights)).toEqual([1, 0, 0, 0, 1]);
    expect(result.months.map((m) => m.month)).toEqual(["2026-11", "2026-12", "2027-01"]);
    expect(result.byKind).toEqual([{ kind: "tone", total: 2, mastered: 1, fixed: 1 }]);
  });
});

describe("今晚备课", () => {
  it("从整段反馈里摘出下次注意，没有标明就不猜", () => {
    expect(nextTip("问得很自然。下次注意：先说地点。\n已经讲清楚了。")).toBe("先说地点。");
    expect(nextTip("下次要注意: 别漏了量词。")).toBe("别漏了量词。");
    expect(nextTip("今天说得很清楚。")).toBeNull();
  });

  it("到期复发按最近一次排序，过期的例子也能按这次复发重新出现", () => {
    const snap = {
      ...base,
      mistakes: [
        { ...mistake("old", "order", "2026-10-01"), said: "旧例子" },
        { ...mistake("new", "order", "2026-12-31"), said: "新例子" },
        { ...mistake("tomorrow", "measure"), dueOn: "2027-01-04" },
        ...Array.from({ length: 6 }, (_, i) => mistake(String(i), "order", "2026-12-30")),
      ],
      relapses: [relapse("old", today), relapse("old", "2027-01-02"), relapse("tomorrow", today), relapse("new", "2027-01-01")],
    };
    const last = session("demo", "2026-12-29", { feedback: "下次注意：地点。", phrasesUsed: ["甲"] });
    const plan = preparation(snap, last, ["乙", "甲", "丙"]);
    expect(plan.dueCount).toBe(8);
    expect(plan.repeats.map((m) => m.id)).toEqual(["old", "new"]);
    expect(plan.focus.map((g) => g.kind)).toEqual(["order", "measure"]);
    expect(plan.focus[0]?.example?.said).toBe("旧例子");
    expect(plan.tip).toBe("地点。");
    expect(plan.unused).toEqual(["乙", "丙"]);
  });

  it("第一次上课也有空备课卡", () => {
    expect(preparation(base, undefined, [])).toMatchObject({ dueCount: 0, repeats: [], focus: [], unused: [], tip: null });
  });
});

it("固定演示库中各类型、图表与明细表用同一个口径", () => {
  const stats = statistics(demoState());
  expect(stats).toMatchObject({ nights: 44, minutes: 2241, stars: 86, fixed: 1 });
  expect(stats.weeks.at(-1)).toMatchObject({ nights: 3, minutes: 151, ratings: 30, good: 24, passRate: 0.8 });
  expect(stats.weeks.at(-2)).toMatchObject({ nights: 2, minutes: 104, ratings: 40, good: 29, passRate: 0.725 });
  expect(stats.byKind[0]).toEqual({ kind: "order", total: 33, mastered: 5, fixed: 0 });
  expect(stats.months.at(-1)).toMatchObject({ counts: { rare: 1, sometimes: 1, often: 1 }, missing: 1, ratios: null });
  expect(stats.months.at(-2)?.counts).toEqual({ rare: 3, sometimes: 7, often: 3 });
  expect(percentage(stats.months.at(-2)!.ratios!.sometimes)).toBe("53.8%");
  expect(percentage(null)).toBe("—");
  expect(percentage(0)).toBe("0%");
});

describe("每周小结", () => {
  it("最晚到这个星期天，不把后来的复发、目标句或反馈带进来", () => {
    const snap: Snapshot = {
      ...base,
      today: "2027-01-08",
      mistakes: [{ ...mistake("a", "order", "2026-11-29"), box: 0 }],
      reviews: [review("a", "2026-12-04")],
      relapses: [relapse("a", "2027-01-07")],
      sessions: [
        session("later", "2027-01-04", { phrasesUsed: ["别的。"] }),
        session("1", "2026-12-29", { phrasesUsed: ["甲。", "乙。"], feedback: "“乙”说得很自然。" }),
        session("2", today, { phrasesUsed: ["甲。"] }),
      ],
    };
    const stats = statistics(snap);
    const note = weeklyNote(snap, stats.weeks.at(-2)!);
    expect(note.through).toBe(today);
    expect(note.changed.map((m) => m.id)).toEqual(["a"]);
    expect(note.choices.map((c) => c.zh)).toEqual(["乙。", "甲。"]);
    expect(weeklyNote(snap, stats.weeks.at(-1)!).changed).toEqual([]);
  });

  it("没有聊天不写下周任务，改过的匿名记录不带回任何文字", () => {
    const snap = { ...base, reviews: [review("removed", "2026-12-04")] };
    const note = weeklyNote(snap, statistics(snap).weeks.at(-1)!);
    expect(note).toMatchObject({ changed: [], focus: [], choices: [] });
  });

  it("没有特别点名时先列用得最多的句子，再看最近一次", () => {
    const snap = { ...base, sessions: [
      session("1", "2026-12-30", { phrasesUsed: ["甲", "乙"] }),
      session("2", "2027-01-02", { phrasesUsed: ["丙", "乙"] }),
    ] };
    const note = weeklyNote(snap, statistics(snap).weeks.at(-1)!);
    expect(note.choices.map((c) => c.zh)).toEqual(["乙", "丙", "甲"]);
    expect(note.focus).toEqual([]);
  });
});

describe("错句和目标句的当天份额", () => {
  const target = { ...mistake("t", "natural"), targetTopicId: "how-was-today" };
  const snap: Snapshot = {
    ...base, takeaways: [target],
    mistakes: Array.from({ length: 20 }, (_, i) => mistake("m" + i, "order")),
    relapses: [relapse("m19", today)],
  };
  it("不受先后进入课堂或错句本的影响，已评的和剩下的合计最多 15 句", () => {
    expect(reviewQueue(snap)).toHaveLength(15);
    expect(reviewQueue(snap).slice(0, 2).map((m) => m.id)).toEqual(["m19", "t"]);
    const reviews = Array.from({ length: 16 }, (_, i) => review("x" + i, today));
    expect(reviewQueue({ ...snap, reviews: reviews.slice(0, 14) })).toHaveLength(1);
    expect(reviewQueue({ ...snap, reviews: reviews.slice(0, 15) })).toEqual([]);
    expect(reviewQueue({ ...snap, reviews })).toEqual([]);
    expect(reviewQueue({ ...snap, reviews, today: "2027-01-04" })).toHaveLength(15);
  });
  it("复发很多时仍会安排等得最久的错句，连着翻卡不会反复预留名额", () => {
    const busy: Snapshot = {
      ...snap, relapses: snap.mistakes.map((m) => relapse(m.id, today)),
      mistakes: [...snap.mistakes, { ...mistake("old", "tone"), dueOn: "2026-09-02" }],
    };
    const queue = reviewQueue(busy);
    expect(queue).toHaveLength(15);
    expect(queue[3]?.id).toBe("t");
    expect(queue[4]?.id).toBe("old");
    const done = queue.slice(0, 4).map((m) => review(m.id, today));
    const left = reviewQueue({
      ...busy, reviews: done, takeaways: [],
      mistakes: busy.mistakes.filter((m) => !done.some((r) => r.mistakeId === m.id)),
    });
    expect(left.map((m) => m.id)).toEqual(queue.slice(4).map((m) => m.id));
  });
  it("目标句评分计入一次过，不计入错句、真改了和最近的关注类型", () => {
    const result = statistics({
      ...base, takeaways: [target], reviews: [review(target.id, "2026-11-03"), review("x", today)],
    });
    expect(result).toMatchObject({ total: 0, fixed: 0, recent: { count: 0 }, byKind: [] });
    expect(result.weeks[0]).toMatchObject({ ratings: 1, good: 1 });
  });
});
