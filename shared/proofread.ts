import type { Line, Phrase, Topic } from "../content/types.ts";

export const issueParts = {
  zh: { zh: "中文", en: "Chinese", vi: "Tiếng Trung" },
  pinyin: { zh: "拼音", en: "Pinyin", vi: "Phiên âm" },
  en: { zh: "英文", en: "English", vi: "Tiếng Anh" },
  vi: { zh: "越南语", en: "Vietnamese", vi: "Tiếng Việt" },
  tw: { zh: "台湾用词", en: "Taiwan usage", vi: "Cách nói ở Đài Loan" },
} satisfies Record<string, Line>;
// 私人错句只记编号和部位。清单复制时永远不带原话、改法或拼音。
export const PRIVATE_NOTE = "@note";

export type Part = keyof typeof issueParts;
export type Source = Pick<Phrase, "zh"> & Partial<Phrase> & { sound?: string };

export interface ContentIssue {
  id: string;
  topicId: string;
  lineKey: string;
  part: Part;
  markedAt: string;
  markedBy: "coach" | "learner";
}

/** 与页面和校对清单共用。只接受确实存在的行、语言和拼音。 */
export function sourceLine(topic: Topic, key: string): Source | undefined {
  if (key === "title" || key === "scene" || key === "background" || key === "homework") return topic[key];
  const pair = /^(hear|clue|reply)-([01])$/.exec(key);
  if (pair) {
    const part = topic.contrast?.[Number(pair[2])];
    return pair[1] === "hear" ? part?.cue : pair[1] === "clue" ? part?.clue : part?.reply;
  }
  const match = /^(opener|follow|phrase|from|to)-(0|[1-9]\d*)$/.exec(key);
  if (!match) return undefined;
  const i = Number(match[2]);
  switch (match[1]) {
    case "opener": return topic.openers[i];
    case "follow": return topic.followUps[i] ? { zh: topic.followUps[i] } : undefined;
    case "phrase": return topic.phrases[i];
    case "from": return topic.upgrades[i] ? { zh: topic.upgrades[i].from } : undefined;
    case "to": return topic.upgrades[i] ? { zh: topic.upgrades[i].to, ...topic.upgrades[i].why } : undefined;
  }
}

export function lineParts(line: Source) {
  return (Object.keys(issueParts) as Part[]).filter((part) => part === "pinyin" || line[part]);
}
