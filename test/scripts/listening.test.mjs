import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../../content/listening.ts";
import { CLIPS } from "../../content/listeningClips.ts";

test("每段原声有两种可选格式和逐句对齐的字幕，听一段只下载一个小文件", () => {
  const files = [];
  for (const item of lessons) {
    for (const { id, transcript } of [item, item.compare].filter(Boolean)) {
      for (const ext of id === "hello" ? ["ogg", "mp3"] : ["mp4", "webm"]) {
        const name = id + "." + ext;
        const bytes = readFileSync("public/listening/" + name);
        assert.ok(bytes.length > 8000 && bytes.length < 550000, name);
        if (ext === "mp4") assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
        if (ext === "webm") assert.equal(bytes.readUInt32BE(), 0x1a45dfa3);
        if (ext === "ogg") assert.equal(bytes.toString("ascii", 0, 4), "OggS");
        if (ext === "mp3") assert.equal(bytes.toString("ascii", 0, 3), "ID3");
        files.push(name);
      }
      files.push(id + ".vtt");
      const [header, ...cues] = readFileSync("public/listening/" + id + ".vtt", "utf8").trim().split("\n\n");
      assert.equal(header, "WEBVTT");
      let last = 0;
      let text = "";
      for (const cue of cues) {
        const parts = cue.match(/^00:00:(\d{2}\.\d{3}) --> 00:00:(\d{2}\.\d{3})\n(.+)$/);
        assert.ok(parts, id);
        assert.equal(Number(parts[1]), last);
        assert.ok(Number(parts[2]) > last);
        last = Number(parts[2]);
        text += parts[3];
      }
      assert.equal(text, transcript.zh);
      assert.equal(last.toFixed(3), (CLIPS[id].end - CLIPS[id].start).toFixed(3));
    }
  }
  assert.deepEqual(files.sort(), readdirSync("public/listening").sort());
});
