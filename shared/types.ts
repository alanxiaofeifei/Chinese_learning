import type { ContentIssue } from "./proofread.ts";
import type { Guess } from "./observations.ts";

export type Role = "coach" | "learner";

export const MISTAKE_KINDS = {
  order: "语序",
  measure: "量词",
  complement: "补语",
  aspect: "了着过",
  function: "虚词",
  word: "用词",
  tone: "发音声调",
  natural: "不地道",
} as const;
export type MistakeKind = keyof typeof MISTAKE_KINDS;

export type Rating = "again" | "hint" | "good";

export const BOARD_LIMIT = 4000;
export interface Board {
  text: string;
  revision: number;
}

export interface Session {
  id: string;
  topicId: string;
  heldOn: string;
  startedAt: string;
  finishedAt: string | null;
  phrasesUsed: string[];
  takeaways?: string[];
  reviewsCleared: boolean;
  feedback: string;
  guess: Guess | null;
  /** 课堂中带上板书。收工后只标记有无，打开回顾再取正文。 */
  board?: Board;
  hasBoard?: boolean;
}

export interface Mistake {
  id: string;
  sessionId: string | null;
  targetTopicId?: string;
  said: string;
  better: string;
  kind: MistakeKind;
  note: string;
  box: number;
  /** 下次复习日期；null 表示已掌握。 */
  dueOn: string | null;
  createdOn: string;
  createdAt: string;
}

export type RemovedMistake = Pick<Mistake, "id" | "kind" | "box" | "createdOn" | "createdAt"> & { deletedAt: string };

export interface Review {
  id: string;
  mistakeId: string;
  rating: Rating;
  reviewedOn: string;
  ratedBy: Role | null;
  reviewedAt: string | null;
  previousBox: number | null;
  /** 有些旧评分没有记录原到期日。 */
  previousDueOn?: string | null;
}

export interface Relapse {
  id: string;
  mistakeId: string;
  sessionId: string | null;
  occurredOn: string;
  occurredAt: string;
  previousBox: number;
}

/** 一次仅返回当前师生的课堂，学员端没有账号名单。 */
export interface Snapshot {
  student?: import("./students.ts").Classroom;
  tipsAllowed?: boolean;
  recordings?: import("./voice.ts").Recording[];
  role: Role;
  today: string;
  timeZone: string;
  sessions: Session[];
  issues?: ContentIssue[];
  checkedTopics?: string[];
  mistakes: Mistake[];
  /** 单独列出带走的目标句，成长统计只计复习，不计作错误。 */
  takeaways?: Mistake[];
  reviewCount: number;
  reviews: Review[];
  undoReviewId: string | null;
  removed: RemovedMistake[];
  relapses: Relapse[];
}
