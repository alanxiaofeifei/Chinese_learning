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
export interface Upgrade {
  from: string;
  to: string;
  why: Omit<Line, "zh">;
}

export interface Topic {
  id: string;
  floor: 1 | 2 | 3 | 4;
  kind: "life" | "work";
  /** 每层最后一个：角色扮演闯关任务。 */
  boss?: true;
  title: Line;
  scene: Line;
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
