import type { Syllable } from "../content/types.ts";

export interface Readings {
  common: Record<string, string>;
  special: Record<string, string>;
}

/** 只在构建时运行。一个字最常用的音存一份。遇到变调、轻声和多音字，保留原句整行的读音。 */
export function buildReadings(texts: Iterable<string>, annotate: (text: string) => Syllable[]): Readings {
  const lines = new Map<string, Syllable[]>();
  const counts = new Map<string, Map<string, number>>();
  for (const text of new Set(texts)) {
    const row = annotate(text);
    lines.set(text, row);
    for (const { char, reading } of row) {
      if (!reading) continue;
      const word = counts.get(char) ?? new Map<string, number>();
      word.set(reading, (word.get(reading) ?? 0) + 1);
      counts.set(char, word);
    }
  }
  const common: Record<string, string> = {};
  for (const [char, word] of counts) {
    common[char] = [...word].sort((a, b) => b[1] - a[1])[0]![0];
  }
  const special: Record<string, string> = {};
  for (const [text, row] of lines) {
    if (row.some(({ char, reading }) => (common[char] ?? null) !== reading)) {
      special[text] = row.map((s) => s.reading ?? "").join(" ");
    }
  }
  return { common, special };
}

/** 只供内置例句使用。板书原文、教练自由输入的内容仍用完整词典。 */
export function practicePinyin(text: string, { common, special }: Readings): Syllable[] {
  const row = special[text]?.split(" ");
  return Array.from(text, (char, i) => ({ char, reading: (row ? row[i] : common[char]) || null }));
}
