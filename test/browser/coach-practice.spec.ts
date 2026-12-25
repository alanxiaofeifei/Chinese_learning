import { expect, test, type Page } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import { demoState } from "../demo-state.mjs";

async function simulate(page: Page, role = "coach", active = true) {
  const sample = demoState();
  const session = { ...sample.sessions[0]!, id: "demo", topicId: TOPICS[0]!.id, finishedAt: null };
  const snap = { ...sample, role, sessions: active ? [session] : [], mistakes: [], reviews: [], relapses: [], reviewCount: 0 };
  const writes: string[] = [];
  await page.route("**/api/**", (route) => {
    const request = route.request();
    if (request.method() !== "GET") writes.push(request.method() + " " + request.url());
    if (request.url().endsWith("/state")) return route.fulfill({ json: snap });
    return route.fulfill({ status: 404, json: {} });
  });
  return writes;
}

test("教练在手机试带四步，随时能离开，不开新场，不碰正式课堂的草稿", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ colorScheme: "dark" });
  const writes = await simulate(page);
  await page.goto("/");
  const start = page.getByRole("button", { name: "试带 1 分钟" });
  await expect(start).toBeVisible();
  const storage = "lesson:coach:demo";
  const draft = JSON.stringify({ step: "finish", index: 1, feedback: "上次课的示例草稿", guess: null, takeaways: [] });
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [storage, draft]);
  await start.press("Enter");
  const trial = page.getByRole("dialog", { name: "教练试带" });
  await expect(trial).toContainText("不会保存到课堂");
  await trial.getByRole("button", { name: "看答案" }).click();
  await expect(trial.getByRole("status")).toContainText("我在家吃饭");
  const next = trial.locator("button.primary");
  await next.click();
  await trial.getByRole("checkbox").check();
  await expect(trial.getByRole("status")).toContainText("已勾 1 句");
  await next.click();
  await trial.getByRole("button", { name: "试着记下来" }).click();
  await expect(trial.getByRole("status")).toContainText("练习里已记下");
  await next.click();
  await trial.getByRole("textbox").fill("只在试带里");
  await next.click();
  await expect(trial).toContainText("试带完成");
  await next.click();
  await expect(trial).toHaveCount(0);
  await expect(start).toBeFocused();
  await start.press("Enter");
  await trial.locator(".practice-steps button").last().click();
  await expect(trial.getByRole("textbox")).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(start).toBeFocused();
  expect(await page.evaluate((key) => localStorage.getItem(key), storage)).toBe(draft);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain("只在试带里");
  await page.locator(".tonight-topic .primary").click();
  await expect(page.locator("#feedback")).toHaveValue("上次课的示例草稿");
  expect(writes).toEqual([]);
});

test("第一堂课可跳过空复习，照提示一路到反馈，不会自己收工", async ({ page }) => {
  const writes = await simulate(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/session/demo");
  const active = page.locator('.steps [aria-current="step"]');
  await expect(active).toContainText("热身复习");
  await expect(page.locator(".live-main > .empty")).toContainText("没有到期");
  await page.locator(".start-talking button.primary").click();
  await expect(active).toContainText("开聊");
  await expect(active).toBeFocused();
  await page.locator('.lesson-cue a[href="#notes"]').click();
  await expect(page.locator(".notes h2")).toBeInViewport();
  await page.locator('.notes a[href="#lesson"]').click();
  await expect(active).toBeInViewport();
  await page.getByRole("button", { name: "下一个问题" }).click();
  await page.locator(".opener .next-step").click();
  await expect(active).toContainText("纠错");
  await page.locator(".correct .next-step").click();
  await expect(active).toContainText("收工");
  await expect(page.locator("#feedback")).toBeVisible();
  await page.locator(".steps button").nth(1).click();
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  expect(writes).toEqual([]);
});

test("首课提示只给教练看，场景图失败也能开课", async ({ page }) => {
  await simulate(page, "coach", false);
  await page.route("**/scenes/*.webp", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator(".first-class li")).toHaveCount(4);
  await expect(page.locator(".scene-open .art-fallback")).toBeVisible();
  await expect(page.locator(".tonight-topic .primary")).toBeEnabled();
  const summary = page.locator(".quick-note summary");
  await summary.click();
  const field = page.getByLabel("原话", { exact: true });
  await field.fill("本地草稿");
  await summary.click();
  await summary.click();
  await expect(field).toHaveValue("本地草稿");
  await simulate(page, "learner", false);
  await page.reload();
  await expect(page.locator(".tonight-topic")).toBeVisible();
  await expect(page.locator(".try-class, .first-class, .quick-note")).toHaveCount(0);
});

test("按楼层找到三十幅独立缩略图，放大、关窗后可以继续预习", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/topics");
  const cards = page.locator(".window img");
  await expect(cards).toHaveCount(TOPICS.length);
  const files = await cards.evaluateAll((images) => images.map((i) => i.getAttribute("src")).sort());
  expect(files).toEqual(TOPICS.map((t) => "/scenes/small/" + t.id + ".webp").sort());
  await page.locator('.floor-jump a[href="#floor-1"]').click();
  const card = page.locator('#floor-1 .window').first();
  await expect(card).toBeInViewport();
  await expect.poll(() => card.locator("img").evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBe(324);
  await card.click();
  const enlarge = page.locator(".topic .scene-open");
  await expect.poll(() => enlarge.locator("img").evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBe(516);
  await enlarge.press("Enter");
  const scene = page.locator(".scene-dialog");
  await expect(scene).toBeVisible();
  await expect.poll(() => scene.locator("img").first().evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBe(756);
  await page.keyboard.press("Escape");
  await expect(enlarge).toBeFocused();
  await expect(page.locator(".topic .lead").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
