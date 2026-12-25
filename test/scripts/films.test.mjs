import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { CLIPS, clipForTopic, clipIds } from "../../content/clips.ts";
import { FILMS } from "../../content/films.ts";
import { TOPICS } from "../../content/index.ts";

test("每段短片配有三语图说、猜想、角色和两句示例，图说不依赖播放器", () => {
  assert.deepEqual(Object.keys(FILMS).sort(), [...clipIds].sort());
  for (const [id, lines] of Object.entries(FILMS)) {
    const { seconds, pauseAt } = CLIPS[id];
    assert.ok(seconds > 4 && seconds <= 20, id);
    assert.ok(pauseAt >= 2 && pauseAt <= seconds - 2, id);
    for (const line of Object.values(lines)) {
      assert.match(line.zh, /\p{Script=Han}/u, id);
      assert.match(line.en, /[a-z]/i, id);
      assert.match(line.vi, /[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/iu, id);
    }
    assert.notEqual(lines.before.zh, lines.after.zh);
    assert.notEqual(lines.a.zh, lines.b.zh);
  }
});

test("短片入口只出现在指定的话题，每个入口都能找到自己的片段", () => {
  const topics = new Set(TOPICS.map(({ id }) => id));
  const assigned = new Set();
  assert.equal(clipIds.length, 9);
  for (const id of clipIds) {
    assert.ok(CLIPS[id].topics.length > 0);
    for (const topic of CLIPS[id].topics) {
      assert.ok(topics.has(topic), topic);
      assert.equal(assigned.has(topic), false, topic);
      assigned.add(topic);
      assert.equal(clipForTopic(topic), id);
    }
  }
  assert.equal(assigned.size, 20);
  for (const topic of topics) if (!assigned.has(topic)) assert.equal(clipForTopic(topic), undefined);
});

test("本站托管封面与两种无声视频格式，每个视频不超过 2 MB，MP4 可边下边播", () => {
  for (const id of clipIds) {
    const base = "public/cinema/" + id;
    const still = readFileSync(base + ".webp");
    assert.equal(still.subarray(8, 12).toString(), "WEBP");
    assert.ok(still.length < 30_000);
    const mp4 = readFileSync(base + ".mp4");
    const webm = readFileSync(base + ".webm");
    assert.ok(mp4.length <= 2_000_000 && webm.length <= 2_000_000, id);
    assert.equal(mp4.subarray(4, 8).toString(), "ftyp");
    const metadata = mp4.subarray(0, mp4.indexOf("mdat"));
    assert.ok(metadata.includes("moov") && metadata.includes("avc1") && metadata.includes("vide"), id);
    assert.ok(!metadata.includes("soun"), id);
    assert.equal(webm.readUInt32BE(0), 0x1a45dfa3);
    assert.ok(webm.includes("V_VP9") && !webm.includes("A_OPUS") && !webm.includes("A_VORBIS"), id);
  }
});
