import type { Mistake } from "./types.ts";

export const GUESSES = {
  rare: { zh: "几乎不用猜", en: "Hardly any guessing", vi: "Hầu như không phải đoán" },
  sometimes: { zh: "偶尔要猜", en: "Some guessing", vi: "Đôi lúc phải đoán" },
  often: { zh: "经常要猜", en: "Frequent guessing", vi: "Thường phải đoán" },
} as const;

export type Guess = keyof typeof GUESSES;

export function isGuess(value: unknown): value is Guess {
  return typeof value === "string" && Object.hasOwn(GUESSES, value);
}

const clean = (s: string) => s.toLowerCase().replace(/[\p{P}\s]/gu, "");

function score(input: string, text: string) {
  const other = clean(text);
  if (input === other) return 3;
  if (other.includes(input) || (other.length > 1 && input.includes(other))) return 2;
  if (input.length < 3 || other.length < 3) return 0;
  // 两个字为一组，按重叠比例找相似说法。不同语序也能匹配一部分。
  let matches = 0;
  for (let i = 1; i < input.length; i++) {
    if (other.includes(input.slice(i - 1, i + 1))) matches++;
  }
  return (2 * matches) / (input.length + other.length - 2);
}

export function similarMistakes(mistakes: Mistake[], said: string) {
  const input = clean(said);
  if (input.length < 2) return [];
  return mistakes
    .map((m) => ({ m, rank: Math.max(score(input, m.said), score(input, m.better)) }))
    .filter(({ rank }) => rank >= 0.4)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 3)
    .map(({ m }) => m);
}
