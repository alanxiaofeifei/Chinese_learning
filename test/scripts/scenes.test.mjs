import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { dishes } from "../../content/cuisines.ts";
import { SCENES } from "../../content/scenes.ts";
import { TOPICS } from "../../content/index.ts";

test("每个话题有独立的手机图、大图和缩略图，检查三档大小", () => {
  const ids = [...TOPICS.map((topic) => topic.id), "conversation", "notebook"];
  for (const [size, budget] of [["", 120000], ["mobile/", 55000], ["small/", 26000]]) {
    const files = new Set();
    for (const id of ids) {
      const path = "public/scenes/" + size + id + ".webp";
      const data = readFileSync(path);
      assert.equal(data.subarray(8, 12).toString(), "WEBP", path);
      assert.ok(data.length <= budget, path);
      files.add(data.toString("base64"));
    }
    assert.equal(files.size, ids.length);
  }
});

test("六十幅图各有图说和三道不同的题，提问和示例都有中英越三种语言", () => {
  assert.deepEqual(Object.keys(SCENES).sort(), TOPICS.map((topic) => topic.id).sort());
  const questions = new Set();
  for (const [id, { caption, spots }] of Object.entries(SCENES)) {
    assert.equal(spots.length, 3, id);
    for (const line of [caption, ...spots.flatMap((s) => [s.question, s.example])]) {
      assert.match(line.zh, /\p{Script=Han}/u, id);
      assert.match(line.en, /[a-z]/i, id);
      assert.match(line.vi, /[àáâãèéêìíòóôõùúýăđĩũơưạ-ỹ]/iu, id);
      assert.equal(new Set([line.zh, line.en, line.vi]).size, 3, id);
    }
    for (const spot of spots) {
      assert.notEqual(spot.question.zh, spot.example.zh, id);
      assert.ok(!questions.has(spot.question.zh), id);
      questions.add(spot.question.zh);
    }
  }
});

test("在窄屏完整图上，每个数字拥有独立的 44 像素点按范围", () => {
  const width = 268;
  const height = width * 2 / 3;
  for (const [id, { spots }] of Object.entries(SCENES)) {
    for (const [i, { x, y }] of spots.entries()) {
      assert.ok(Math.min(x, 100 - x) * width / 100 >= 22, id);
      assert.ok(Math.min(y, 100 - y) * height / 100 >= 22, id);
      for (const other of spots.slice(i + 1)) {
        const dx = Math.abs(x - other.x) * width / 100;
        const dy = Math.abs(y - other.y) * height / 100;
        assert.ok(Math.max(dx, dy) >= 44, id);
      }
    }
  }
});

test("八张菜品图各有一份轻量缩略图和清晰大图", () => {
  const images = new Set();
  for (const { id } of dishes) {
    for (const [suffix, width, height, limit] of [["-small", 240, 160, 12000], ["", 480, 320, 45000]]) {
      const path = "public/dishes/" + id + suffix + ".webp";
      const data = readFileSync(path);
      assert.ok(data.length <= limit, path);
      assert.equal(data.subarray(8, 16).toString(), "WEBPVP8 ", path);
      assert.equal(data.readUInt16LE(26) & 0x3fff, width, path);
      assert.equal(data.readUInt16LE(28) & 0x3fff, height, path);
      images.add(data.toString("base64"));
    }
  }
  assert.equal(images.size, 16);
});
