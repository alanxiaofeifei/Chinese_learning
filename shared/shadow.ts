import type { Role } from "./types.ts";
import type { Recording } from "./voice.ts";

export interface TextInfo { id: string; title: string; owner: Role; count: number }
export interface PrivateText extends TextInfo { lines: string[]; recordings: Recording[] }

export const textSlot = (id: string, index: number) => "shadow/" + id + "/" + index;
export const questionSlot = (topic: string, line: string) => "question/" + topic + "/" + encodeURIComponent(line);

export const MAX_CHARACTERS = 12_000;
export const MAX_LINES = 300;
export const MAX_TITLE = 60;

/** 句末引号、标点留在前一句。连续句号、网址和小数不从中间拆开。 */
export function separate(text: string, automatic: boolean) {
  const pieces = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const lines = automatic
    ? pieces.replace(/(?:[。！？!?]+|…{2,}|\.+(?=\s|$))[”’」』）》"']*/gu, "$&\n")
    : pieces;
  return lines.split("\n").map((line) => line.trim()).filter(Boolean);
}

export function textProblem(lines: string[]) {
  if (!lines.length || lines.some((line) => !line.trim() || /[\n\r]/.test(line))) return "empty";
  if (lines.length > MAX_LINES || lines.join("\n").length > MAX_CHARACTERS) return "long";
  if (lines.some((line) => !/[\p{L}\p{N}]/u.test(line))) return "punctuation";
  return null;
}

/** 只忽略句末语气标点和空白，数字、声调和字形不同均不借用别句的声音。 */
export function soundKey(raw: string) {
  return raw.replace(/\s/g, "").replace(/[。.]+$/, "");
}
