import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

const boardText = "我吃饭在公司。 → 我在公司吃饭。\n我六点半下班。\n买了两件外套。";

async function practice(page: Page, role: "learner" | "coach" = "learner", due = false, text = boardText) {
  const snap = demoState();
  snap.role = role;
  snap.sessions = [{ ...snap.sessions[0]!, id: "demo", topicId: "how-was-today", hasBoard: true,
    feedback: "“总算”用得很自然。下次试试先说地点。" }];
  snap.mistakes = [{ ...snap.mistakes[0]!, sessionId: "demo", kind: "order", targetTopicId: undefined,
    better: "我在家吃饭。", said: "我吃饭在家。", note: "地点放在动作前。",
    box: due ? 0 : 5, dueOn: due ? snap.today : null }];
  snap.reviews = [];
  snap.relapses = [];
  snap.reviewCount = 0;
  const writes: string[] = [];
  const board = { revision: 3, text };
  await page.route("**/api/**", (route) => {
    const request = route.request();
    if (request.method() !== "GET") writes.push(request.url());
    if (request.url().endsWith("/state")) return route.fulfill({ json: snap });
    if (request.url().endsWith("/demo/board")) return route.fulfill({ json: board });
    return route.fulfill({ status: 404, json: {} });
  });
  return writes;
}

test("手机从上次反馈换例句，按板书逐句练，跟随三语和拼音开关", async ({ page }) => {
  const writes = await practice(page);
  await page.setViewportSize({ width: 390, height: 810 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const panel = page.locator(".recent-feedback");
  await panel.scrollIntoViewIfNeeded();
  const line = panel.locator(".sample-body");
  await expect(line.locator("ruby").first()).toBeVisible();
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(line.locator("ruby")).toHaveCount(0);
  await expect(line).toContainText("总算");
  const before = await line.innerText();
  await panel.getByRole("button", { name: /换一句/ }).click();
  await expect(line).toContainText("总算");
  expect(await line.innerText()).not.toBe(before);
  await panel.locator(".board-link").click();
  await expect(page).toHaveURL(/session\/demo#board$/);
  const board = page.locator("#board");
  const choices = board.getByRole("combobox");
  await expect(choices.locator("option")).toHaveCount(3);
  await expect(choices).not.toContainText("我吃饭在公司");
  const example = board.locator(".sample-body");
  await expect(example).toContainText("在公司吃饭");
  await choices.selectOption("1");
  await expect(example).toContainText("六点半下班");
  await expect(example.locator("[lang=en]")).toContainText("6:30");
  await expect(example.locator("[lang=vi]")).toContainText("6 giờ rưỡi");
  await choices.selectOption("2");
  await expect(example).toContainText("一件外套");
  await page.getByRole("button", { name: "显示英文 EN" }).click();
  await expect(example.locator("[lang=en]")).toHaveCount(0);
  await expect(example.locator("[lang=vi]")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(writes).toEqual([]);
});

test("先作答再看例句，换一句不评分，已熟的句子也能自选练习", async ({ page }) => {
  const writes = await practice(page, "learner", true);
  await page.goto("/mistakes");
  const card = page.locator(".review-card");
  await expect(card.locator(".review-start")).toBeVisible();
  await expect(card.locator(".practice-card")).toHaveCount(0);
  await card.locator(".review-start").click();
  await card.locator(".ratings").scrollIntoViewIfNeeded();
  await expect(card.locator(".sample-body [lang=en]")).toContainText("eat at home");
  await card.getByRole("button", { name: /换一句/ }).press("Enter");
  await expect(card.locator(".sample-body [lang=en]")).toContainText("Do you also");
  await expect(card.locator(".ratings")).toBeVisible();
  expect(writes).toEqual([]);

  const archive = await practice(page);
  await page.reload();
  const note = page.locator(".note-examples").first();
  await expect(note.locator(".sample-body")).toHaveCount(0);
  await note.locator("summary").click();
  await expect(note.locator(".sample-body [lang=en]")).toContainText("eat at home");
  expect(archive).toEqual([]);
});

test("教练可以在试带里写反馈看例句，关闭即丢弃试写内容", async ({ page }) => {
  const writes = await practice(page, "coach");
  await page.goto("/");
  await page.locator("#coach-practice").click();
  await page.locator(".practice-steps button").last().click();
  const trial = page.locator(".practice-dialog");
  const field = trial.locator("textarea");
  await field.fill("我六点下班。");
  await expect(trial.locator(".sample-body [lang=en]")).toContainText("finish work at 6:00");
  await page.keyboard.press("Escape");
  await expect(trial).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain("我六点下班。");
  expect(writes).toEqual([]);
});

test("多行板书在黑板里滚动，键盘可以直接选到最后一句", async ({ page }) => {
  const text = "我在家吃饭。\n".repeat(50) + "我六点下班。";
  const writes = await practice(page, "learner", false, text);
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/session/demo#board");
  const board = page.locator("#board .board-reading");
  await expect(board).toBeVisible();
  expect(await board.evaluate((el) => el.scrollHeight > el.clientHeight && el.clientHeight < innerHeight / 2)).toBe(true);
  const pick = page.locator("#board select");
  await expect(pick.locator("option")).toHaveCount(2);
  await board.press("Tab");
  await expect(pick).toBeFocused();
  await pick.selectOption("1");
  await expect(page.locator("#board .sample-body [lang=en]")).toContainText("6:00");
  await page.getByRole("button", { name: /放大黑板/ }).click();
  await expect(page.locator("dialog .board-reading")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(pick).toHaveValue("1");
  expect(writes).toEqual([]);
});

test("首页显示例句拼音，换一句也不需要下载整本词典或全部教案", async ({ page }) => {
  const heavy: string[] = [];
  await page.route(/\/(src\/pinyin\.ts|content\/index\.ts)\b|\/assets\/(pinyin|content)-/, (route) => {
    heavy.push(route.request().url());
    return route.abort();
  });
  await practice(page);
  await page.goto("/");
  const panel = page.locator(".recent-feedback");
  await panel.scrollIntoViewIfNeeded();
  const ruby = panel.locator(".sample-body rt");
  await expect(ruby.first()).toBeVisible();
  await expect(panel.locator(".sample-body")).toContainText("suàn");
  await panel.getByRole("button", { name: /换一句/ }).click();
  await expect(panel.locator(".sample-body")).toContainText("suàn");
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(ruby).toHaveCount(0);
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(ruby.first()).toBeVisible();
  expect(heavy).toEqual([]);
});
