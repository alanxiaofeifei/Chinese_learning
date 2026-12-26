import { test } from "node:test";
import assert from "node:assert/strict";
import { browserDemo, demo } from "../../scripts/demo.mjs";
import { localOnly } from "../../scripts/local-db.mjs";
import { localDate, weekStart } from "../../shared/date.ts";
import { isDue, nextReview } from "../../shared/review.ts";
import { APP_TIMEZONE } from "../../timezone.ts";

test("本地数据工具拒绝远程变量、其他数据库和所有附加目标", () => {
  for (const name of ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID", "D1_DATABASE_ID", "DATABASE_URL", "npm_config_remote"]) {
    assert.throws(() => localOnly([], { [name]: "nonlocal" }), /本地模拟库/);
  }
  for (const arg of ["--remote", "--database", "other", "../other"]) assert.throws(() => localOnly([arg], {}));
  assert.doesNotThrow(() => localOnly([], {}));
});

test("演示库跨三个月，包含空周、忙周、两种评分人和复发", () => {
  const data = demo("2027-01-16");
  assert.equal(data.sessions[0].held_on, "2026-10-18");
  assert.equal(data.sessions.at(-1).held_on, "2027-01-15");
  const weeks = Object.groupBy(data.sessions, (s) => weekStart(s.held_on));
  assert.ok(Object.values(weeks).some((w) => w.length === 1));
  assert.ok(Object.values(weeks).some((w) => w.length >= 5));
  assert.ok(!weeks["2026-11-09"]);
  assert.ok(data.relapses.length > 0);
  assert.equal(new Set(data.reviews.map((r) => r.rated_by)).size, 2);
  assert.deepEqual(data, demo("2027-01-16"));
});

test("浏览器课堂在越南午夜前建库，跨日后仍只有原来的三张卡，学员复习后教练接手两张", () => {
  // 覆盖发布时的日期，以及跨年、闰日和月末。
  for (const day of ["2026-12-26", "2026-12-31", "2028-02-28", "2028-02-29"]) {
    const before = localDate(new Date(day + "T16:59:59.999Z"), APP_TIMEZONE);
    const after = localDate(new Date(day + "T17:00:00.000Z"), APP_TIMEZONE);
    assert.notEqual(before, after);
    const regular = demo(before);
    const sample = browserDemo(before);
    const due = (date) => sample.mistakes.filter((m) => isDue(m.due_on, date));
    const first = regular.mistakes.filter((m) => isDue(m.due_on, before)).slice(0, 3);
    assert.equal(first.length, 3);
    assert.deepEqual(due(before), first);
    assert.equal(due(after).length, 3, day);
    assert.deepEqual(due(after), first);
    assert.equal(sample.mistakes.length, regular.mistakes.length);
    for (const [i, m] of regular.mistakes.entries()) {
      if (!isDue(m.due_on, after)) assert.deepEqual(sample.mistakes[i], m);
    }
    for (const left of [2, 1, 0]) {
      const card = due(after)[0];
      card.due_on = nextReview(card.box, "good", after).dueOn;
      assert.equal(due(after).length, left);
    }
  }
});
