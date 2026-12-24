import type { StarKind } from "../shared/rewards.ts";
import type { Line } from "./types.ts";

type Gloss = Omit<Line, "zh">;

export function starLabel(count: number) {
  return count + " 颗星 · " + count + (count === 1 ? " star" : " stars") + " · " + count + " sao";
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
