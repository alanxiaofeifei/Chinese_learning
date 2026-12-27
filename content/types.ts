/** 一句话的三种语言。拼音由前端自动标注，不用写。 */
export interface Line {
  zh: string;
  en: string;
  vi: string;
}

export interface Phrase extends Line {
  /** 台湾同事的不同说法，只在用词真的不一样时才写（繁体）。 */
  tw?: string;
}

/** 听得懂但不地道的说法 → 中国人会怎么说。 */
interface Upgrade {
  from: string;
  to: string;
  why: Omit<Line, "zh">;
}

/** 课堂上由真人说的备选句。sound 写常见听感，保留字典读音与实际说法的区别。 */
export interface Contrast {
  cue: Line & { sound: string };
  clue: Line;
  reply: Line;
}

export interface Topic {
  id: string;
  floor: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
  kind: "life" | "work";
  /** 每层最后一个：角色扮演闯关任务。 */
  boss?: true;
  /** 两个人一起聊过、待改项处理完，教练才能确认校对。 */
  unreviewed?: true;
  title: Line;
  scene: Line;
  /** 选聊的文化背景或有日期的新闻材料。原文只在点链接时打开。 */
  background?: Line;
  contrast?: [Contrast, Contrast];
  source?: { name: Line; url: string };
  /** 教练开场问的问题，从容易到难。 */
  openers: Line[];
  /** 冷场时教练接着追问，只给教练看，所以只有中文。 */
  followUps: string[];
  /** 今晚的目标句。用上 3 句就有“地道星”。 */
  phrases: Phrase[];
  upgrades: Upgrade[];
  /** 睡前发一条 30 秒语音。 */
  homework: Line;
}

export interface Syllable {
  char: string;
  /** 标点、数字、字母没有拼音。 */
  reading: string | null;
}

/** 首页不用预先下载所有楼层的问题、练习和三语释义。 */
export type TopicPreview = Pick<Topic, "id" | "title" | "floor" | "kind" | "boss" | "unreviewed"> & {
  scene: Line;
  /** 每个字只传读音，标题本身已有汉字。字母、空格和符号用 null 占位。 */
  titlePinyin: (string | null)[];
  phrases: string[];
};
