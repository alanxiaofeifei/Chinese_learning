import { describe, expect, it } from "vitest";
import { headerFor, MAX_SECONDS, VOICE_RATE, voiceDuration, WAV_HEADER } from "../../shared/voice.ts";

function silent(samples: number) {
  const bytes = new Uint8Array(WAV_HEADER + 2 * samples);
  bytes.set(headerFor(samples));
  return bytes;
}

describe("录音格式和时长由服务端核对", () => {
  it.each([30, 120, MAX_SECONDS])("最多 %s 秒，多一个采样也拒绝", (max) => {
    expect(voiceDuration(silent(max * VOICE_RATE), max)).toBe(max * 1000);
    expect(voiceDuration(silent(max * VOICE_RATE + 1), max)).toBeNull();
  });
  it("不接受伪报时长、格式错误、截断和过短的文件", () => {
    expect(voiceDuration(silent(181 * VOICE_RATE), 600)).toBeNull();
    const bytes = silent(VOICE_RATE);
    expect(voiceDuration(bytes.slice(0, -1))).toBeNull();
    expect(voiceDuration(bytes.slice(0, -2))).toBeNull();
    expect(voiceDuration(silent(VOICE_RATE / 4 - 1))).toBeNull();
    expect(voiceDuration(silent(VOICE_RATE / 4))).toBe(250);
    for (const index of [0, 4, 8, 16, 20, 22, 24, 28, 32, 34, 36, 40]) {
      const altered = bytes.slice();
      altered[index] = altered[index]! + 1;
      expect(voiceDuration(altered)).toBeNull();
    }
  });
});
