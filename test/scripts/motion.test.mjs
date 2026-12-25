import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { test } from "node:test";

const css = ["src/styles.css", "src/scenes.css", "src/picture.css", "src/cinema.css"].map((file) => readFileSync(file, "utf8")).join("\n");
const duration = (key) => Number(css.match(new RegExp("--" + key + ": (\\d+)ms"))?.[1]);

test("点击、内容、页面过渡的时长在共享屏幕预算内", () => {
  assert.ok(duration("press") >= 120 && duration("press") <= 180);
  assert.ok(duration("swap") >= 200 && duration("swap") <= 280);
  assert.ok(duration("page-time") > 0 && duration("page-time") <= 320);
  assert.doesNotMatch(css, /(?:transition|animation)(?:-duration|-delay)?:[^;]*[\d.](?:ms|s)\b/);
});

test("动效只变更合成层的位移、缩放和透明度", () => {
  const frames = [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)];
  assert.ok(frames.length > 0);
  for (const [, name, rules] of frames) {
    for (const [, property] of rules.matchAll(/([\w-]+)\s*:/g)) {
      assert.ok(["transform", "opacity"].includes(property), name + " 动画改变了 " + property);
    }
  }
});

test("最后一颗星到位再发徽章，徽章到位再亮窗，全程不超过两秒半", () => {
  const stars = duration("start-delay") + 2 * duration("award-gap") + duration("star-time");
  const badges = duration("medal-start") + duration("star-time");
  const end = duration("window-start") + duration("pulse-time");
  assert.ok(stars <= duration("medal-start"));
  assert.ok(badges <= duration("window-start"));
  assert.ok(end <= 2500);
});
