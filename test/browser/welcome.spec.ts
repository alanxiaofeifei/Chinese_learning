import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import { matchTime } from "../../src/intro/timeline.ts";

const player = (p: Page) => p.locator(".intro-player");
const video = (p: Page) => player(p).locator("video");
const start = (p: Page) => p.locator(".intro-cover").click();
const toggle = (p: Page) => p.locator(".intro-toggle").click();
const choose = (p: Page, lang: string) => p.locator('.welcome-languages [lang="' + lang + '"]').click();
const film = /\/guides\/welcome-(zh|en|vi)\.(webm|mp4)$/;

async function setup(page: Page, coach = false) {
  const loaded: string[] = [];
  const writes: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (film.test(path)) loaded.push(path);
    if (request.method() !== "GET" || path === "/api/review-tip") writes.push(path);
  });
  await page.route("**/api/state", (r) => coach
    ? r.fulfill({ json: { ...demoState(), role: "coach" } })
    : r.fulfill({ status: 401, json: {} }));
  await page.goto(coach ? "/updates" : "/");
  return { loaded, writes };
}

async function watch(page: Page) {
  await expect(player(page).locator(".intro-toggle")).toBeVisible();
  await expect.poll(() => video(page).evaluate((v: HTMLVideoElement) => v.currentTime > 0 && !v.paused)).toBe(true);
}
async function current(page: Page) {
  return video(page).evaluate((v: HTMLVideoElement) => v.currentTime);
}

test("每次只有一种配音，点击后才下载。切换语言保留进度、静音和口令", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  const { loaded, writes } = await setup(page);
  const value = crypto.randomUUID();
  await page.locator("#passcode").fill(value);
  await expect(page.locator(".intro-cover")).toContainText("看介绍片");
  await choose(page, "en");
  await expect(page.locator(".intro-cover")).toContainText("Watch the intro");
  await choose(page, "vi");
  await expect(page.locator(".intro-cover")).toContainText("Xem giới thiệu");
  await expect(video(page)).toHaveCount(0);
  expect(loaded).toEqual([]);
  await start(page);
  await watch(page);
  await expect(video(page)).toHaveAccessibleName(/lồng tiếng/);
  expect(await video(page).evaluate((v: HTMLVideoElement) =>
    [v.videoWidth, v.videoHeight, Math.round(v.duration), v.muted])).toEqual([960, 640, 39, false]);
  await toggle(page);
  await page.locator(".intro-sound").click();
  await video(page).evaluate((v: HTMLVideoElement) => { v.currentTime = 14; });
  await expect(page.locator(".intro-time")).toContainText("0:14");
  const original = await video(page).elementHandle();
  await choose(page, "en");
  await expect(player(page).locator(".intro-toggle")).toHaveAccessibleName("Play");
  await expect(video(page)).toHaveCount(1);
  expect(await original.evaluate((el) => (el as HTMLVideoElement).paused && !el.hasAttribute("src"))).toBe(true);
  expect(await current(page)).toBeCloseTo(matchTime(14, "vi", "en"), 1);
  expect(await video(page).evaluate((v: HTMLVideoElement) => [v.paused, v.muted, Math.round(v.duration)])).toEqual([true, true, 44]);
  await toggle(page);
  await watch(page);
  const before = await current(page);
  await choose(page, "zh-CN");
  await watch(page);
  expect(await current(page)).toBeGreaterThanOrEqual(matchTime(before, "en", "zh") - 0.1);
  await expect(video(page)).toHaveAccessibleName(/中文配音和字幕/);
  expect(await video(page).evaluate((v: HTMLVideoElement) => [v.muted, Math.round(v.duration)])).toEqual([true, 43]);
  await expect(page.locator("#passcode")).toHaveValue(value);
  await expect(page.locator(".login .primary")).toBeEnabled();
  expect(loaded.map((url) => url.split("-").at(-1)!.split(".")[0])).toEqual(["vi", "en", "zh"]);
  expect(writes).toEqual([]);
});

test("手机拖动、逐句重听、播完重播和打开指引停音均用同一份影片", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  const { loaded, writes } = await setup(page);
  await start(page);
  await watch(page);
  await page.locator(".intro-surface").click();
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("播放");
  const range = page.locator(".intro-range");
  const before = await current(page);
  await range.press("ArrowRight");
  await expect.poll(() => current(page)).toBeGreaterThan(before);
  await page.locator(".intro-text").click();
  const dialog = page.getByRole("dialog", { name: "查看对白" });
  await expect(dialog).toBeVisible();
  const line = dialog.getByRole("button", { name: /那我先自己说一遍/ });
  await line.click();
  await expect(dialog).toHaveCount(0);
  await watch(page);
  expect(await current(page)).toBeGreaterThanOrEqual(27.7);
  await page.locator(".guide-launch").click();
  await expect(page.locator(".guide-modal")).toBeVisible();
  expect(await video(page).evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.keyboard.press("Escape");
  await toggle(page);
  await watch(page);
  await video(page).evaluate((v: HTMLVideoElement) => { v.currentTime = v.duration - 0.25; });
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("重播");
  await toggle(page);
  await watch(page);
  expect(await current(page)).toBeLessThan(4);
  expect(loaded).toHaveLength(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const first = await video(page).elementHandle();
  await page.locator(".intro-stop").click();
  await expect(page.locator(".intro-cover")).toBeFocused();
  expect(await first.evaluate((v) => (v as HTMLVideoElement).paused && !v.hasAttribute("src"))).toBe(true);
  expect(writes).toEqual([]);
});

test("视频断网可读对白或重试，完整响应也能播，离开页停音", async ({ page }) => {
  let attempts = 0;
  await page.route(film, (route) => {
    if (++attempts === 1) return route.abort();
    return route.fulfill({ status: 200, path: "public" + new URL(route.request().url()).pathname });
  });
  const { writes } = await setup(page);
  await start(page);
  await expect(page.locator(".intro-status")).toContainText("暂时无法播放");
  await expect(page.locator("#passcode")).toBeEditable();
  await page.locator(".intro-text").click();
  await expect(page.locator(".intro-script")).toContainText("真假难辨");
  await page.keyboard.press("Escape");
  await page.locator(".intro-status button").click();
  await watch(page);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("播放");
  await toggle(page);
  await watch(page);
  const first = await video(page).elementHandle();
  await page.locator(".browse-link").click();
  await expect(page.locator(".building")).toBeVisible();
  expect(await first.evaluate((v) => (v as HTMLVideoElement).paused)).toBe(true);
  expect(attempts).toBe(2);
  expect(writes).toEqual([]);
});

test("切换时取消较慢的请求，再切一次也只有当前语音，输入时停音", async ({ page }) => {
  const late = Promise.withResolvers<void>();
  const started = Promise.withResolvers<void>();
  await page.route(/\/guides\/welcome-en\.(mp4|webm)$/, async (route) => {
    started.resolve();
    await late.promise;
    await route.continue();
  });
  const { writes } = await setup(page);
  await start(page);
  await watch(page);
  try {
    await choose(page, "en");
    await started.promise;
    await expect(page.locator(".intro-status")).toContainText("Loading");
    await choose(page, "vi");
    await watch(page);
  } finally { late.resolve(); }
  await expect(video(page)).toHaveCount(1);
  await expect(video(page)).toHaveAccessibleName(/tiếng Việt/);
  await page.locator("#passcode").click();
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("Phát");
  await page.locator("#passcode").fill(crypto.randomUUID());
  expect(await video(page).evaluate((v: HTMLVideoElement) => [v.paused, Math.round(v.duration)])).toEqual([true, 39]);
  expect(writes).toEqual([]);
});

test("教练从最近更新看介绍片，切语音不影响课堂，不登录也不写数据", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 });
  const { loaded, writes } = await setup(page, true);
  const panel = page.locator(".intro-preview");
  const switches = page.locator(".site-header .toggles [aria-pressed=true]");
  await expect(switches).toHaveCount(3);
  await panel.locator("summary").click();
  await panel.locator('[lang="en"][aria-pressed]').click();
  expect(loaded).toEqual([]);
  await start(page);
  await watch(page);
  await expect(video(page)).toHaveAccessibleName(/English/);
  const first = await video(page).elementHandle();
  await panel.locator("summary").click();
  await expect(video(page)).toHaveCount(0);
  expect(await first.evaluate((v) => (v as HTMLVideoElement).paused)).toBe(true);
  await expect(switches).toHaveCount(3);
  expect(await page.evaluate(() => localStorage.getItem("welcome-language"))).toBeNull();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("link", { name: /聊聊片中的猫/ }).click();
  await expect(page).toHaveURL(/\/topics\/ai-photo$/);
  expect(writes).toEqual([]);
});

test("浏览器要求再次点按时，保留已下载的声音和字幕，用户可以手动播放", async ({ page }) => {
  await page.addInitScript(() => {
    const initial = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      HTMLMediaElement.prototype.play = initial;
      return Promise.reject(new DOMException("请点播放", "NotAllowedError"));
    };
  });
  const { loaded, writes } = await setup(page);
  await start(page);
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("播放");
  await expect(player(page).locator("track[kind=captions]")).toHaveAttribute("srclang", "zh");
  await expect(page.locator(".intro-surface svg")).toBeVisible();
  await page.locator(".intro-surface").click();
  await watch(page);
  await expect.poll(() => current(page)).toBeGreaterThan(0.3);
  await toggle(page);
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("播放");
  await expect(page.locator(".intro-surface svg")).toHaveCount(0);
  expect(loaded).toHaveLength(1);
  expect(writes).toEqual([]);
});

test("影片还在下载就打开指引，下载完成后不在弹窗背后出声", async ({ page }) => {
  const request = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  await page.route(film, async (route) => {
    request.resolve();
    await release.promise;
    await route.continue();
  });
  const { loaded, writes } = await setup(page);
  try {
    await start(page);
    await request.promise;
    await page.locator(".guide-launch").click();
    await expect(page.locator(".guide-modal")).toBeVisible();
    await page.locator(".guide-close").click();
  } finally { release.resolve(); }
  await expect(page.locator(".intro-toggle")).toHaveAccessibleName("播放");
  expect(await video(page).evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await toggle(page);
  await watch(page);
  expect(loaded).toHaveLength(1);
  expect(writes).toEqual([]);
});

test.describe("访客第一次打开", () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  test("从指引直接看越南语版，重开指引后能接着听，始终只有一个播放器", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    const { loaded, writes } = await setup(page);
    const guide = page.locator(".guide-modal");
    const invitation = guide.locator(".guide-cover");
    await guide.getByRole("button", { name: "Tiếng Việt", exact: true }).click();
    await expect(invitation).toContainText("Xem giới thiệu");
    await expect(invitation).toHaveAccessibleName(/Xem giới thiệu/);
    await expect(guide.getByRole("checkbox")).not.toBeChecked();
    expect(loaded).toEqual([]);
    await invitation.click();
    await expect(guide).toHaveCount(0);
    await watch(page);
    await expect(video(page)).toHaveCount(1);
    await expect(video(page)).toHaveAccessibleName(/tiếng Việt/);
    await page.locator(".guide-launch").click();
    await expect(invitation).toBeVisible();
    await expect(page.locator(".intro-toggle")).toHaveAccessibleName("Phát");
    await invitation.click();
    await watch(page);
    expect(loaded).toHaveLength(1);
    await page.reload();
    await expect(guide).toBeVisible();
    await expect(invitation).toContainText("Xem giới thiệu");
    await expect(invitation).toHaveAccessibleName(/Xem giới thiệu/);
    expect(loaded).toHaveLength(1);
    expect(writes).toEqual([]);
  });
});
