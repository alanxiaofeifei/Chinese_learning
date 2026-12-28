import { expect, test } from "@playwright/test";
import { KEY } from "../../src/updates.ts";
import { changes } from "../../content/changelog.ts";
import { demoState } from "../demo-state.mjs";

test("教练打开最近更新后记住已读，入口编号跟随最新一条", async ({ page }) => {
  const snap = { ...demoState(), role: "coach" };
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/");
  const entry = page.locator("nav a[href='/updates']");
  await expect(entry.locator(".fresh")).toBeVisible();
  await entry.click();
  await expect(page.locator(".updates h2").first()).toHaveText(changes[0]!.title);
  await expect(entry.locator(".fresh")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".updates h1")).toBeVisible();
  await expect(page.locator(".updates .fresh")).toHaveCount(0);
  await expect(entry.locator(".fresh")).toHaveCount(0);
});

test("教练在手机查看本轮总结，再从建议直达月度独白", async ({ page }) => {
  const snap = { ...demoState(), role: "coach" };
  expect(new Set(changes.map(({ id }) => id)).size).toBe(changes.length);
  await page.setViewportSize({ width: 360, height: 780 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/backup-status", (r) => r.fulfill({ json: { monday: "2026-09-07", retained: 1 } }));
  await page.addInitScript((key) => localStorage.setItem(key, "5.4"), KEY);
  await page.goto("/updates");
  const details = page.locator(".release-notes");
  await expect(page.locator(".updates .fresh")).toHaveCount(changes.findIndex(({ id }) => id === "5.4"));
  await expect(details).toHaveCount(1);
  await expect(details.locator("h3").first()).toBeHidden();
  await details.locator("summary").press("Enter");
  await expect(details.getByRole("heading", { name: "最值得留下的两分钟" })).toBeVisible();
  await expect(details).toContainText("满 100 条可以搜索");
  await expect(details).toContainText("系统浏览器");
  await expect(details).toContainText("一周小结");
  await expect(page.getByRole("link", { name: "看本月独白 This month’s story Bài nói tháng này", exact: true })).toHaveAttribute("href", "/growth#monthly-title");
  await expect(details.getByRole("link", { name: "待改清单" })).toHaveAttribute("href", "/corrections");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await details.getByRole("link", { name: "成长页" }).click();
  await expect(page.locator(".monthly-voice")).toBeVisible();
  await expect(page.locator("#monthly-title")).toBeInViewport();
  await expect(page.locator("#monthly-title")).toBeFocused();
  await expect(page.locator(".backup-note")).toContainText("1 / 12");
});

test("手机从更新页底部回到今晚页首，直达小结和备课后能继续用键盘", async ({ page }) => {
  const snap = { ...demoState(), role: "coach" };
  await page.setViewportSize({ width: 360, height: 780 });
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/backup-status", (r) => r.fulfill({ json: { monday: "2026-09-07", retained: 1 } }));
  await page.goto("/updates");
  const home = page.getByRole("link", { name: "回到今晚 Back to tonight Về tối nay", exact: true });
  await home.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1000);
  await home.click();
  await expect(page.locator(".tonight h1")).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

  const updates = page.locator('nav a[href="/updates"]');
  await updates.click();
  await page.getByRole("link", { name: "挑一周看小结" }).click();
  const week = page.locator("#weekly-summary");
  await expect(week).toBeInViewport();
  await expect(week).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".week-note")).toBeVisible();

  // 同步新反馈时，保留自己刚刚滚动到的位置。
  snap.sessions[0]!.feedback = "换个说法更自然了";
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.locator(".history-feedback").first()).toHaveText("换个说法更自然了");
  expect(await page.evaluate(() => scrollY)).toBe(0);

  await updates.click();
  await page.getByRole("link", { name: "查看今晚备课" }).click();
  await expect(page.locator("#prep")).toBeFocused();
  await expect(page.locator("#prep-heading")).toBeInViewport();
});

test("空库里还没出现专项小练，从最近更新进入错句本能看到页首", async ({ page }) => {
  const snap = { ...demoState(), role: "coach", sessions: [], mistakes: [], reviews: [], relapses: [], reviewCount: 0 };
  await page.setViewportSize({ width: 360, height: 640 });
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/updates");
  await page.locator('a[href="/mistakes#drill-name"]').click();
  await expect(page.locator("main h1")).toHaveText("错句本");
  await expect(page.locator("main h1")).toBeInViewport();
  await expect(page.locator(".drill")).toHaveCount(0);
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("学员从每月独白的链接登录后，定位到题目并能用键盘到达录音按钮", async ({ page }) => {
  let loggedIn = false;
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/state", (r) => r.fulfill(loggedIn
    ? { json: demoState() }
    : { status: 401, json: {} }));
  await page.route("**/api/login", (r) => {
    loggedIn = true;
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/growth#monthly-title");
  await expect(page.locator(".monthly-voice")).toHaveCount(0);
  await page.locator(".login #passcode").fill(crypto.randomUUID());
  await page.locator(".login button").click();
  await expect(page.locator("#monthly-title")).toBeInViewport();
  await expect(page.locator("#monthly-title")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".monthly-voice").getByRole("button", { name: /录音 · Record · Thu âm/ })).toBeFocused();
  await expect(page.locator('nav a[href="/updates"]')).toHaveCount(0);
});

test("教练按需看板书和复习的演示，收起停止播放，不提问也不建课", async ({ page }) => {
  const snap = { ...demoState(), role: "coach" };
  const media: string[] = [];
  const other: string[] = [];
  await page.setViewportSize({ width: 320, height: 670 });
  await page.emulateMedia({ colorScheme: "dark" });
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/guides/")) media.push(path);
    if (request.method() !== "GET" || path === "/api/review-tip") other.push(path);
  });
  await page.route("**/api/state", (route) => route.fulfill({ json: snap }));
  await page.goto("/updates");
  const guide = page.locator(".board-guide");
  const entry = guide.locator("summary");
  const clip = guide.locator("video");
  await expect(entry).toHaveText("看 26 秒演示 · 从板书到复习 Watch a 26-second demo Xem hướng dẫn 26 giây");
  await expect(clip).toHaveCount(0);
  expect(media).toEqual([]);
  await entry.press("Enter");
  await expect(guide.locator("p")).toContainText("回看课堂黑板");
  await expect(clip).toBeVisible();
  await expect(clip).toHaveAttribute("preload", "none");
  expect(await clip.evaluate((v: HTMLVideoElement) => v.paused && v.muted)).toBe(true);
  expect(media.every((url) => url.endsWith(".webp"))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await guide.getByRole("button", { name: "播放演示" }).press("Enter");
  await expect(clip).toHaveAttribute("controls", "");
  await expect(clip).toBeFocused();
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  expect(await clip.evaluate((v: HTMLVideoElement) => [Math.round(v.duration), v.videoWidth, v.videoHeight])).toEqual([26, 1280, 940]);
  const element = await clip.elementHandle();
  await entry.press("Enter");
  await expect(clip).toHaveCount(0);
  expect(await element.evaluate((v) => (v as HTMLVideoElement).paused)).toBe(true);
  expect(media.some((url) => /blackboard\.(webm|mp4)$/.test(url))).toBe(true);
  expect(other).toEqual([]);
});

test("演示断网可重试，整段响应能从板书播到学员复习，拖动后能继续", async ({ page }) => {
  const snapshot = { ...demoState(), role: "coach" };
  await page.route("**/api/state", (r) => r.fulfill({ json: snapshot }));
  let downloads = 0;
  await page.route(/\/guides\/blackboard\.(webm|mp4)$/, (route) => {
    downloads++;
    if (downloads === 1) return route.abort();
    const path = new URL(route.request().url()).pathname;
    return route.fulfill({ status: 200, path: "public" + path });
  });
  await page.goto("/updates");
  const panel = page.locator(".board-guide");
  const video = panel.locator("video");
  await panel.locator("summary").click();
  await panel.getByRole("button", { name: "播放演示" }).click();
  await expect(panel.locator("p")).toContainText("回看课堂黑板");
  await panel.getByRole("button", { name: /播放失败，重试/ }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(1);
  await video.evaluate((v: HTMLVideoElement) => { v.pause(); v.currentTime = 14; });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.seeking && v.paused && v.currentTime >= 14)).toBe(true);
  await video.evaluate((v: HTMLVideoElement) => v.play());
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(15);
  expect(downloads).toBe(2);
});
