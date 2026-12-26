import type { Line } from "../content/types.ts";

export const REVIEW_MODEL = "gpt-5.4-mini";
export const SENTENCE_MAX = 200;
export const QUESTION_MAX = 120;

export interface ReviewTip {
  example: Line;
  tip: Line;
}

export interface TipRequest {
  sentence: string;
  question: string;
  confirmed: true;
}

const breaks = /[\r\n\u2028\u2029]/;
const contact = /https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.\w+|(?:\d[ -]?){9}/i;

/** 只收一句中文。允许句末标点、引号和小数，拒绝整段板书。 */
export function singleSentence(value: string): boolean {
  return /\p{Script=Han}/u.test(value) && !breaks.test(value) &&
    !/[。！？!?；;][^。！？!?；;]*[\p{L}\d]|[.](?:\s+|(?=\p{Script=Han}))[\p{L}\d]/u.test(value);
}

export function inputIssue(sentence: string, question: string) {
  if (sentence.length > SENTENCE_MAX || !singleSentence(sentence)) return "sentence";
  if (question.length > QUESTION_MAX || breaks.test(question)) return "question";
  if (contact.test(sentence) || contact.test(question)) return "contact";
}

export function parseRequest(value: unknown): TipRequest | undefined {
  if (!value || typeof value !== "object") return;
  const data = value as Record<string, unknown>;
  if (data.confirmed !== true || typeof data.sentence !== "string" || typeof data.question !== "string") return;
  if (Object.keys(data).length !== 3 || inputIssue(data.sentence, data.question)) return;
  return { sentence: data.sentence.trim(), question: data.question.trim(), confirmed: true };
}

function isLine(value: unknown, maxChinese: number): value is Line {
  if (!value || typeof value !== "object") return false;
  const fields = value as Record<string, unknown>;
  return Object.keys(fields).length === 3 && typeof fields.zh === "string" && singleSentence(fields.zh)
    && ["zh", "en", "vi"].every((lang) => {
      const text = fields[lang];
      return typeof text === "string" && !!text.trim() && !breaks.test(text) &&
        text.length <= (lang === "zh" ? maxChinese : 180) && !contact.test(text);
    });
}

export function isReviewTip(value: unknown): value is ReviewTip {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return Object.keys(data).length === 2 && isLine(data.example, 44) && isLine(data.tip, 56);
}
