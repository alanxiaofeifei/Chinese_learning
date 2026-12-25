import { expect, test, type Page } from "@playwright/test";
import { CLIPS, clipIds } from "../../content/clips.ts";
import { FILMS } from "../../content/films.ts";
import { demoState } from "../demo-state.mjs";

async function monitor(page: Page, role: "coach" | "learner" | "guest") {
  const writes: string[] = [];
  const videos: string[] = [];
  const stills: string[] = [];
  const snapshot = demoState();
  const session = { ...snapshot.sessions[0]!, id: "sample", topicId: "how-was-today", finishedAt: null };
  const json = { ...snapshot, role, sessions: [session], reviews: [], mistakes: [], relapses: [], reviewCount: 0 };
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (request.method() !== "GET") writes.push(path);
    if (/^\/cinema\/.*\.(mp4|webm)$/.test(path)) videos.push(path);
    if (/^\/cinema\/.*\.webp$/.test(path)) stills.push(path);
  });
  await page.route("**/api/**", (route) => {
    if (role === "guest") return route.fulfill({ status: 401, json: {} });
    if (route.request().url().endsWith("/state")) return route.fulfill({ json });
    return route.fulfill({ status: 404, json: {} });
  });
  return { writes, videos, stills };
}

test("手机选片只看封面，主动播放后自动停在问题处，演完能重看和换片", async ({ page }) => {
  const { videos, stills, writes } = await monitor(page, "guest");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/topics");
  const entry = page.locator("#short-films");
  await expect(entry).toBeVisible();
  expect(stills).toEqual([]);
  expect(videos).toEqual([]);
  await entry.press("Enter");
  const dialog = page.locator(".film-dialog");
  await expect(dialog.locator(".film-card")).toHaveCount(clipIds.length);
  await dialog.locator("#clip-clock").click();
  const video = dialog.locator("video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("poster", "/cinema/clock.webp");
  expect(videos).toEqual([]);
  const action = dialog.locator(".film-action");
  const player = dialog.locator(".film-player");
  await action.press("Enter");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 9000 }).toBeGreaterThan(0);
  await expect(player).toHaveAttribute("data-step", "guess", { timeout: 10000 });
  const state = await video.evaluate((v: HTMLVideoElement) => [v.paused, v.muted, v.videoWidth, Math.round(v.currentTime * 100)]);
  expect(state).toEqual([true, true, 490, CLIPS.clock.pauseAt * 100]);
  expect(videos.length).toBeGreaterThan(0);
  expect(videos.every((v) => /^\/cinema\/clock\.(webm|mp4)$/.test(v))).toBe(true);
  await expect(dialog.locator(".film-task [lang=vi]")).toHaveText(FILMS.clock.guess.vi);
  await expect(dialog.locator(".film-script")).toHaveCount(0);
  await action.click();
  await expect(player).toHaveAttribute("data-step", "speak", { timeout: 10000 });
  await expect(dialog.locator(".film-script")).toHaveCount(0);
  await dialog.getByRole("button", { name: /看对白示例/ }).click();
  await expect(dialog.locator(".film-script [lang=en]").last()).toHaveText(FILMS.clock.b.en);
  await action.click();
  await expect(player).toHaveAttribute("data-step", "watch");
  await expect(dialog.locator(".film-script")).toHaveCount(0);
  await expect(action).toContainText("暂停");
  await action.click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await dialog.locator(".clip-back").click();
  await expect(dialog.locator("#clip-clock")).toBeFocused();
  await dialog.locator("#clip-melon").press("Enter");
  await expect(dialog.locator(".film-action")).toBeFocused();
  await expect(dialog.locator("video")).toHaveAttribute("poster", "/cinema/melon.webp");
  await page.keyboard.press("Escape");
  await expect(entry).toBeFocused();
  expect(writes).toEqual([]);
});

test("从课堂看图、看短片和用文字练，切换三语，回来还是原来的题和草稿", async ({ page }) => {
  const { videos, stills, writes } = await monitor(page, "learner");
  const key = "lesson:learner:sample";
  const draft = JSON.stringify({ step: "talk", index: 1, feedback: "演示", guess: null, takeaways: [] });
  await page.addInitScript(([k, v]) => localStorage.setItem(k!, v!), [key, draft]);
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/session/sample");
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  await page.locator(".scene-open").press("Enter");
  await expect(page.locator(".spot")).toHaveCount(3);
  await page.keyboard.press("Escape");
  expect(stills).toEqual([]);
  const entry = page.locator(".film-open");
  await entry.click();
  const dialog = page.locator(".film-dialog");
  await expect(dialog.locator("video")).toHaveAttribute("poster", "/cinema/dream.webp");
  await dialog.getByRole("button", { name: /用文字练/ }).click();
  await expect(dialog.locator(".film-reading [lang=en]")).toHaveText(FILMS.dream.before.en);
  await expect(dialog.locator(".film-reading ruby").first()).toBeVisible();
  await dialog.getByRole("button", { name: "显示拼音" }).click();
  await dialog.getByRole("button", { name: "显示英文 EN" }).click();
  await expect(dialog.locator(".film-reading ruby, .film-task [lang=en]")).toHaveCount(0);
  await expect(dialog.locator(".film-task [lang=vi]")).toHaveText(FILMS.dream.guess.vi);
  await dialog.locator(".film-action").click();
  await expect(dialog.locator(".film-reading")).toContainText(FILMS.dream.after.zh);
  await expect(dialog.locator(".film-task")).toContainText(FILMS.dream.role.zh);
  await dialog.locator(".film-action").click();
  await expect(dialog.locator(".film-reading")).toContainText(FILMS.dream.before.zh);
  await expect.poll(() => dialog.evaluate((d) => d.scrollWidth - d.clientWidth)).toBe(0);
  await dialog.locator(".close-dialog").click();
  await expect(entry).toBeFocused();
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(draft);
  expect(writes).toEqual([]);
  expect(videos).toEqual([]);
});

test("短片下载失败自动展示三语图说，网络恢复可回到视频，随时退出", async ({ page }) => {
  const { videos, writes } = await monitor(page, "coach");
  const media = /\/cinema\/[^/]+\.(mp4|webm)$/;
  await page.route(media, (route) => route.abort());
  await page.goto("/topics/embarrassing-story");
  await page.locator(".film-open").click();
  const dialog = page.locator(".film-dialog");
  await dialog.locator(".film-action").click();
  await expect(dialog.locator(".film-reading [role=status]")).toContainText("视频暂时播不了");
  await expect(dialog.locator(".film-task [lang=en]")).toHaveText(FILMS.glasses.guess.en);
  await dialog.locator(".film-action").click();
  await dialog.getByRole("button", { name: /看对白示例/ }).click();
  await expect(dialog.locator(".film-script")).toBeVisible();
  await page.unroute(media);
  await dialog.getByRole("button", { name: /回到视频/ }).click();
  await expect(dialog.locator("video")).toBeVisible();
  await dialog.locator(".film-action").click();
  await expect.poll(() => dialog.locator("video").evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator(".film-open")).toBeFocused();
  expect(videos.length).toBeGreaterThanOrEqual(2);
  expect(writes).toEqual([]);
});

test("服务器整段返回视频时，猜想画面停在剧情中间，续播不倒回开头", async ({ page }) => {
  const { writes } = await monitor(page, "guest");
  const requests: string[] = [];
  await page.route(/\/cinema\/glasses\.(webm|mp4)$/, (route) => {
    requests.push(route.request().headers().range ?? "整段");
    const path = new URL(route.request().url()).pathname;
    return route.fulfill({ status: 200, path: "public" + path });
  });
  await page.goto("/topics/embarrassing-story");
  await page.locator(".film-open").click();
  const video = page.locator(".film-player video");
  const action = page.locator(".film-action");
  await action.click();
  await expect(page.locator(".film-player")).toHaveAttribute("data-step", "guess", { timeout: 12000 });
  await expect(video).toHaveAttribute("src", /^blob:/);
  const stopped = await video.evaluate((v: HTMLVideoElement) => ({ paused: v.paused, time: v.currentTime }));
  expect(stopped.paused).toBe(true);
  expect(stopped.time).toBeGreaterThanOrEqual(CLIPS.glasses.pauseAt - 0.05);
  expect(stopped.time).toBeLessThan(CLIPS.glasses.pauseAt + 0.5);
  await expect(action).toContainText("看后半段");
  await action.click();
  await expect(action).toContainText("暂停");
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThanOrEqual(stopped.time - 0.05);
  await expect(page.locator(".film-player")).toHaveAttribute("data-step", "speak", { timeout: 10000 });
  expect(requests).toEqual(["bytes=0-1"]);
  expect(writes).toEqual([]);
});

test("视频还在下载可以取消、重新加载或关窗，迟到的响应不会播放", async ({ page }) => {
  const { writes } = await monitor(page, "guest");
  const pending: (() => void)[] = [];
  await page.route(/\/cinema\/glasses\.(webm|mp4)$/, async (route) => {
    const path = new URL(route.request().url()).pathname;
    await new Promise<void>((ready) => { pending.push(ready); });
    await route.fulfill({ status: 200, path: "public" + path });
  });
  await page.goto("/topics/embarrassing-story");
  const entry = page.locator(".film-open");
  await entry.press("Enter");
  const action = page.locator(".film-action");
  await action.press("Enter");
  await expect.poll(() => pending.length).toBe(1);
  await expect(action).toContainText("加载中");
  await action.press("Enter");
  await expect(action).toContainText("播放");
  await action.press("Enter");
  await expect.poll(() => pending.length).toBe(2);
  pending[0]!();
  await expect(action).toContainText("加载中");
  await page.keyboard.press("Escape");
  await expect(entry).toBeFocused();
  pending[1]!();
  await entry.press("Enter");
  await expect(action).toContainText("播放");
  await expect(page.locator(".film-player video")).not.toHaveAttribute("src", /.+/);
  expect(await page.locator(".film-player video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  expect(writes).toEqual([]);
});

test.describe("手机触屏重看", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test("重看时立即暂停，回到片头后不会自己续播", async ({ page }) => {
    const { writes } = await monitor(page, "guest");
    await page.route(/\/cinema\/gift\.(webm|mp4)$/, (route) =>
      route.fulfill({ status: 200, path: "public" + new URL(route.request().url()).pathname }));
    await page.goto("/topics/polite-words");
    await page.locator(".film-open").tap();
    const player = page.locator(".film-player");
    const action = player.locator(".film-action");
    const video = player.locator("video");
    await action.tap();
    await expect(player).toHaveAttribute("data-step", "guess", { timeout: 12000 });
    await action.tap();
    await expect(player).toHaveAttribute("data-step", "speak", { timeout: 12000 });
    await player.locator(".film-options button").first().tap();
    await expect(player.locator(".film-script")).toBeVisible();
    await action.tap();
    await expect(action).toContainText("暂停");
    await action.tap();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused && !v.seeking)).toBe(true);

    // WebKit 有时在 seeked 后恢复了跳转前的播放状态，期间用户已经点过暂停。
    const stopped = await video.evaluate(async (v: HTMLVideoElement) => {
      try {
        await v.play();
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
      }
      return v.paused;
    });
    expect(stopped).toBe(true);
    await expect(player).toHaveAttribute("data-step", "watch");
    await expect(action).not.toContainText("暂停");
    await action.tap();
    await expect(action).toContainText("暂停");
    await expect(player).toHaveAttribute("data-step", "guess", { timeout: 10000 });
    expect(await video.evaluate((v: HTMLVideoElement) => Math.round(v.currentTime * 100))).toBe(CLIPS.gift.pauseAt * 100);
    expect(writes).toEqual([]);
  });
});
