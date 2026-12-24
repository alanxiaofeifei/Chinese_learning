import { demo } from "../scripts/demo.mjs";

// 把本地演示数据映射成页面实际读取的形状。固定日期，便于手算与对照图表。
export function demoState(today = "2026-09-10") {
  const data = demo(today);
  const rows = (table) => data[table].toReversed().map((row) => Object.fromEntries(Object.entries(row)
    .map(([key, val]) => [key.replace(/_([a-z])/g, (_, c) => c.toUpperCase()), val])));
  return {
    role: "learner", today, timeZone: "Asia/Ho_Chi_Minh", removed: [], undoReviewId: null,
    sessions: rows("sessions").map((s) => ({
      ...s, phrasesUsed: JSON.parse(s.phrasesUsed), reviewsCleared: s.reviewsCleared === 1,
    })),
    mistakes: rows("mistakes"), reviews: rows("reviews"), relapses: rows("relapses"),
    reviewCount: data.reviews.length,
  };
}
