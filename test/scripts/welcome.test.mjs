import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { clock, lengthOf, matchTime, transcript } from "../../src/intro/timeline.ts";

const languages = ["zh", "en", "vi"];

test("介绍片三种配音各有 MP4 和 WebM，每个文件不超过 2 MB，含画面和声音", () => {
  for (const language of languages) {
    const base = "public/guides/welcome-" + language;
    const mp4 = readFileSync(base + ".mp4");
    const webm = readFileSync(base + ".webm");
    assert.ok(mp4.length <= 2_000_000 && webm.length <= 2_000_000, language);
    assert.equal(mp4.subarray(4, 8).toString(), "ftyp");
    const header = mp4.subarray(0, mp4.indexOf("mdat"));
    for (const tag of ["moov", "avc1", "mp4a", "vide", "soun"]) assert.ok(header.includes(tag), tag);
    const movie = header.indexOf("mvhd");
    assert.ok(movie >= 0);
    assert.equal(header[movie + 4], 0);
    const seconds = header.readUInt32BE(movie + 20) / header.readUInt32BE(movie + 16);
    assert.ok(Math.abs(seconds - lengthOf(language)) < 0.02, language);
    assert.equal(webm.readUInt32BE(0), 0x1a45dfa3);
    assert.ok(webm.includes("V_VP9") && webm.includes("A_OPUS"), language);
  }
});

test("辅助字幕与画面上的三语对白对应，能区分学员和教练", () => {
  const read = (stamp) => Number(stamp.split(":").pop());
  for (const lang of languages) {
    const file = readFileSync("public/guides/welcome-" + lang + ".vtt", "utf8");
    const [header, ...cues] = file.trim().split("\n\n");
    assert.equal(header, "WEBVTT");
    assert.equal(cues.length, 21);
    let last = 0.55;
    const spoken = [];
    const voices = new Set();
    for (const cue of cues) {
      const [times, text] = cue.split("\n");
      const [start, end] = times.split(" --> ").map(read);
      assert.equal(start, last);
      assert.ok(start < end && end < lengthOf(lang));
      last = end;
      const voice = text.match(/^<v ([^>]+)>(.+)<\/v>$/u);
      assert.ok(voice);
      voices.add(voice[1]);
      spoken.push(voice[2]);
    }
    assert.equal(voices.size, 2);
    const join = lang === "zh" ? "" : " ";
    assert.equal(spoken.join(join), transcript(lang).map((part) => part.text).join(join));
  }
});

test("对白能逐句重听，换语言时同一句对应，连续往返不丢位置", () => {
  for (const source of languages) {
    const lines = transcript(source);
    assert.equal(lines.length, 9);
    assert.match(lines[3].text, /真假难辨/);
    assert.match(lines[6].text, /AI/);
    assert.ok(lines.every(({ at, text }, i) => at > (lines[i - 1]?.at ?? 0) && text.trim()));
    for (const destination of languages) {
      assert.equal(matchTime(-1, source, destination), 0);
      assert.equal(matchTime(NaN, source, destination), 0);
      assert.equal(matchTime(999, source, destination), lengthOf(destination));
      for (const [index, line] of lines.entries()) {
        const corresponding = transcript(destination)[index];
        assert.equal(matchTime(line.at, source, destination), corresponding.at);
      }
      let prior = -1;
      for (let at = 0; at < lengthOf(source); at += 0.05) {
        const next = matchTime(at, source, destination);
        assert.ok(next > prior && next <= lengthOf(destination));
        assert.ok(Math.abs(matchTime(next, destination, source) - at) < 0.0001);
        prior = next;
      }
    }
  }
  assert.equal(clock(0), "0:00");
  assert.equal(clock(23.77), "0:23");
});
