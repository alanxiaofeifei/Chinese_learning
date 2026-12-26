import { expectMotion, observeMotion } from "./motion.ts";
import { expect, test, type Page } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";

const topic = TOPICS[0]!;
const session = (n: number, done: boolean) => {
  const day = "2026-09-" + String(n).padStart(2, "0");
  return {
    id: String(n), topicId: topic.id, heldOn: day,
    startedAt: day + "T11:00:00Z", finishedAt: done ? day + "T12:00:00Z" : null,
    phrasesUsed: [], reviewsCleared: true, feedback: "",
  };
};

// 固定前后两场的时间，模拟网络错误时也不碰开发库。
async function setup(page: Page, sessions = [session(1, false)]) {
  await page.route("**/api/state", (route) => route.fulfill({
    json: { role: "coach", sessions, mistakes: [], reviewCount: 0, reviews: [], relapses: [], removed: [], today: "2026-09-10" },
  }));
  await page.goto("/session/1");
}

test("P1 老朋友只属于第十场，不能出现在第一场", async ({ page }) => {
  await setup(page, Array.from({ length: 10 }, (_, i) => session(10 - i, true)));
  await expect(page.locator(".recap")).toBeVisible();
  await expect(page.locator(".recap")).not.toContainText("老朋友");
  await expect(page.locator(".new-badges")).toContainText("第一盏灯");
  await page.goto("/session/10");
  await expect(page.locator(".new-badges")).toContainText("老朋友");
});

test("P2 没交的反馈切换步骤和刷新都还在", async ({ page }) => {
  await setup(page);
  const finish = page.locator(".steps button").last();
  await finish.click();
  await page.locator("#feedback").fill("今天的例子很具体");
  await page.locator(".steps button").first().click();
  await finish.click();
  await expect(page.locator("#feedback")).toHaveValue("今天的例子很具体");
  await page.reload();
  await expect(page.locator("#feedback")).toHaveValue("今天的例子很具体");
});

test("P3 刷新后接着聊第二个问题，换场不会带过去", async ({ page }) => {
  await setup(page);
  await page.locator(".steps button").nth(1).click();
  await page.getByText("下一个问题", { exact: true }).click();
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  await page.reload();
  await expect(page.locator(".opener")).toBeVisible();
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  await page.route("**/api/state", (route) => route.fulfill({
    json: { role: "coach", sessions: [session(2, false)], mistakes: [], reviewCount: 0, reviews: [], relapses: [], removed: [], today: "2026-09-10" },
  }));
  await page.goto("/session/2");
  await expect(page.locator(".steps button").first()).toHaveAttribute("aria-current", "step");
  await page.locator(".steps button").nth(1).click();
  await expect(page.locator(".opener")).toContainText("问题 1 /");
});

test("P4 保存断网后取消勾选，并告知原因", async ({ page }) => {
  await setup(page);
  await page.route("**/api/sessions/1", (route) => route.abort());
  await page.locator(".steps button").nth(1).click();
  const box = page.locator(".phrase-checks input").first();
  await box.click();
  await expect(page.getByRole("alert")).toContainText("网络断了");
  await expect(box).not.toBeChecked();
});

test("P4 连勾两句时第一句失败不会随第二句一起写回", async ({ page }) => {
  await setup(page);
  const writes: string[][] = [];
  let release: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/sessions/1", async (route) => {
    writes.push(route.request().postDataJSON().phrasesUsed);
    if (writes.length === 1) {
      await pending;
      return route.fulfill({ status: 503, json: { error: "暂时不能保存" } });
    }
    await route.fulfill({ json: { ok: true } });
  });
  await page.locator(".steps button").nth(1).click();
  const boxes = page.locator(".phrase-checks input");
  await boxes.first().click();
  await boxes.nth(1).click();
  await expect(boxes.nth(1)).toBeChecked();
  release!();
  await expect.poll(() => writes).toEqual([[topic.phrases[0]!.zh], [topic.phrases[1]!.zh]]);
  await expect(boxes.first()).not.toBeChecked();
  await expect(boxes.nth(1)).toBeChecked();
});

for (const abandon of [false, true]) {
  test(`P2、P3 ${abandon ? "放弃" : "收工"}后删除草稿`, async ({ page }) => {
    await setup(page);
    await page.locator(".steps button").last().click();
    await page.locator("#feedback").fill("演示草稿");
    const saved = () => page.evaluate(() => JSON.stringify(localStorage).includes("演示草稿"));
    await expect.poll(saved).toBe(true);
    await page.route("**/api/sessions/**", (r) => r.fulfill({ json: { ok: true } }));
    await page.route("**/api/state", (r) => r.fulfill({
      json: { role: "coach", sessions: abandon ? [] : [session(1, true)], mistakes: [], reviewCount: 0, reviews: [], relapses: [], removed: [], today: "2026-09-10" },
    }));
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByText(abandon ? "放弃这一场" : "收工，看星星", { exact: true }).click();
    await expect.poll(saved).toBe(false);
  });
}

test("前后换题有方向、按键不移位，连续切换和刷新仍是正确问题", async ({ page }) => {
  await observeMotion(page);
  await setup(page);
  await page.locator(".steps button").nth(1).click();
  const previous = page.getByRole("button", { name: "上一个" });
  const next = page.getByRole("button", { name: "下一个问题" });
  const question = page.locator(".question-stack [aria-hidden=false]");
  await expect(question.locator("ruby").first()).toBeVisible();
  const top = (await next.boundingBox())!.y;
  await expect(previous).toBeDisabled();
  for (let i = 1; i < topic.openers.length; i++) {
    await next.click();
    await expect(question.locator("[lang=en]")).toHaveText(topic.openers[i]!.en);
    expect((await next.boundingBox())!.y).toBeCloseTo(top, 0);
  }
  await expectMotion(page, "question-right");
  await expect(next).toBeDisabled();
  await previous.click();
  await expectMotion(page, "question-left");
  await page.reload();
  await expect(question.locator("[lang=vi]")).toHaveText(topic.openers.at(-2)!.vi);
});

test("第三句拿星，第四句不会重复提示，降回两句时收起", async ({ page }) => {
  await observeMotion(page);
  await setup(page);
  await page.route("**/api/sessions/1", (r) => r.fulfill({ json: { ok: true } }));
  await page.locator(".steps button").nth(1).click();
  const boxes = page.locator(".phrase-checks input");
  const star = page.locator(".star-earned");
  const number = page.locator(".phrase-count span");
  await expect(boxes.first()).toBeVisible();
  await expect(page.locator(".phrase-checks ruby").first()).toBeVisible();
  // 先把前三句一起放进视口，避免 Playwright 为点击屏幕外的按钮自动滚动。
  await page.locator(".target-phrases").evaluate((element) => element.scrollIntoView({ block: "start" }));
  const top = (await boxes.first().boundingBox())!.y;
  const scroll = await page.evaluate(() => window.scrollY);
  for (let i = 0; i < 2; i++) await boxes.nth(i).check();
  await expect(star).toBeHidden();
  await boxes.nth(2).check();
  await expect(star).toBeVisible();
  await expect(number).toHaveText("3");
  await expectMotion(page, "phrase-mark");
  await expectMotion(page, "earned");
  expect((await boxes.first().boundingBox())!.y).toBeCloseTo(top, 0);
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  await boxes.nth(3).check();
  await expect(number).toHaveText("4");
  await expect(star).toBeVisible();
  await boxes.nth(3).uncheck();
  await boxes.nth(2).uncheck();
  await expect(number).toHaveText("2");
  await expect(star).toBeHidden();
  const effects = await page.locator("html").getAttribute("data-animations") ?? "";
  expect(effects.match(/"earned"/g)?.length ?? 0).toBe(test.info().project.use.reducedMotion === "reduce" ? 0 : 1);
});

test("错句保存成功才显示，断网时保留输入，复发与新句都能进今晚记录", async ({ page }) => {
  await observeMotion(page);
  await setup(page);
  const notes = page.locator(".notes");
  const first = notes.getByLabel("原话 Original Câu gốc", { exact: true });
  const second = notes.getByLabel("地道说法 Correction Cách nói tự nhiên", { exact: true });
  const submit = notes.locator("button[type=submit]");
  const example = { id: "demo", sessionId: "1", kind: "order", said: "我上班坐车。", better: "我坐车上班。", note: "", dueOn: "2026-09-11", box: 0 };
  await first.fill(example.said);
  await second.fill(example.better);
  await page.route("**/api/mistakes", (r) => r.abort());
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("网络断了");
  await expect(first).toHaveValue(example.said);
  await expect(second).toHaveValue(example.better);
  await expect(notes.locator(".note-receipt")).toHaveCount(0);

  await page.route("**/api/mistakes", (r) => r.fulfill({ json: { id: example.id } }));
  await page.route("**/api/state", (r) => r.fulfill({
    json: { role: "coach", sessions: [session(1, false)], today: "2026-09-10", reviewCount: 0,
      mistakes: [example, { ...example, id: "old", sessionId: "0", said: "我睡觉十点。", better: "我十点睡觉。" }],
      reviews: [], relapses: [{ mistakeId: "old", sessionId: "1" }], removed: [] },
  }));
  await submit.click();
  await expect(notes.getByRole("status")).toContainText(example.better);
  await expect(notes.locator("h2")).toContainText("今晚 2 句");
  await expect(first).toBeFocused();
  await expectMotion(page, "note-in");
  await page.locator(".steps button").nth(2).click();
  await expect(page.locator(".live-main .mistakes .said")).toHaveCount(2);
});

test("翻开答案后评分，升级上移、重来下移、留级侧移，保存失败可重试", async ({ page }) => {
  await observeMotion(page);
  let index = 0;
  const examples = ["在家吃饭", "在家看书", "在公园散步"].map((text, i) => ({
    id: String(i), said: text + "的旧说法", better: text, note: "", box: 1, kind: "order", dueOn: "2026-09-10",
  }));
  await page.route("**/api/state", (r) => r.fulfill({
    json: { role: "learner", sessions: [], today: "2026-09-10", reviewCount: index,
      mistakes: examples.slice(index), reviews: [], relapses: [], removed: [] },
  }));
  await page.route("**/api/mistakes/*/review", (r) => {
    index++;
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/mistakes");
  for (const [rating, motion] of [["good", "rate-up"], ["again", "rate-down"], ["hint", "rate-side"]] as const) {
    const show = page.getByRole("button", { name: "看答案" });
    await expect(show).toBeVisible();
    await expect(page.locator(".review-better")).not.toBeVisible();
    await show.click();
    await expect(page.locator(".review-better")).toBeVisible();
    await expectMotion(page, "turn-card");
    const rate = page.locator(".ratings ." + rating);
    if (rating === "good") {
      await page.route("**/api/mistakes/*/review", (r) => r.abort(), { times: 1 });
      await rate.click();
      await expect(page.getByRole("alert")).toContainText("网络断了");
      await expect(rate).toBeEnabled();
      await expect(page.locator(".outgoing")).toHaveCount(0);
    }
    await rate.click();
    await expect(page.locator(".ratings")).not.toBeVisible();
    await expectMotion(page, motion);
  }
  await expect(page.locator("main > .empty").first()).toContainText("温故星");
});
