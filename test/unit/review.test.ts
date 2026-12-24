import { describe, expect, it } from "vitest";
import { addDays, localDate, weekStart } from "../../shared/date.ts";
import { firstReview, INTERVALS, isDue, MASTERED, nextReview } from "../../shared/review.ts";

describe("日期", () => {
  it("按时区算今天：UTC 晚上 6 点已经是越南的第二天", () => {
    const now = new Date("2026-12-31T18:00:00Z");
    expect(localDate(now, "Asia/Ho_Chi_Minh")).toBe("2027-01-01");
    expect(localDate(now, "UTC")).toBe("2026-12-31");
  });

  it("跨月、跨年", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-03-01", -1)).toBe("2027-02-28");
  });

  it("一周从星期一开始", () => {
    expect(weekStart("2026-12-21")).toBe("2026-12-21"); // 星期一
    expect(weekStart("2026-12-27")).toBe("2026-12-21"); // 星期日
  });
});

describe("复习安排", () => {
  const today = "2026-12-24";

  it("新错句明天就复习", () => {
    expect(firstReview(today)).toEqual({ box: 0, dueOn: "2026-12-25" });
  });

  it("脱口而出升一级，提示后说对原地再来，没想起来退回第一级", () => {
    expect(nextReview(1, "good", today)).toEqual({ box: 2, dueOn: addDays(today, 7) });
    expect(nextReview(1, "hint", today)).toEqual({ box: 1, dueOn: addDays(today, 3) });
    expect(nextReview(3, "again", today)).toEqual({ box: 0, dueOn: addDays(today, 1) });
  });

  it("连续答对所有级数后算掌握，不再到期", () => {
    let box = 0;
    for (let i = 0; i < INTERVALS.length; i++) box = nextReview(box, "good", today).box;
    expect(box).toBe(MASTERED);
    expect(nextReview(MASTERED - 1, "good", today).dueOn).toBeNull();
    expect(isDue(null, today)).toBe(false);
  });

  it("到期日当天和过期都算到期", () => {
    expect(isDue(today, today)).toBe(true);
    expect(isDue("2026-12-01", today)).toBe(true);
    expect(isDue("2026-12-25", today)).toBe(false);
  });
});
