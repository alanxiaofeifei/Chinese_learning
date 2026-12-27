import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { matchVoice, passages } from "../../content/shadow.ts";
import { MAX_CHARACTERS, MAX_LINES, questionSlot, separate, soundKey, textProblem, textSlot } from "../../shared/shadow.ts";
import { phraseSlot, VOICE_RATE, voiceDuration, WAV_HEADER } from "../../shared/voice.ts";
import { wavClip } from "../../src/shadow/audioFile.ts";
import { importedDeck, lessonDeck, nativeDeck } from "../../src/shadow/deck.ts";
import { advance } from "../../src/shadow/playback.ts";

describe("影子跟读", () => {
  it("中英文句尾、引号、换行和小数，支持自己划分意群", () => {
    const text = "\uFEFF他说：“下班了？！”\r\n 一碗 9.9 元。还要吗？不要了……\rOK. 好啊! \n\n";
    expect(separate(text, true)).toEqual(["他说：“下班了？！”", "一碗 9.9 元。", "还要吗？", "不要了……", "OK.", "好啊!"]);
    expect(separate(text, false)).toEqual(["他说：“下班了？！”", "一碗 9.9 元。还要吗？不要了……", "OK. 好啊!"]);
    expect(textProblem([])).toBe("empty");
    expect(textProblem(["一", " "])).toBe("empty");
    expect(textProblem(["一", "！？"])).toBe("punctuation");
    expect(textProblem(["一".repeat(MAX_CHARACTERS)])).toBeNull();
    expect(textProblem(["一".repeat(MAX_CHARACTERS), "二"])).toBe("long");
    expect(textProblem(Array<string>(MAX_LINES).fill("好。"))).toBeNull();
    expect(textProblem(Array<string>(MAX_LINES + 1).fill("好。"))).toBe("long");
    expect(textProblem(["一\n二"])).toBe("empty");
  });

  it("真人分句都能查到署名、原片、时间、译文和唯一音频", () => {
    expect(passages.map((p) => p.id)).toEqual(expect.arrayContaining(["hotpot", "tofu", "shop", "team", "shot", "cinema", "cuisine", "roujiamo"]));
    const paths = new Set<string>();
    for (const p of passages) {
      expect(p.source.license).toMatch(/^CC BY [34]\.0$/);
      expect(p.source.commons).toBeGreaterThan(0);
      expect(p.source.author).toBeTruthy();
      expect(p.source.title).toBeTruthy();
      const deck = nativeDeck(p);
      let previous = 0;
      for (const [i, l] of p.lines.entries()) {
        expect(l.start).toBeGreaterThanOrEqual(previous);
        expect(l.end - l.start).toBeGreaterThan(0.25);
        previous = l.end;
        expect(l.src).toBe("/shadow/" + p.id + "-" + (i + 1) + ".mp3");
        expect(paths.has(l.src)).toBe(false);
        paths.add(l.src);
        expect(deck.lines[i]?.source).toBe(p);
        expect(soundKey(l.zh)).toBeTruthy();
        expect(l.en.trim()).toBeTruthy();
        expect(l.vi.trim()).toBeTruthy();
        expect(matchVoice(" " + l.zh)).toEqual({ passage: p, line: l });
      }
    }
    expect(paths.size).toBeGreaterThanOrEqual(50);
  });

  it("自带原声可匹配同句，问句、改写或缺音都不借别句。私人示范优先", () => {
    const line = passages[0]!.lines[0]!;
    const book = { id: "b", owner: "learner" as const, count: 3, title: "试读", lines: [line.zh, line.zh.slice(0, -1) + "？", "今天我来买单。"] };
    const a = importedDeck({ ...book, recordings: [] });
    expect(a.lines.map((l) => l.src)).toEqual([line.src, "", ""]);
    const record = { id: "one", slot: textSlot("b", 0), recordedOn: "2026-12-01", durationMs: 690, owner: "coach" as const };
    const b = importedDeck({ ...book, recordings: [record] });
    expect(b.lines[0]?.src).toBe("/api/recordings/one");
    expect(b.lines[0]?.source).toBeUndefined();
    expect(b.lines[0]?.translation?.vi).toBe(line.vi);
    expect(b.lines[2]?.translation).toBeUndefined();
  });

  it("每一课的问句和目标句使用各自已有的配音，顺序与预习一致", () => {
    for (const t of TOPICS) {
      const slots = [...t.openers.map((l) => questionSlot(t.id, l.zh)), ...t.phrases.map((l) => phraseSlot(t.id, l.zh))];
      const deck = lessonDeck(t, slots.map((slot, i) => ({
        id: String(i), slot, recordedOn: "2026-12-01", durationMs: 880, owner: "coach" as const,
      })).reverse());
      expect(deck.lines.map((l) => l.slot)).toEqual(slots);
      expect(deck.lines.map((l) => l.src)).toEqual(slots.map((_, i) => "/api/recordings/" + i));
      expect(deck.lines.map((l) => l.zh)).toEqual([...t.openers, ...t.phrases].map((l) => l.zh));
    }
  });

  it("三遍按句重复，全文循环从末句回到第一条有声句", () => {
    const clips = ["", "a", "", "b", ""];
    const start = { index: 1, round: 1, full: true };
    expect(advance(start, clips, 1)).toEqual({ ...start, index: 3 });
    expect(advance({ ...start, full: false }, clips, 1)).toBeNull();
    expect(advance({ ...start, full: false, round: 3 }, clips, 3)).toBeNull();
    expect(advance({ ...start, full: false, round: 83 }, clips, "loop")).toEqual({ ...start, full: false, round: 84 });
    expect(advance({ ...start, index: 3 }, clips, "loop")).toEqual(start);
    expect(advance(start, [""], "loop")).toBeNull();
    const steps = [];
    for (let next: typeof start | null = start; next; next = advance(next, clips, 3)) {
      steps.push([next.index, next.round]);
      if (steps.length > 6) throw new Error("未停止");
    }
    expect(steps).toEqual([[1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3]]);
  });

  it("录音剪成单声道 WAV，断点相邻、时长正确，截幅时不反相", async () => {
    const pcm = new Float32Array(VOICE_RATE * 2).fill(1.1);
    pcm.fill(-1.3, Math.round(VOICE_RATE * 0.7));
    const before = await wavClip(pcm, 0, 0.7).arrayBuffer();
    const after = await wavClip(pcm, 0.7).arrayBuffer();
    expect(voiceDuration(new Uint8Array(before))).toBe(700);
    expect(voiceDuration(new Uint8Array(after))).toBe(1300);
    expect(new DataView(before).getInt16(before.byteLength - 2, true)).toBe(32767);
    expect(new DataView(after).getInt16(WAV_HEADER, true)).toBe(-32767);
    expect(() => wavClip(pcm, 0.01, 0.24)).toThrow();
  });
});
