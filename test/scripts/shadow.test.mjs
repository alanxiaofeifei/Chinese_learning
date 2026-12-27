import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { passages } from "../../content/shadow.ts";

test("原声跟读按句加载，MP3 署名和许可匹配，时长与分句一致", () => {
  const names = [];
  for (const { lines, source } of passages) {
    for (const { src, start, end } of lines) {
      const data = readFileSync("public" + src);
      assert.equal(data.toString("ascii", 0, 3), "ID3");
      const tag = data.subarray(0, 1024);
      assert.ok(tag.includes(source.author), src);
      assert.ok(tag.includes(source.license + " · https://commons.wikimedia.org/?curid=" + source.commons), src);
      // 96 kbit/s 单声道。去掉 ID3 后保留帧填充的少量余量。
      const offset = 10 + data.subarray(6, 10).reduce((n, d) => n * 128 + d, 0);
      assert.equal(data[offset], 0xff);
      assert.ok(Math.abs((data.length - offset) / 12000 - (end - start)) < 0.1, src);
      names.push(src.split("/").at(-1));
    }
  }
  assert.deepEqual(readdirSync("public/shadow").sort(), names.sort());
});
