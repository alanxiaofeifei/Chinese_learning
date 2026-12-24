import type { Role } from "./types.ts";

export const VOICE_RATE = 16_000;
export const MAX_SECONDS = 180;
export const WAV_HEADER = 44;
export const MAX_VOICE_BYTES = WAV_HEADER + 2 * VOICE_RATE * MAX_SECONDS;
export const CONSENT_VERSION = "voice-v1";

export interface Recording {
  id: string;
  slot: string;
  owner: Role;
  recordedOn: string;
  durationMs: number;
}

export const monthlySlot = (month: string) => "monthly/" + month;
export const homeworkSlot = (id: string) => "homework/" + id;

/** 统一存单声道 16 位 PCM。字节数能直接算出时长，不用相信客户端上报的值。 */
export function headerFor(samples: number) {
  const header = new DataView(new ArrayBuffer(WAV_HEADER));
  const size = samples * 2;
  header.setUint32(0, 0x52494646); // RIFF
  header.setUint32(4, 36 + size, true);
  header.setUint32(8, 0x57415645); // WAVE
  header.setUint32(12, 0x666d7420); // fmt
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true);
  header.setUint16(22, 1, true);
  header.setUint32(24, VOICE_RATE, true);
  header.setUint32(28, VOICE_RATE * 2, true);
  header.setUint16(32, 2, true);
  header.setUint16(34, 16, true);
  header.setUint32(36, 0x64617461); // data
  header.setUint32(40, size, true);
  return new Uint8Array(header.buffer);
}

export function voiceDuration(bytes: Uint8Array, maxSeconds = MAX_SECONDS) {
  const samples = (bytes.byteLength - WAV_HEADER) / 2;
  if (!Number.isInteger(samples) || samples < VOICE_RATE / 4 ||
    samples > VOICE_RATE * Math.min(MAX_SECONDS, maxSeconds)) return null;
  if (!headerFor(samples).every((n, i) => bytes[i] === n)) return null;
  return Math.ceil(samples * 1000 / VOICE_RATE);
}

// 目标句原文发布后不改。按话题和原文定位，调整顺序不串音。
export const phraseSlot = (topicId: string, zh: string) => "phrase/" + topicId + "/" + encodeURIComponent(zh);
export const mistakeSlot = (id: string) => "mistake/" + id;

// 只用于检测录制期间另一端是否修订了改法。私人的错句文字不出现在地址、存储键或请求头。
export async function correctionRevision(text: string) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(hash), (n) => n.toString(16).padStart(2, "0")).join("");
}
