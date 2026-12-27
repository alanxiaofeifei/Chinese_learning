/**
 * 已完成逐课 AI 校对的话题名单与元信息。
 *
 * 注意：此清单仅表示已完成 AI 校对且当前无遗留文本疑点（用于撤下默认“还没校对”提示），
 * 绝不等同于真人教练课后确认（`topic_checks`）。全部话题源码仍保留 `unreviewed: true`。
 * 若某话题后续收到新的“这句不对”待改反馈，`needsCheck` 会重新返回 `true` 提醒教练处理。
 */

export const AI_PROOFREAD_META = {
  at: "2026-12-27",
  by: "AI 校对（Gemini）",
} as const;

export const AI_PROOFREAD_TOPICS: ReadonlySet<string> = new Set([
  // 1 楼
  "how-was-today",
  "what-to-eat",
  "at-home",
  "shift-handover",
  "boss-line-tour",
  // 2 楼
  "weekend",
  "wechat-tone",
  "small-talk",
  "describe-defect",
  "boss-client-complaint",
  // 3 楼
  "online-shopping",
  "kids-school",
  "see-a-doctor",
  "disagree-in-meeting",
  "boss-audit",
  // 4 楼（festivals.webp 已核图确认长辈为女性，保留 bà）
  "festivals",
  "polite-words",
  "embarrassing-story",
  "write-to-client",
  "boss-client-dinner",
  // 5 楼
  "give-and-take-compliments",
  "say-no-kindly",
  "ask-for-a-favor",
  "clear-up-a-misunderstanding",
  "boss-negotiate-delivery",
  // 6 楼
  "childhood-back-home",
  "when-stressed",
  "different-customs",
  "explain-improvement",
  "boss-joint-meeting",
  // 7 楼
  "moon-festival",
  "shadow-play",
  "old-lane",
  "tea-guests",
  "paper-cut-booth",
  // 8 楼
  "concert-buddy",
  "pin-trade",
  "park-reset",
  "group-reply",
  "live-shop",
  // 9 楼
  "phone-upgrade",
  "ai-photo",
  "feed-loop",
  "ai-minutes",
  "robot-demo",
  // 10 楼
  "news-source",
  "rainy-delivery",
  "three-hosts",
  "repair-label",
  "news-brief",
  // 11 楼
  "lobby-greeting",
  "cafe-here",
  "flower-count",
  "broken-call",
  "boss-confirm-shipment",
  // 12 楼
  "steamed-buns",
  "tea-house",
  "eight-cuisines",
  "hotpot-client",
  "boss-xian-snacks",
]);

export function isAiProofread(topicId: string): boolean {
  return AI_PROOFREAD_TOPICS.has(topicId);
}
