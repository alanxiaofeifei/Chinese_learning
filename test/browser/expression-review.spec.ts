import { expect, test, type Page } from "@playwright/test";
import { EXPRESSIONS } from "../../content/expressions.ts";
import { demoState } from "../demo-state.mjs";

const first = EXPRESSIONS["pin-trade"]![0];

async function classroom(page: Page, role: "coach" | "learner" = "learner", feedback = "下次试试“吃谷”。") {
  const snap = demoState();
  snap.role = role;
  snap.sessions = [{ ...snap.sessions[0]!, id: "demo", topicId: "ai-photo", feedback, hasBoard: true }];
  snap.mistakes = [{ ...snap.mistakes[0]!, id: "one", sessionId: "demo", said: "别的说法", better: "最近喜欢吃谷。",
    note: "“吃谷”适合跟同好说。", kind: "word", box: 0, dueOn: snap.today, targetTopicId: undefined }];
  snap.reviews = [];
  snap.relapses = [];
  snap.reviewCount = 0;
  const activity = { writes: [] as string[], checks: 0 };
  await page.route("**/api/**", (r) => {
    const req = r.request();
    if (req.method() !== "GET") {
      activity.writes.push(req.url());
      return r.abort();
    }
    if (req.url().endsWith("/state")) return r.fulfill({ json: snap });
    if (req.url().endsWith("/demo/board")) return r.fulfill({ json: {
      text: "ＡＩ味儿\n吃谷\n外甥打灯笼\n这碗面真香！\n总算", revision: 1,
    } });
    if (req.url().endsWith("/review-tip")) {
      activity.checks++;
      return r.fulfill({ json: { available: true } });
    }
    return r.fulfill({ status: 404, json: {} });
  });
  return activity;
}

test("反馈点出新词，手机看原例和换听众，切换语言不重置，不加载整本词典或发问", async ({ page }) => {
  const calls = await classroom(page);
  const heavy: string[] = [];
  await page.route(/\/(src\/pinyin\.ts|content\/index\.ts)\b|\/assets\/(pinyin|content)-/, (route) => {
    heavy.push(route.request().url());
    return route.abort();
  });
  await page.setViewportSize({ width: 320, height: 660 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const panel = page.locator(".recent-feedback");
  await panel.scrollIntoViewIfNeeded();
  const body = panel.locator(".sample-body");
  await expect(body.locator("ruby").first()).toBeVisible();
  await expect(body).toContainText(first.spoken.vi);
  await expect(body).toContainText(first.spoken.en);
  await panel.getByRole("button", { name: /换个听众/ }).press("Enter");
  const back = panel.getByRole("button", { name: /看例句/ });
  await expect(back).toBeFocused();
  await expect(panel).toContainText("对家人说");
  await expect(body).toContainText(first.retell.vi);
  await page.getByRole("button", { name: "显示拼音" }).click();
  await expect(body).toContainText(first.retell.zh);
  await page.getByRole("button", { name: "显示英文 EN" }).click();
  await expect(panel.locator(".practice-card [lang=en]")).toHaveCount(0);
  await expect(back).toHaveAccessibleName(/Xem ví dụ/);
  await expect(back).not.toHaveAccessibleName(/See the example/);
  await back.click();
  await expect(body).toContainText(first.spoken.zh);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(heavy).toEqual([]);
  expect(calls).toEqual({ writes: [], checks: 0 });
});

test("选哪一行就练哪一行。可只写上半句。主动打开 AI 时能核对所选原文和当前例句", async ({ page }) => {
  const calls = await classroom(page);
  await page.goto("/session/demo#board");
  await page.getByRole("button", { name: "显示拼音" }).click();
  const board = page.locator("#board");
  const sample = board.locator(".sample-body");
  const pick = board.getByRole("combobox");
  await expect(sample).toContainText("AI 味儿");
  await pick.selectOption("2");
  await expect(sample).toContainText("外甥打灯笼——照旧");
  await pick.selectOption("3");
  await expect(board.locator(".sample-head")).toContainText("同话题练习");
  await expect(sample).not.toContainText("真香");
  await pick.selectOption("4");
  await expect(sample).toContainText("总算");
  await pick.selectOption("1");
  await board.getByRole("button", { name: /换个听众/ }).click();
  await expect(sample).toContainText(first.retell.zh);
  expect(calls.checks).toBe(0);
  await board.locator(".tip-open").press("Enter");
  const dialog = page.locator(".tip-dialog");
  await expect(dialog.locator(".tip-sentence")).toHaveValue("吃谷");
  await dialog.getByRole("button", { name: /用例句/ }).click();
  await expect(dialog.locator(".tip-sentence")).toHaveValue(first.retell.zh);
  await page.keyboard.press("Escape");
  await expect(board.locator(".tip-open")).toBeFocused();
  await expect(pick).toHaveValue("1");
  await expect(sample).toContainText(first.retell.zh);
  expect(calls.writes).toEqual([]);
});

test("错句按教练改法和说明找词，先作答再给示范，换人说不评分", async ({ page }) => {
  const calls = await classroom(page);
  await page.goto("/mistakes");
  const deck = page.locator(".review-card");
  await expect(deck.locator(".review-start")).toBeVisible();
  await expect(deck.locator(".practice-card")).toHaveCount(0);
  await deck.locator(".review-start").click();
  await expect(deck.locator(".sample-body")).toContainText(first.spoken.vi);
  await deck.getByRole("button", { name: /换个听众/ }).press("Enter");
  await expect(deck.locator(".sample-body")).toContainText(first.retell.vi);
  await expect(deck).toContainText("还剩 1 句");
  expect(calls).toEqual({ writes: [], checks: 0 });
});

test("试带从最近更新进入，试写反馈能换听众，退出不保存", async ({ page }) => {
  const calls = await classroom(page, "coach");
  await page.goto("/updates");
  await page.getByRole("link", { name: "去试带里看复习效果" }).click();
  await page.locator("#coach-practice").click();
  const trial = page.locator(".practice-dialog");
  await trial.locator(".practice-steps button").last().click();
  await trial.locator("textarea").fill("今天练习“吃谷”。");
  await expect(trial.locator(".sample-body")).toContainText(first.spoken.en);
  await trial.getByRole("button", { name: /换个听众/ }).click();
  await expect(trial.locator(".sample-body")).toContainText(first.retell.en);
  await expect(trial.locator(".tip-open")).toHaveCount(0);
  await page.keyboard.press("Escape");
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain("吃谷");
  expect(calls).toEqual({ writes: [], checks: 0 });
});

test("新词例句暂时没下载到仍能回顾板书和原有同话题练习", async ({ page }) => {
  const calls = await classroom(page);
  await page.route(/\/ExpressionReview\.tsx(?:\?.*)?$/, (r) => r.abort());
  await page.goto("/session/demo#board");
  const board = page.locator("#board");
  await expect(board.locator(".board-reading")).toBeVisible();
  await expect(board.locator(".sample-head")).toContainText("同话题练习");
  await board.getByRole("combobox").selectOption("4");
  await expect(board.locator(".sample-body")).toContainText("suàn");
  expect(calls).toEqual({ writes: [], checks: 0 });
});
