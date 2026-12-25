import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const css = readFileSync("src/styles.css", "utf8");

// 按 WCAG 的 sRGB 相对亮度计算，对比度用未四舍五入的值比较。
function luminance(hex) {
  return [1, 3, 5].reduce((sum, i, n) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    const linear = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    return sum + [0.2126, 0.7152, 0.0722][n] * linear;
  }, 0);
}

for (const dark of [false, true]) {
  test((dark ? "深色" : "浅色") + "正文、提示文字、星星与悬停状态达到 AA", () => {
    const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+): (?:light-dark\()?(#[a-f\d]{6})(?:, (#[a-f\d]{6})\))?;/gi)]
      .map(([, name, light, night]) => [name, dark && night ? night : light]));
    function check(text, backdrop, min = 4.5) {
      const value = (name) => {
        if (name.startsWith("#")) return name;
        assert.ok(tokens[name], name);
        return tokens[name];
      };
      const a = luminance(value(text)) + 0.05;
      const b = luminance(value(backdrop)) + 0.05;
      const ratio = Math.max(a, b) / Math.min(a, b);
      assert.ok(ratio >= min, text + " / " + backdrop + " 对比度 " + ratio);
    }
    for (const bg of ["page", "surface"]) {
      for (const fg of ["ink", "soft", "action", "good", "wrong", "star"]) check(fg, bg);
      check("control-line", bg, 3);
    }
    for (const bg of ["paper", "surface"]) check("sunset", bg);
    check("dusk-soft", "#191f40");
    for (const bg of ["dusk", "window", "#475189"]) {
      for (const fg of ["dusk-ink", "dusk-soft"]) check(fg, bg);
    }
    for (const bg of ["lamp", "#ffd070"]) check("lamp-ink", bg);
    for (const bg of ["action", "good", "wrong"]) check("on-action", bg);
    assert.match(css, /::placeholder\s*\{[^}]*color: var\(--soft\);[^}]*opacity: 1;/);
  });
}
