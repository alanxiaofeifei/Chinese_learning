import { expect, test } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import { demoState } from "../demo-state.mjs";

test("保留原六层地图与两场闯关的预习，课后亮起六楼第五扇窗", async ({ page }) => {
  const sample = demoState();
  const topics = TOPICS.filter((t) => t.floor === 5 || t.floor === 6);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/api/state", (r) => r.fulfill({ json: sample }));
  await page.goto("/topics");
  const original = page.locator(".floor:nth-last-child(-n+6)");
  await expect(original).toHaveCount(6);
  await expect(original.locator(".window")).toHaveCount(30);
  await expect(original.first()).toContainText("聊得深");
  await expect(original.nth(1)).toContainText("会来事儿");
  await expect(page.locator(".window.boss.lit")).toHaveCount(6);
  const boss = topics.at(-1)!;
  await original.first().locator(".window.boss").click();
  await expect(page.locator(".proof-status")).toHaveCount(0);
  await expect(page.locator(".topic")).toContainText(boss.title.vi);
  await expect(page.locator(".topic")).toContainText(boss.scene.en);
  await expect(page.locator(".topic")).toContainText("出貨時間");
  await expect(page.locator(".topic ul.lines li")).toHaveCount(6);
  await expect(page.locator(".topic ruby").first()).toBeVisible();
  await expect(page.locator(".topic .lead .zh-ruby")).toHaveCount(2);
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(page.locator(".topic ruby")).toHaveCount(0);
  await expect(page.locator(".topic .lead")).toHaveText([boss.scene.zh, boss.homework.zh]);
  await expect(page.locator(".topic .primary")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  const session = sample.sessions.find((s) => s.topicId === boss.id)!;
  await page.goto("/session/" + session.id);
  await expect(page.locator(".night-view")).toContainText(boss.title.zh);
  await expect(page.locator(".night-view .lit-window")).toHaveCount(30);
  const [street, target] = await Promise.all([".street", ".target-window"].map((c) => page.locator(c).boundingBox()));
  expect((target!.x - street!.x) / street!.width).toBeCloseTo((79 + 4 * 41) / 350, 2);
  expect((target!.y - street!.y) / street!.height).toBeCloseTo((209 - (6 * 29 - 9) * 6 / 12) / 238, 2);
});

test("从最近更新选十楼，真新闻有日期出处，未解锁也能看图预习", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") warnings.push(m.text()); });
  const sample = { ...demoState(), role: "coach" };
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/api/state", (r) => r.fulfill({ json: sample }));
  await page.goto("/updates");
  await page.getByRole("link", { name: "去十楼挑一条新闻" }).click();
  await expect(page.locator("#floor-10")).toBeFocused();
  const previous = page.locator(".floor:nth-last-child(-n+10)");
  await expect(previous).toHaveCount(10);
  await expect(previous.locator(".window")).toHaveCount(50);
  await expect(previous.locator(".window.boss.locked")).toHaveCount(4);
  const throughEleven = page.locator(".floor:nth-last-child(-n+11)");
  await expect(throughEleven).toHaveCount(11);
  await expect(throughEleven.locator(".window")).toHaveCount(55);
  await expect(throughEleven.locator(".window.boss.locked")).toHaveCount(5);
  await expect(page.locator(".floor")).toHaveCount(12);
  await expect(page.locator(".window")).toHaveCount(60);
  await expect(page.locator(".window.boss.locked")).toHaveCount(6);
  await page.locator("#floor-10 .window.boss").press("Enter");
  await expect(page.locator(".topic-copy")).toContainText("聊完本层 3 个话题解锁");
  const context = page.locator(".topic-background");
  await expect(context.locator("a")).toBeHidden();
  await context.locator("summary").press("Enter");
  await expect(context.locator("a")).toHaveAttribute("href", /^https:\/\/english\.news\.cn\//);
  await expect(context.locator("a")).toHaveAttribute("rel", "noopener noreferrer");
  await expect(context).toContainText("2 December 2026");
  await expect(context).toContainText("Viêng Chăn");
  await expect(context.locator("ruby").first()).toBeVisible();
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(context).toContainText("九十九万人次");
  await expect(context).toContainText("换一条今天看到的消息");
  await context.locator(".flag-line").click();
  await expect(page.locator(".flag-dialog")).toContainText("跨境旅客");
  expect(warnings.filter((text) => /nest|descendant/i.test(text))).toEqual([]);
  await page.keyboard.press("Escape");
  await page.locator("#picture-talk").press("Enter");
  await page.locator(".spot").last().press("Enter");
  await expect(page.locator(".picture-question")).toContainText("人次");
  await page.locator(".picture-actions button").first().press("Enter");
  await expect(page.locator(".picture-example")).toContainText("đính chính");
  await page.keyboard.press("Escape");
  await expect(page.locator("#picture-talk")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("学员在上课页展开文化背景、切换译文，仍能回到同一题", async ({ page }) => {
  const sample = demoState();
  const active = { ...sample.sessions[0]!, id: "sample", topicId: "pin-trade", finishedAt: null, phrasesUsed: [] };
  const writes: string[] = [];
  await page.route("**/api/**", (r) => {
    if (r.request().method() !== "GET") writes.push(r.request().url());
    return r.fulfill({ json: { ...sample, sessions: [active] } });
  });
  await page.goto("/session/sample");
  await page.locator(".steps button").nth(1).click();
  await page.locator(".opener-controls .primary").click();
  const context = page.locator(".opener .topic-background");
  await context.locator("summary").press("Enter");
  await expect(context).toContainText("huy hiệu");
  await page.getByRole("button", { name: "显示越南语 VI" }).click();
  await expect(context.locator("[lang=vi]")).toHaveCount(0);
  await expect(context).toContainText("merchandise");
  await context.locator("summary").press("Enter");
  await expect(page.locator(".opener-controls")).toContainText("问题 2 / 4");
  await expect(page.locator(".phrase-checks input")).toHaveCount(6);
  await expect(page.locator(".phrase-checks input").first()).toBeDisabled();
  expect(writes).toEqual([]);
});

test("六十扇窗都在夜景里，最后一课点亮顶楼右边一扇，和相邻窗等高对齐", async ({ page }) => {
  const sample = demoState();
  const sessions = TOPICS.filter((t) => t.floor <= 10).map(({ id }) => ({ ...sample.sessions[0]!, topicId: id, id: "done-" + id }));
  await page.route("**/api/state", (r) => r.fulfill({ json: { ...sample, sessions } }));
  await page.goto("/session/done-news-brief");
  const lit = page.locator(".night-view .lit-window");
  await expect(lit).toHaveCount(50);
  const tenth = await page.locator(".target-window").boundingBox();
  const prior = await page.locator(".street").boundingBox();
  expect((tenth!.y - prior!.y) / prior!.height).toBeCloseTo((209 - (10 * 29 - 9) * 6 / 12) / 238, 2);
  for (const { id } of TOPICS.filter((t) => t.floor === 11)) {
    sessions.push({ ...sample.sessions[0]!, topicId: id, id: "done-" + id });
  }
  await page.goto("/session/done-boss-confirm-shipment");
  await expect(lit).toHaveCount(55);
  const eleventh = await page.locator(".target-window").boundingBox();
  const older = await page.locator(".street").boundingBox();
  expect((eleventh!.y - older!.y) / older!.height).toBeCloseTo((209 - (11 * 29 - 9) * 6 / 12) / 238, 2);
  for (const { id } of TOPICS.filter((t) => t.floor === 12)) {
    sessions.push({ ...sample.sessions[0]!, topicId: id, id: "done-" + id });
  }
  await page.goto("/session/done-boss-xian-snacks");
  await expect(lit).toHaveCount(60);
  const windows = await lit.evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().toJSON()));
  const street = (await page.locator(".street").boundingBox())!;
  for (const w of windows) {
    expect(w.y).toBeGreaterThan(street.y);
    expect(w.bottom).toBeLessThan(street.y + street.height);
  }
  const last = windows.at(-1);
  const neighbor = windows.at(-2);
  expect(Math.abs(last.y - neighbor.y)).toBeLessThan(1);
  expect(Math.abs(last.height - neighbor.height)).toBeLessThan(1);
  expect(last.x).toBeGreaterThan(neighbor.right);
  expect((last.y - street.y) / street.height).toBeCloseTo((35 + 9 * 6 / 12) / 238, 2);
});

test("已完成 AI 校对的话题收到新待改反馈时重新显示提醒和待改链接", async ({ page }) => {
  const topic = TOPICS[0]!;
  const sample = {
    ...demoState(),
    role: "coach",
    issues: [{
      id: "demo-issue-1",
      topicId: topic.id,
      lineKey: "phrase:0",
      part: "vi",
      markedBy: "learner",
      markedAt: "2026-12-27T10:00:00Z",
    }],
  };
  await page.route("**/api/state", (r) => r.fulfill({ json: sample }));
  await page.goto("/topics/" + topic.id);
  await expect(page.locator(".proof-status")).toContainText("还没校对");
  await expect(page.locator(".proof-status a[href='/corrections']")).toContainText("待改 1 处");
});
