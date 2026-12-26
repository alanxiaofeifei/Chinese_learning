import type { Expression } from "../content/expressions.ts";
import { sentences, type Source } from "./examples.ts";

// 只忽略大小写、空格和标点。兼容「ＡＩ味儿」和只用一条横线的歇后语。
const key = (text: string) => text.normalize("NFKC").toLowerCase().replace(/[\s\p{P}]/gu, "");

// 保留例句中真正用到词目的那句话，课堂上照写过也能换一种说法复习。
export function expressionIndex(cards: Expression[]) {
  const index = new Map<string, string>();
  for (const { term, spoken } of cards) {
    index.set(key(term), term);
    const sentence = sentences(spoken.zh).find((part) => part.includes(term));
    if (sentence) index.set(key(sentence), term);
    if (term.includes("——")) index.set(key(term.split("——")[0]!), term);
  }
  return index;
}

export interface RequestedExpression {
  term: string;
  source: Source;
}

const quoted = (text: string) => text.match(/[“‘「『"']([^”’」』"']+)[”’」』"']/u)?.[1];

/** 只认单独写的词、教练点出的用法或明确的练习指令。“面包真香”不等于要练网络用语。 */
export function requestedExpression(sources: Source[], index: ReadonlyMap<string, string>): RequestedExpression | undefined {
  for (const source of sources) {
    const { text, note } = source;
    const emphasis = note && quoted(note);
    const focus = quoted(text);
    const named = emphasis && key(text).includes(key(emphasis)) ? emphasis : focus;
    const phrase = named ?? text.replace(/^(?:下次|今天|明天)?(?:再)?(?:试试|练一练|练一下|练习|练|复习|接一句)[：:\s]*/u, "");
    const term = index.get(key(text)) ?? index.get(key(phrase));
    if (term) return { term, source };
  }
}

/** 例句可能有好几句话。教练已经写完整句时，只给没有说过的另一种说法。 */
export function newExamples(card: Expression, sources: Source[]) {
  const original = sources.map(({ text }) => key(text)).join("");
  return [card.spoken, card.retell].filter((line) => !original.includes(key(line.zh)));
}

export function* expressionTexts(cards: Expression[]) {
  for (const card of cards) {
    yield card.spoken.zh;
    yield card.retell.zh;
  }
}
