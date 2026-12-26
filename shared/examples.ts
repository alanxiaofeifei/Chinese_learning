import { expressions, line } from "../content/reviewExamples.ts";
import type { Line, Topic } from "../content/types.ts";
import type { Mistake, MistakeKind } from "./types.ts";

type Correction = Pick<Mistake, "better" | "kind" | "note">;
export interface Practice {
  text?: string;
  corrections?: readonly Correction[];
  takeaways?: readonly string[];
  topicId?: string;
  board?: boolean;
}

export interface Source {
  text: string;
  note?: string;
  kind?: MistakeKind;
}

/** 只取改法。板书常写成“原话 → 改法”，教练的说明只用于判断用法。 */
export function sentences(text: string): string[] {
  const parts = text.split(/[\r\n]+/).flatMap((row) => {
    const positive = row.split(/\s*(?:→|=>|->|改(?:成|为)[：:]?)\s*/).at(-1)!;
    return positive.match(/[^。！？!?；;]+[。！？!?；;]*[”」』"]?/g) ?? [];
  });
  return [...new Set(parts.map((s) => s.trim().replace(/^(?:[-•·]\s*|\d+[.、）)]\s*|(?:改法|例句|地道说法)[：:]\s*)/, ""))
    .filter((s) => /\p{L}/u.test(s)))];
}

export function sourcesFor({ text, corrections, takeaways }: Practice): Source[] {
  const sources: Source[] = [];
  function add(value: string, correction?: Correction) {
    for (const sentence of sentences(value)) {
      if (!sources.some((s) => s.text === sentence)) {
        sources.push({ text: sentence, kind: correction?.kind, note: correction?.note });
      }
    }
  }
  if (text) add(text);
  for (const m of corrections ?? []) add(m.better, m);
  for (const phrase of takeaways ?? []) add(phrase);
  return sources;
}

type Words = Record<string, [string, string]>;
const places: Words = {
  家里: ["at home", "ở nhà"], 家: ["at home", "ở nhà"], 公司: ["at work", "ở công ty"],
  学校: ["at school", "ở trường"], 办公室: ["in the office", "ở văn phòng"], 公园: ["in the park", "ở công viên"],
  食堂: ["in the cafeteria", "ở căng tin"], 图书馆: ["in the library", "ở thư viện"], 楼下: ["downstairs", "ở dưới nhà"],
  咖啡馆: ["at the café", "ở quán cà phê"], 咖啡店: ["at the coffee shop", "ở quán cà phê"],
  宿舍: ["in the dorm", "ở ký túc xá"], 餐厅: ["at the restaurant", "ở nhà hàng"],
};
const actions: Words = {
  吃饭: ["eat", "ăn cơm"], 吃早饭: ["have breakfast", "ăn sáng"], 吃早餐: ["have breakfast", "ăn sáng"],
  吃午饭: ["have lunch", "ăn trưa"], 吃晚饭: ["have dinner", "ăn tối"], 看书: ["read", "đọc sách"],
  学习: ["study", "học"], 学中文: ["study Chinese", "học tiếng Trung"], 练中文: ["practice Chinese", "luyện tiếng Trung"],
  看电影: ["watch movies", "xem phim"], 喝咖啡: ["have coffee", "uống cà phê"], 喝茶: ["drink tea", "uống trà"],
  散步: ["go for walks", "đi dạo"], 跑步: ["run", "chạy bộ"], 锻炼: ["exercise", "tập thể dục"],
  开会: ["have meetings", "họp"], 工作: ["work", "làm việc"], 上班: ["work", "làm việc"], 聊天: ["chat", "trò chuyện"],
  打电话: ["make calls", "gọi điện"], 休息: ["rest", "nghỉ ngơi"], 做饭: ["cook", "nấu ăn"], 上课: ["take classes", "học"],
};
const times: Words = {
  起床: ["get up", "dậy"], 出门: ["leave home", "ra khỏi nhà"], 上班: ["start work", "đi làm"],
  下班: ["finish work", "tan làm"], 回家: ["go home", "về nhà"], 到家: ["get home", "về đến nhà"],
  睡觉: ["go to bed", "đi ngủ"], 上课: ["start class", "vào học"], 吃饭: ["eat", "ăn cơm"],
  吃早饭: ["have breakfast", "ăn sáng"], 吃午饭: ["have lunch", "ăn trưa"], 吃晚饭: ["have dinner", "ăn tối"],
};
const hours = ["", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
const goods: Words = {
  件衣服: ["a piece of clothing", "một bộ quần áo"], 件外套: ["a jacket", "một chiếc áo khoác"],
  件衬衫: ["a shirt", "một chiếc áo sơ mi"], 条裤子: ["a pair of pants", "một chiếc quần"],
  杯咖啡: ["a cup of coffee", "một cốc cà phê"], 杯茶: ["a cup of tea", "một tách trà"],
  瓶水: ["a bottle of water", "một chai nước"], 碗面: ["a bowl of noodles", "một bát mì"],
  杯奶茶: ["a cup of milk tea", "một cốc trà sữa"], 双鞋: ["a pair of shoes", "một đôi giày"],
  本书: ["a book", "một quyển sách"], 把伞: ["an umbrella", "một chiếc ô"], 张票: ["a ticket", "một tấm vé"],
};
const match = (text: string, words: Words) => Object.keys(words).find((word) => text.startsWith(word));

/** 从改好的句子里保留真实的地点、动作、时间或量词组合，只替换有三语对应的部分。 */
function variations(text: string): Line[] {
  const tail = text.split("在").slice(1).at(-1);
  const where = tail && match(tail, places);
  if (tail && where) {
    const activity = tail.slice(where.length).replace(/^([吃看喝学练上开打做聊散跑])了/, "$1");
    const what = match(activity, actions);
    if (what) {
      const [place, noi] = places[where]!;
      const [action, viec] = actions[what]!;
      const verb = place === "at work" && action === "work" ? "work at the office" : action + " " + place;
      return [
        line("我平时在" + where + what + "。", "I usually " + verb + ".", "Mình thường " + viec + " " + noi + "."),
        line("你也在" + where + what + "吗？", "Do you also " + verb + "?", "Bạn cũng " + viec + " " + noi + " à?"),
        line("我有时候会在" + where + what + "。", "Sometimes I " + verb + ".", "Thỉnh thoảng mình " + viec + " " + noi + "."),
      ];
    }
  }

  const clock = text.match(/(?:^|[^零一二两三四五六七八九十百\d])([一二两三四五六七八九十\d]{1,2})点(半?)([\u4e00-\u9fff]+)/);
  if (clock) {
    const hour = Number(clock[1]) || hours.indexOf(clock[1] === "二" ? "两" : clock[1]!);
    const what = match(clock[3]!, times);
    if (what && hours[hour]) {
      const [action, viec] = times[what]!;
      const at = hours[hour] + "点" + clock[2];
      const en = hour + (clock[2] ? ":30" : ":00");
      const vi = hour + " giờ" + (clock[2] ? " rưỡi" : "");
      return [
        line("我平时" + at + what + "。", "I usually " + action + " at " + en + ".", "Mình thường " + viec + " lúc " + vi + "."),
        line("你也是" + at + what + "吗？", "Do you also " + action + " at " + en + "?", "Bạn cũng " + viec + " lúc " + vi + " à?"),
        line("我得" + at + what + "。", "I have to " + action + " at " + en + ".", "Mình phải " + viec + " lúc " + vi + "."),
      ];
    }
  }

  const item = Object.keys(goods).find((key) => new RegExp("[一二两三四五六七八九十\\d]" + key).test(text));
  if (item) {
    const [en, vi] = goods[item]!;
    return [
      line("我还想买一" + item + "。", "I’d also like to buy " + en + ".", "Mình còn muốn mua " + vi + " nữa."),
      line("我只买了一" + item + "。", "I only bought " + en + ".", "Mình chỉ mua " + vi + " thôi."),
      line("帮我买一" + item + "吧。", "Could you buy me " + en + "?", "Mua giúp mình " + vi + " nhé."),
    ];
  }
  return [];
}

/** 构建时走同一套搭配规则，给所有可能出现的例句预先注音。 */
export function* practiceTexts(topics: readonly Topic[]) {
  for (const topic of topics) for (const phrase of topic.phrases) yield phrase.zh;
  for (const [, a, b] of expressions) {
    yield a.zh;
    yield b.zh;
  }
  for (const where of Object.keys(places)) {
    for (const what of Object.keys(actions)) {
      for (const item of variations("在" + where + what)) yield item.zh;
    }
  }
  for (const hour of hours.slice(1)) {
    for (const when of ["点", "点半"]) {
      for (const what of Object.keys(times)) {
        for (const item of variations(hour + when + what)) yield item.zh;
      }
    }
  }
  for (const goodsName of Object.keys(goods)) {
    for (const item of variations("两" + goodsName)) yield item.zh;
  }
}

function findPair(text: string) {
  const phrase = text.length === 1 ? "“" + text + "”" : text;
  const pair = expressions.find(([cue]) => cue.test(phrase));
  return pair ? [pair[1], pair[2]] : [];
}

function focused(phrase: string) {
  const lines = variations(phrase);
  return lines.length ? lines : findPair(phrase);
}

const practiceByKind: Record<MistakeKind, string> = {
  order: "先说时间", measure: "量词", complement: "结果补语", aspect: "“过”",
  function: "因为", word: "顺便", tone: "一碗汤", natural: "还挺",
};

function examplesFor({ text, note }: Source) {
  const emphasis = note?.match(/[“‘「『"]([^”’」』"]+)[”’」』"]/)?.[1];
  if (emphasis && text.includes(emphasis)) {
    const pair = focused(emphasis);
    if (pair.length) return pair;
  }
  const focus = text.match(/[“‘「『"]([^”’」』"]+)[”’」』"]/)?.[1];
  if (focus) {
    const quoted = focused(focus);
    if (quoted.length) return quoted;
  }
  const exact = variations(text);
  if (exact.length) return exact;
  // 泛泛的表扬不一定是示范句，继续找同一场里的具体改法。
  if (!note && /(?:说|用|讲|读|答)得(?:很|真|非常|挺|不错|好)|进步|继续加油/.test(text)) return [];
  const direct = findPair(text);
  if (direct.length) return direct;
  return note ? findPair(note) : [];
}

export interface Examples {
  source: Source;
  lines: Line[];
  basis: "matched" | "topic" | "kind";
}

const compact = (text: string) => text.replace(/[\s\p{P}]/gu, "");

/** 先选有针对性的变式。找不到时明确标为同话题或同类，永远不拿原话当示范。 */
export function practiceFor(sources: Source[], topic?: Pick<Topic, "phrases">): Examples | undefined {
  const source = sources[0];
  if (!source) return;
  const originals = sources.map((s) => compact(s.text)).filter(Boolean);
  function fresh(lines: Line[]) {
    return lines.filter((line) => !originals.some((original) => original.includes(compact(line.zh))));
  }
  for (const candidate of sources) {
    const lines = fresh(examplesFor(candidate));
    if (lines.length) return { basis: "matched", source: candidate, lines };
  }
  if (topic) {
    const lines = fresh(topic.phrases);
    if (lines.length) return { basis: "topic", source, lines };
  }
  if (source.kind) {
    const lines = fresh(findPair(practiceByKind[source.kind]));
    if (lines.length) return { basis: "kind", source, lines };
  }
}
