import { test } from "node:test";
import assert from "node:assert/strict";
import { demo } from "../../scripts/demo.mjs";
import { localOnly } from "../../scripts/local-db.mjs";
import { weekStart } from "../../shared/date.ts";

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
