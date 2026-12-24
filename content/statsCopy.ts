import type { MistakeKind } from "../shared/types.ts";
import type { Line } from "./types.ts";

export const kindNames = {
  order: { zh: "语序", en: "Word order", vi: "Trật tự từ" },
  measure: { zh: "量词", en: "Measure words", vi: "Lượng từ" },
  complement: { zh: "补语", en: "Complements", vi: "Bổ ngữ" },
  aspect: { zh: "了着过", en: "Aspect markers", vi: "Trợ từ động thái" },
  function: { zh: "虚词", en: "Function words", vi: "Hư từ" },
  word: { zh: "用词", en: "Word choice", vi: "Cách dùng từ" },
  tone: { zh: "发音声调", en: "Pronunciation & tones", vi: "Phát âm và thanh điệu" },
  natural: { zh: "不地道", en: "Natural phrasing", vi: "Diễn đạt tự nhiên" },
} satisfies Record<MistakeKind, Line>;

export const totalsCopy = {
  nights: { zh: "聊过的晚上", en: "Nights", vi: "Buổi trò chuyện" },
  minutes: { zh: "聊天分钟数", en: "Minutes", vi: "Số phút" },
  stars: { zh: "拿到的星星", en: "Stars", vi: "Số sao" },
  phrases: { zh: "用过的不同说法", en: "Distinct phrases", vi: "Câu khác nhau đã dùng" },
  total: { zh: "记下的错句", en: "Noted", vi: "Câu đã ghi" },
  mastered: { zh: "已掌握", en: "Mastered", vi: "Đã nắm vững" },
  fixed: { zh: "真改了", en: "Clear for 30 days", vi: "30 ngày không lặp lỗi" },
} satisfies Record<string, Line>;
