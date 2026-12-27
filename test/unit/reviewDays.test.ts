import { describe, expect, it } from "vitest";
import { addDays } from "../../shared/date.ts";
import { reviewQueue } from "../../shared/review.ts";
import { dayFromHash, monthGrid, reviewDays } from "../../shared/reviewDays.ts";
import type { Mistake, Session, Snapshot } from "../../shared/types.ts";

const base: Snapshot = {
  today: "2027-01-03", timeZone: "Asia/Ho_Chi_Minh", role: "learner", sessions: [], mistakes: [],
  reviewCount: 0, reviews: [], removed: [], relapses: [], undoReviewId: null,
};
const session = (id: string, heldOn: string, overrides: Partial<Session> = {}): Session => ({
  id, topicId: "what-to-eat", heldOn, startedAt: heldOn + "T14:00:00Z", finishedAt: heldOn + "T14:30:00Z",
  phrasesUsed: [], reviewsCleared: false, feedback: "示例", guess: null, ...overrides,
});
const note = (id: string, createdOn: string, overrides: Partial<Mistake> = {}): Mistake => ({
  id, createdOn, createdAt: createdOn + "T15:00:00Z", kind: "order", sessionId: null, said: "我看书昨天。",
  better: "我昨天看书了。", note: "", box: 5, dueOn: null, ...overrides,
});

describe("按日期复习", () => {
  it("同一天多节课都列出，课内的错句跨零点也跟课，课外记录按当地日期，没收工不显示回顾", () => {
    const one = "2026-12-31";
    const two = "2027-01-01";
    const snap = {
      ...base,
      sessions: [session("late", one), session("early", one), session("ongoing", base.today, { finishedAt: null })],
      mistakes: [note("standalone", two), note("class", two, { sessionId: "late" })],
      relapses: [
        { id: "r", mistakeId: "class", occurredOn: two, occurredAt: "", previousBox: 5, sessionId: "late" },
        { id: "rr", mistakeId: "class", occurredOn: two, occurredAt: "", previousBox: 0, sessionId: null },
      ],
    };
    const { dates, days } = reviewDays(snap);
    expect(dates).toEqual([one, two]);
    expect(days.get(one)?.lessons.map((s) => s.id)).toEqual(["late", "early"]);
    expect([...days.get(one)!.cards.keys()]).toEqual(["class"]);
    expect([...days.get(two)!.cards.keys()]).toEqual(["standalone", "class"]);
    expect(days.get(two)!.cards.get("class")?.reason).toBe("repeat");
  });

  it("重复带走目标句沿用原卡，只在同一天内去重，另一个话题同文不能混入", () => {
    const dates = ["2026-12-27", "2026-12-29", "2027-01-03"];
    const target = note("kept", dates[0]!, { targetTopicId: "what-to-eat", sessionId: "first" });
    const sessions = ["first", "again", "again2"].map((id, i) =>
      session(id, dates[Math.min(i, 1)]!, { takeaways: [target.better] }));
    sessions.push(session("third", base.today, { topicId: "other", takeaways: [target.better] }));
    const { days } = reviewDays({ ...base, sessions, takeaways: [target] });
    for (const day of dates.slice(0, 2)) expect([...days.get(day)!.cards.values()]).toEqual([{ note: target, reason: "phrase" }]);
    expect(days.get(base.today)?.cards.size).toBe(0);
    expect(days.get(base.today)?.lessons).toHaveLength(1);
  });

  it("过期未评、周末补评、旧评分和已掌握句都能找回。删除的句子和未来的排期不出现", () => {
    const friday = "2027-01-01";
    const saturday = "2027-01-02";
    const { dates, days } = reviewDays({
      ...base, mistakes: [
        note("overdue", "2026-12-04", { dueOn: friday, box: 1 }),
        note("later", "2026-12-05", { dueOn: "2027-01-04", box: 2 }),
        note("old", "2026-12-05"),
      ],
      reviews: ["later", "old", "removed"].map((mistakeId, i) => ({
        id: "review" + i, mistakeId, rating: "good", reviewedOn: saturday,
        ratedBy: "learner", previousBox: null, previousDueOn: i === 1 ? null : friday, reviewedAt: null,
      })),
      relapses: [{ id: "del", mistakeId: "removed", occurredOn: base.today, occurredAt: "", previousBox: 3, sessionId: null }],
    });
    expect(dates).toEqual(["2026-12-04", "2026-12-05", friday, saturday]);
    expect([...days.get(friday)!.cards.values()].map((c) => c.reason)).toEqual(["due", "late"]);
    expect([...days.get(saturday)!.cards.keys()]).toEqual(["later", "old"]);
    expect(days.get(saturday)!.cards.get("old")?.reason).toBe("reviewed");
  });

  it("加练不受十五句限制，查阅不修改成绩、当日队列、星星依据或下次复习时间", () => {
    const snap = { ...base, mistakes: Array.from({ length: 24 }, (_, i) =>
      note("n" + i, base.today, { box: 0, dueOn: base.today })) };
    const original = structuredClone(snap);
    const due = reviewQueue(snap);
    expect(due).toHaveLength(15);
    expect(reviewDays(snap).days.get(base.today)?.cards.size).toBe(24);
    expect(reviewQueue(snap)).toEqual(due);
    expect(snap).toEqual(original);
  });

  it("只接受存在的日期，原有的页面定位和空日期不受影响", () => {
    for (const hash of ["", "#all-notes", "#day-2027-02-29", "#day-2026-12-32", "#day-2026-00-02", "#day-2026-12-25x", "#day-2026-2-3"]) {
      expect(dayFromHash(hash)).toBeUndefined();
    }
    expect(dayFromHash("#day-2028-02-29")).toBe("2028-02-29");
  });

  it("周一排第一列，跨年、闰月、六行月份都能找到当月的每一天", () => {
    for (let year = 2024; year <= 2029; year++) {
      for (let month = 1; month <= 12; month++) {
        const key = year + "-" + String(month).padStart(2, "0");
        const { dates, previous, next } = monthGrid(key);
        const days = dates.filter((d) => d.startsWith(key));
        expect(dates).toHaveLength(42);
        expect(new Date(dates[0]! + "T00:00:00Z").getUTCDay()).toBe(1);
        expect(days[0]).toBe(key + "-01");
        expect(days.length).toBe(new Date(Date.UTC(year, month, 0)).getUTCDate());
        expect(addDays(days.at(-1)!, 1)).toBe(next + "-01");
        expect(addDays(key + "-01", -1).slice(0, 7)).toBe(previous);
      }
    }
  });
});
