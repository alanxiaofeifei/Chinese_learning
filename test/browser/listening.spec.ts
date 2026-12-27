import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

async function guest(page: Page) {
  await page.route("**/api/state", (r) => r.fulfill({ status: 401, json: {} }));
}

test("访客先听真人，再看本调和音高，三种提示可单独开关，重播不重复下载", async ({ page }) => {
  await guest(page);
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ colorScheme: "dark" });
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.url().match(/\/listening\/.*\.(ogg|mp3|webm|mp4|vtt)$/)) requests.push(r.url());
  });
  await page.goto("/topics");
  await page.locator(".listen-entry").click();
  const box = page.locator(".listening");
  await expect(box.locator("option")).toHaveCount(16);
  await expect(box.locator(".pitch, blockquote")).toHaveCount(0);
  expect(requests).toEqual([]);
  await box.locator(".listen-speed").click();
  await box.locator(".listen-play").click();
  await expect(box.locator("audio")).toHaveJSProperty("ended", true, { timeout: 10000 });
  await expect(box.locator("audio")).toHaveJSProperty("playbackRate", 0.8);
  expect(requests).toHaveLength(1);
  await box.locator(".listen-options button").last().press("Enter");
  await expect(box.locator(".heard")).toContainText("Nghe đúng rồi");
  await expect(box.locator(".pitch")).toBeVisible();
  await expect(box.locator(".listen-focus")).toContainText("nǐ hǎo → ní hǎo");
  await expect(box.locator(".listen-result ruby").first()).toBeVisible();
  await page.locator(".site-header .toggles button").nth(1).click();
  await expect(box.locator("[lang=en]")).toHaveCount(0);
  await expect(box.locator(".listen-result [lang=vi]").first()).toBeVisible();
  await page.locator(".site-header .toggles button").first().click();
  await expect(box.locator("ruby, [lang=zh-Latn]")).toHaveCount(0);
  await page.locator(".site-header .toggles button").last().click();
  await expect(box.locator("[lang=vi]")).toHaveCount(0);
  await expect(box.locator(".listen-reply blockquote")).toHaveCount(0);
  await box.locator(".listen-reply button").first().click();
  await expect(box.locator(".listen-reply blockquote")).toContainText("请问怎么称呼您");
  await box.locator(".listen-speed").click();
  await box.locator(".listen-play").click();
  await expect(box.locator("audio")).toHaveJSProperty("playbackRate", 1);
  await expect(box.locator("audio")).toHaveJSProperty("ended", true);
  expect(requests.filter((x) => !x.endsWith(".vtt"))).toHaveLength(1);
  await box.locator(".listen-reset").click();
  await expect(box.locator(".pitch, blockquote")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("播报和现场可对照，盖住片中字幕直到揭晓，切换和指引会停音", async ({ page }) => {
  await guest(page);
  const files: string[] = [];
  page.on("request", (r) => { if (/\.(mp4|webm)$/.test(r.url())) files.push(r.url()); });
  await page.goto("/listening/fire");
  const box = page.locator(".listening");
  await expect(box.locator(".listen-compare")).toBeVisible();
  await box.locator(".listen-play").click();
  await expect(box.locator("video")).toHaveJSProperty("paused", false, { timeout: 10000 });
  await expect(box.locator("video")).toHaveCSS("opacity", "0");
  const reporter = await box.locator("video").elementHandle();
  await box.locator(".listen-compare button").last().click();
  expect(await reporter!.evaluate((v) => v instanceof HTMLVideoElement && v.paused && !v.getAttribute("src"))).toBe(true);
  await box.locator(".listen-play").click();
  await expect(box.locator("video")).toHaveJSProperty("paused", false, { timeout: 10000 });
  await page.locator(".guide-launch").click();
  await expect(box.locator("video")).toHaveJSProperty("paused", true);
  await page.keyboard.press("Escape");
  await box.locator(".listen-options button").first().click();
  await expect(box.locator(".listen-again")).toContainText("Won’t go out");
  await expect(box.locator("video")).toHaveCSS("opacity", "1");
  await expect(box.locator(".listen-result")).toContainText("But look");
  await box.locator(".listen-source summary").click();
  await expect(box.locator(".listen-source")).toContainText("中国新闻社");
  await expect(box.locator(".listen-source a").nth(1)).toHaveAttribute("href", /youtube\.com.*&t=42s$/);
  await box.locator(".listen-compare button").first().click();
  await expect(box.locator(".listen-result")).toContainText("There’s a fire");
  expect(files.map((f) => f.split("/").pop()!.split(".")[0])).toEqual(["news", "fire"]);
  await box.locator(".listen-reply .primary").click();
  await expect(page).toHaveURL(/\/listening\/sale$/);
  await expect(box.locator(".listen-result")).toHaveCount(0);
});

test("断网仍可读原话，恢复后重试，换题中断加载不在后台突然出声", async ({ page }) => {
  await guest(page);
  const pattern = /\/listening\/days\.(mp4|webm)$/;
  await page.route(pattern, (r) => r.abort());
  await page.setViewportSize({ width: 320, height: 660 });
  await page.goto("/listening/days");
  const box = page.locator(".listening");
  await expect(box.locator(".listen-screen")).toBeVisible();
  expect(await box.locator(".listen-screen").evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await box.locator(".listen-play").click();
  await expect(box.getByRole("alert")).toContainText("Retry");
  await box.locator(".listen-reveal").click();
  await expect(box.locator(".listen-result")).toContainText("seven or eight");
  await page.unroute(pattern);
  await box.locator(".listen-play").click();
  await expect(box.locator("video")).toHaveJSProperty("paused", false, { timeout: 10000 });
  await expect(box.getByRole("alert")).toHaveCount(0);
  expect(await box.locator(".listen-screen").evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await box.locator("select").selectOption("7");
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/\/listening\/dozen\.(mp4|webm)$/, async (r) => {
    await gate;
    await r.continue();
  });
  await box.locator(".listen-play").click();
  await expect(box.locator(".listen-play")).toBeDisabled();
  await box.locator("select").selectOption("0");
  release();
  await expect(box.locator("audio")).not.toHaveAttribute("src");
  await expect(box.locator(".listen-play")).toBeEnabled();
  await expect(box.locator(".listen-options")).toContainText("It rises");
});

test("开聊中听当前场景，退出回到原题，不记录分数也不提交练习", async ({ page }) => {
  const sample = demoState();
  const active = { ...sample.sessions[0]!, id: "sample", topicId: "online-shopping", finishedAt: null, phrasesUsed: [] };
  const writes: string[] = [];
  await page.route("**/api/**", (r) => {
    if (r.request().method() !== "GET") writes.push(r.request().url());
    return r.fulfill({ json: { ...sample, sessions: [active] } });
  });
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/session/sample");
  await page.locator(".steps button").nth(1).click();
  await page.locator(".opener-controls .primary").click();
  const entry = page.locator("#real-voices");
  await entry.press("Enter");
  const dialog = page.locator(".listen-dialog");
  await expect(dialog.locator("select")).toHaveValue("6");
  await dialog.locator(".listen-reveal").press("Enter");
  await dialog.locator(".listen-reply button").first().click();
  await expect(dialog.locator(".listen-reply")).toContainText("seventy-eight");
  expect(await dialog.evaluate((d) => d.scrollWidth <= d.clientWidth + 1)).toBe(true);
  await dialog.locator(".listen-play").click();
  await expect(dialog.locator("video")).toHaveJSProperty("paused", false, { timeout: 10000 });
  const movie = await dialog.locator("video").elementHandle();
  await page.keyboard.press("Escape");
  await expect(entry).toBeFocused();
  expect(await movie!.evaluate((v) => v instanceof HTMLVideoElement && v.paused && !v.getAttribute("src"))).toBe(true);
  await expect(page.locator(".opener-controls")).toContainText("问题 2 / 4");
  expect(writes).toEqual([]);
});
