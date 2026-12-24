import type { Line } from "./types.ts";
import { kindNames } from "./statsCopy.ts";
import { MIN_GUESSES, MIN_RATINGS, percentage, type Statistics } from "../shared/stats.ts";

export const chartTitles = {
  nights: { zh: "每周聊几晚", en: "Nights per week", vi: "Số buổi mỗi tuần" },
  guesses: { zh: "听的人要猜多少", en: "How much guessing?", vi: "Người nghe phải đoán bao nhiêu?" },
  reviews: { zh: "复习一次过", en: "Recalled at once", vi: "Nhớ ngay khi ôn" },
  kinds: { zh: "新记下和真改了的句子", en: "Notes and lasting changes", vi: "Câu đã ghi và lỗi đã sửa" },
} satisfies Record<string, Line>;

export function chartNotes(stats: Statistics) {
  const w = stats.weeks.at(-1)!;
  const m = stats.months.at(-1)!;
  const kind = stats.byKind[0];
  const { rare, sometimes, often } = m.counts;
  return {
    nights: {
      zh: `这周聊了 ${w.nights} 晚，共 ${w.minutes} 分钟。`,
      en: `This week · ${w.nights} nights, ${w.minutes} min.`,
      vi: `Tuần này đã trò chuyện ${w.nights} buổi, tổng cộng ${w.minutes} phút.`,
    },
    guesses: m.ratios ? {
      zh: `本月有听感记录的 ${m.recorded} 场里，${rare} 场几乎不用猜。`,
      en: `This month the listener hardly had to guess in ${rare} of ${m.recorded} recorded sessions.`,
      vi: `Tháng này, người nghe hầu như không phải đoán trong ${rare} trên ${m.recorded} buổi đã ghi cảm nhận.`,
    } : {
      zh: `本月几乎不用猜 ${rare} 场，偶尔要猜 ${sometimes} 场，经常要猜 ${often} 场。记满 ${MIN_GUESSES} 场再画走势。`,
      en: `This month · hardly ${rare}, sometimes ${sometimes}, often ${often}. We need ${MIN_GUESSES} observations to chart a month.`,
      vi: `Tháng này · hầu như không ${rare}, đôi lúc ${sometimes}, thường xuyên ${often}. Đủ ${MIN_GUESSES} buổi mới vẽ biểu đồ.`,
    },
    reviews: w.passRate === null ? {
      zh: `这周评了 ${w.ratings} 次，其中 ${w.good} 次脱口而出。满 ${MIN_RATINGS} 次再画点。`,
      en: `This week · ${w.good} immediate recalls in ${w.ratings} ratings. Points start at ${MIN_RATINGS} ratings.`,
      vi: `Tuần này nhớ ngay ${w.good} trong ${w.ratings} lượt ôn. Từ ${MIN_RATINGS} lượt mới hiện điểm.`,
    } : {
      zh: `这周 ${w.ratings} 次复习里，有 ${w.good} 次脱口而出（${percentage(w.passRate)}）。`,
      en: `Immediate recall this week · ${w.good} of ${w.ratings} (${percentage(w.passRate)}).`,
      vi: `Tuần này nhớ ngay ${w.good} trong ${w.ratings} lượt ôn (${percentage(w.passRate)}).`,
    },
    kinds: kind ? {
      zh: `累计聊了 ${stats.minutes} 分钟，记得最多的是“${kindNames[kind.kind].zh}”。聊得多或记得勤，错句也会多。`,
      en: `${stats.minutes} min in all. Most notes cover ${kindNames[kind.kind].en.toLowerCase()}. More talk or more notes can raise the count.`,
      vi: `Tổng cộng ${stats.minutes} phút. Ghi nhiều nhất về ${kindNames[kind.kind].vi.toLowerCase()}. Nói nhiều hoặc ghi kỹ hơn cũng làm số câu tăng.`,
    } : {
      zh: `累计聊了 ${stats.minutes} 分钟，还没记下错句。`,
      en: `${stats.minutes} minutes of conversation. No notes yet.`,
      vi: `Đã trò chuyện ${stats.minutes} phút. Chưa ghi câu nào.`,
    },
  } satisfies Record<keyof typeof chartTitles, Line>;
}
