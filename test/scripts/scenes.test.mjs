import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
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
