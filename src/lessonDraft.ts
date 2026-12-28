import { classroomKey } from "./classroom.ts";
import { MAX_TAKEAWAYS } from "../shared/review.ts";
import { isGuess, type Guess } from "../shared/observations.ts";
import type { Role } from "../shared/types.ts";

export const STEPS = [
  { key: "review", name: "热身复习", en: "Review", vi: "Ôn tập", minutes: 10 },
  { key: "talk", name: "开聊", en: "Talk", vi: "Trò chuyện", minutes: 35 },
  { key: "correct", name: "纠错", en: "Correct", vi: "Sửa câu", minutes: 10 },
  { key: "finish", name: "收工", en: "Wrap up", vi: "Kết thúc", minutes: 5 },
] as const;

interface Draft {
  step: (typeof STEPS)[number]["key"];
  index: number;
  feedback: string;
  guess: Guess | null;
  takeaways: string[];
}

const prefix = () => classroomKey("lesson:");
export const draftKey = (id: string, role: Role) => `${prefix()}${role}:${id}`;

export function readDraft(key: string, size: number): Draft {
  const empty: Draft = { step: "review", index: 0, feedback: "", guess: null, takeaways: [] };
  try {
    const saved: Draft = JSON.parse(localStorage.getItem(key) ?? "null");
    if (saved && STEPS.some((s) => s.key === saved.step)) {
      return {
        step: saved.step,
        index: Number.isInteger(saved.index) && saved.index >= 0 && saved.index < size ? saved.index : 0,
        takeaways: Array.isArray(saved.takeaways)
          ? [...new Set(saved.takeaways.filter((t) => typeof t === "string"))].slice(0, MAX_TAKEAWAYS) : [],
        guess: isGuess(saved.guess) ? saved.guess : null,
        feedback: typeof saved.feedback === "string" ? saved.feedback.slice(0, 500) : "",
      };
    }
  } catch {
    // 禁止本地存储或草稿损坏时，从热身开始。
  }
  return empty;
}

export function writeDraft(key: string, draft: Draft) {
  try {
    localStorage.setItem(key, JSON.stringify(draft));
  } catch {
    // 组件内仍保留草稿。
  }
}

/** 只在拿到服务器快照后清理。另一台设备收工或放弃时一样生效。 */
export function cleanDrafts(activeId?: string) {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix()) && (!activeId || !key.endsWith(":" + activeId))) localStorage.removeItem(key);
    }
  } catch {
    // 隐私模式下可能不能读取。
  }
}
