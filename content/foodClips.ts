/** 课堂入口、指引和原声返回链接共用同一张对应表。 */
export const foodClips = new Map<string, readonly ("hotpot" | "roujiamo" | "tofu" | "cuisine")[]>([
  ["steamed-buns", ["roujiamo"]],
  ["tea-house", ["cuisine"]],
  ["eight-cuisines", ["cuisine", "tofu"]],
  ["hotpot-client", ["hotpot"]],
  ["boss-xian-snacks", ["roujiamo"]],
]);
