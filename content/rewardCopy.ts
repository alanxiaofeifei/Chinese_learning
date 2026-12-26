import type { StarKind } from "../shared/rewards.ts";
import type { Line } from "./types.ts";

type Gloss = Omit<Line, "zh">;

export function starLabel(count: number): Line {
  return { zh: count + " 颗星", en: count + (count === 1 ? " star" : " stars"), vi: count + " sao" };
}

export const starNames: Record<StarKind, Gloss> = {
  talk: { en: "Speaking", vi: "Mở lời" },
  natural: { en: "Phrasing", vi: "Tự nhiên" },
  review: { en: "Review", vi: "Ôn tập" },
};

export const starRules: Record<StarKind, Gloss> = {
  talk: { en: "Finish one conversation.", vi: "Hoàn thành một buổi trò chuyện." },
  natural: { en: "Use three of the target phrases.", vi: "Dùng ba câu mẫu trong buổi trò chuyện." },
  review: { en: "Finish today’s reviews.", vi: "Ôn hết phần hôm nay." },
};

const badgeNames: Record<string, Gloss> = {
  "first-light": { en: "First light", vi: "Ánh đèn đầu tiên" },
  "ten-talks": { en: "Old friends", vi: "Bạn thân quen" },
  "thirty-talks": { en: "On a roll", vi: "Càng nói càng mê" },
  "perfect-night": { en: "Three-star night", vi: "Đêm ba sao" },
  "four-weeks": { en: "Four steady weeks", vi: "Bốn tuần đều đặn" },
  "phrases-30": { en: "Natural phrasing", vi: "Nói tự nhiên" },
  "mistakes-20": { en: "Not afraid of mistakes", vi: "Không ngại nói sai" },
  "reviews-50": { en: "Learning by reviewing", vi: "Ôn cũ học mới" },
  "mastered-1": { en: "First one mastered", vi: "Đã sửa được câu đầu tiên" },
  "mastered-20": { en: "Twenty mastered", vi: "Đã nắm vững 20 câu" },
};

export function badgeName(id: string, floor: number): Gloss {
  return badgeNames[id] ?? { en: `Floor ${floor} complete`, vi: `Đã vượt tầng ${floor}` };
}

const badgeRules: Record<string, Gloss> = {
  "first-light": { en: "Finish one lesson", vi: "Học xong buổi đầu" },
  "ten-talks": { en: "Finish 10 lessons", vi: "Học xong 10 buổi" },
  "thirty-talks": { en: "Finish 30 lessons", vi: "Học xong 30 buổi" },
  "perfect-night": { en: "Earn all three stars in one night", vi: "Đạt ba sao trong một buổi" },
  "four-weeks": { en: "Meet the weekly goal four weeks in a row", vi: "Đạt mục tiêu 4 tuần liên tiếp" },
  "phrases-30": { en: "Use 30 phrases", vi: "Dùng 30 câu mẫu" },
  "mistakes-20": { en: "Collect 20 corrections", vi: "Ghi 20 câu cần sửa" },
  "reviews-50": { en: "Review 50 times", vi: "Ôn 50 lần" },
  "mastered-1": { en: "Master one correction", vi: "Nắm vững một câu đã sửa" },
  "mastered-20": { en: "Master 20 corrections", vi: "Nắm vững 20 câu đã sửa" },
};

export function badgeRule(id: string): Gloss {
  return badgeRules[id] ?? { en: "Complete the floor challenge", vi: "Hoàn thành thử thách của tầng" };
}
