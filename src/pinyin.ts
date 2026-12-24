import { customPinyin, pinyin } from "pinyin-pro";

/** 词库认错的词在这里纠正。改完跑 npm test，例句在 test/unit/pinyin.test.ts。 */
customPinyin({
  还给: "huán gěi",
  一动不动: "yí dòng bú dòng",
  怎么着: "zěn me zhe",
  抱着: "bào zhe",
  请个假: "qǐng gè jià",
  半天假: "bàn tiān jià",
  只回: "zhǐ huí",
  好嘞: "hǎo lei",

  // 轻声词：词库多半标成全声，念出来就不像中国人说话。
  舒服: "shū fu",
  意思: "yì si",
  消息: "xiāo xi",
  热闹: "rè nao",
  麻烦: "má fan",
  东西: "dōng xi",
  客气: "kè qi",
  朋友: "péng you",
  味道: "wèi dao",
  告诉: "gào su",
  事情: "shì qing",
  别人: "bié ren",
  家里: "jiā li",
  哪里: "nǎ li",
  时候: "shí hou",
  老婆: "lǎo po",
  先生: "xiān sheng",
  明白: "míng bai",
  生意: "shēng yi",
  耽误: "dān wu",
  打听: "dǎ ting",
  打算: "dǎ suan",
  商量: "shāng liang",
  脑袋: "nǎo dai",
  眼睛: "yǎn jing",
  清楚: "qīng chu",
  厉害: "lì hai",
  地方: "dì fang",
  关系: "guān xi",
  学生: "xué sheng",
  故事: "gù shi",
  名字: "míng zi",
  笑话: "xiào hua",
});

export interface Syllable {
  char: string;
  /** 标点、数字、字母没有拼音。 */
  reading: string | null;
}

/** “得”读 dé 的词。词库常把助词 de 也标成 dé，所以反过来：不在这张表里的都不读 dé。 */
const DE2_WORDS = ["难得", "值得", "获得", "取得", "得到", "得出", "得知", "得分", "得意", "得罪", "心得", "所得", "不得不", "不得了", "笑不得"];
/** “得”前面是这些字，或者在句首，读 děi（必须）。 */
const BEFORE_DEI = "我你您他她它们就也还都总定必";

function readDe(text: string, i: number): string {
  const inWord = DE2_WORDS.some((w) => {
    const start = i - w.indexOf("得");
    return start >= 0 && text.startsWith(w, start);
  });
  if (inWord) return "dé";
  const prev = text[i - 1];
  return prev === undefined || /\P{Script=Han}/u.test(prev) || BEFORE_DEI.includes(prev) ? "děi" : "de";
}

/** 儿化音写成 r；“女儿”“儿子”里是独立音节，照旧。 */
function isErhua(text: string, i: number): boolean {
  return i > 0 && !"女婴幼孤".includes(text[i - 1]!) && !"子女童歌".includes(text[i + 1] ?? " ");
}

export function annotate(text: string): Syllable[] {
  return pinyin(text, { type: "all" }).map(({ origin, pinyin: reading, isZh }, i) => {
    if (!isZh) return { char: origin, reading: null };
    if (origin === "得") return { char: origin, reading: readDe(text, i) };
    if (origin === "儿" && isErhua(text, i)) return { char: origin, reading: "r" };
    return { char: origin, reading };
  });
}
