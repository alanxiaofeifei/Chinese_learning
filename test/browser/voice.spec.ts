import { expect, test, type Locator, type Page } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import { demoState } from "../demo-state.mjs";
import type { Snapshot } from "../../shared/types.ts";

// 只替换设备入口，提供无声的麦克风流。录制、封装、上传、D1、R2、按范围播放走真实本地路径。
async function silentMicrophone(page: Page) {
  await page.addInitScript(() => {
    // 保留设备本身，避免 WebKit 回收测试覆写的 stop 方法。另直接核对每条轨道的真实状态。
    const sessions: { ctx: AudioContext; track: MediaStreamTrack }[] = [];
    Object.defineProperty(window, "testTrackStates", { get: () => sessions.map((s) => s.track.readyState) });
    // WebKit 可能在文档加载时替换 mediaDevices 实例，在本页固定整个设备入口。
    const getUserMedia = async () => {
      const ctx = new AudioContext();
      const destination = ctx.createMediaStreamDestination();
      await ctx.resume();
      const root = document.documentElement;
      root.dataset.mics = String(sessions.length + 1);
      root.dataset.device = "live";
      const track = destination.stream.getAudioTracks()[0]!;
      sessions.push({ ctx, track });
      const stop = track.stop.bind(track);
      track.stop = () => {
        stop();
        root.dataset.device = track.readyState;
        void ctx.close();
      };
      return destination.stream;
    };
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia } });
  });
}

async function login(page: Page, role: "coach" | "learner") {
  await page.goto("/");
  await page.locator("#passcode").fill(role + "-local");
  await page.locator(".login button").click();
  await expect(page.locator(".tonight")).toBeVisible();
}

async function play(player: Locator) {
  await expect(player).toBeVisible();
  await player.evaluate(async (el: HTMLAudioElement) => { await el.play(); });
  await expect.poll(() => player.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0);
  await player.evaluate((el: HTMLAudioElement) => el.pause());
}

async function preview(control: Locator, first = false) {
  if (first) {
    await expect(control.locator(".voice-consent [lang=en]")).toContainText("private Cloudflare R2");
    await expect(control.locator(".voice-consent [lang=vi]")).toContainText("Xóa bản ghi");
    await control.getByRole("button", { name: /同意并录音/ }).click();
  }
  await expect(control.getByRole("timer")).toContainText(/0:0[1-9] \/ /, { timeout: 12000 });
  await control.getByRole("button", { name: /停止/ }).click();
  await expect(control.locator(".voice-preview")).toBeVisible();
}

async function save(control: Locator) {
  await control.getByRole("button", { name: /保存录音/ }).click();
  await expect(control.locator(".voice-ok")).toContainText("已保存");
  const player = control.locator(".voice-player audio");
  await play(player);
  return (await player.getAttribute("src"))!;
}

test("睡前作业先同意，在本机试听、断网重试、保存、播放、重录和真删除", async ({ page, browser, baseURL, request }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await silentMicrophone(page);
  await login(page, "learner");
  await page.getByRole("button", { name: "显示英文" }).click();
  await page.getByRole("button", { name: "显示越南语" }).click();
  await page.locator(".learner-recap").click();
  const control = page.getByRole("group", { name: /睡前作业/ });
  const start = control.getByRole("button", { name: "录音 · 0:30", exact: true });
  await start.click();
  await expect(control).toContainText("只有登录的教练和学员");
  await expect(page.locator("html")).not.toHaveAttribute("data-mics");
  await control.getByRole("button", { name: /暂不录音/ }).click();
  await expect(start).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-mics");
  await start.click();
  await preview(control, true);
  await expect(page.locator("html")).toHaveAttribute("data-device", "ended");
  await play(control.locator(".voice-preview"));
  const state = async () => (await (await page.request.get("/api/state")).json()) as Snapshot;
  expect((await state()).recordings).toEqual([]);
  await page.route("**/api/recordings", (r) => r.abort(), { times: 1 });
  await control.getByRole("button", { name: /保存录音/ }).click();
  await expect(control.getByRole("alert")).toContainText("试听还在");
  await expect(control.locator(".voice-preview")).toBeVisible();
  const path = await save(control);
  expect((await request.get(path)).status()).toBe(401);
  const teacher = await browser.newPage({ storageState: test.info().project.use.storageState, baseURL });
  await login(teacher, "coach");
  await teacher.goto(page.url());
  await play(teacher.locator(".recap .voice-player audio").first());
  await expect(teacher.getByRole("group", { name: /睡前作业/ }).locator("button")).toHaveCount(0);
  await teacher.getByRole("button", { name: "修改这场记录" }).click();
  await expect(teacher.locator(".recap-edit")).toContainText("请先由学员删除录音");
  await teacher.close();
  await control.getByRole("button", { name: /重录/ }).click();
  await preview(control);
  expect((await state()).recordings).toHaveLength(1);
  expect(await save(control)).not.toBe(path);
  expect((await page.request.get(path)).status()).toBe(404);
  page.once("dialog", async (d) => { await d.accept(); });
  await control.getByRole("button", { name: /删除录音/ }).click();
  await expect(control.locator(".voice-ok")).toContainText("已从存储中删除");
  expect((await state()).recordings).toEqual([]);
  await start.click();
  await expect(control.getByRole("timer")).toBeVisible();
  await page.locator("nav a[href='/growth']").click();
  await expect(page.locator("html")).toHaveAttribute("data-device", "ended");
});

test("微信内提示系统浏览器，拒绝麦克风后能取消重试", async ({ page }) => {
  const snap = demoState();
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/session/" + snap.sessions[0]!.id);
  const control = page.getByRole("group", { name: /睡前作业/ });
  const start = control.getByRole("button", { name: /录音 · Record/ });
  await page.evaluate(() => { Object.defineProperty(navigator, "userAgent", { configurable: true, value: "MicroMessenger" }); });
  await start.click();
  await expect(control.getByRole("alert")).toContainText("在浏览器打开");
  await expect(control.locator(".voice-consent")).toHaveCount(0);
  await page.evaluate(() => {
    Reflect.deleteProperty(navigator, "userAgent");
    // WebKit 可能在文档加载时替换 mediaDevices 实例，在本页固定整个设备入口。
    const getUserMedia = async () => { throw new DOMException("denied", "NotAllowedError"); };
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia } });
  });
  await start.click();
  await control.getByRole("button", { name: /同意并录音/ }).click();
  await expect(control.getByRole("alert")).toContainText("麦克风权限");
  await expect(start).toBeEnabled();
});

test("教练给原错句和目标句分别录音，学员看答案才可播放对应的示范", async ({ page, browser, baseURL }) => {
  test.setTimeout(60_000);
  await silentMicrophone(page);
  await login(page, "coach");
  const state = async () => (await (await page.request.get("/api/state")).json()) as Snapshot;
  const original = await state();
  const note = original.mistakes.find((m) => m.sessionId?.startsWith("demo-"))!;
  const topic = TOPICS[0]!;
  const phrase = topic.phrases[0]!;
  await page.goto("/topics/" + topic.id);
  await page.getByRole("button", { name: "显示拼音" }).click();
  const target = page.locator("ul.lines li").filter({ hasText: phrase.zh }).locator(".example-audio");
  await target.locator("summary").click();
  await target.getByRole("button", { name: /录音 · Record/ }).click();
  await preview(target, true);
  const sample = await save(target);
  await page.goto("/session/" + note.sessionId);
  const correction = page.locator(".mistakes .mistake").filter({ hasText: note.said }).first().locator(".example-audio");
  await correction.locator("summary").click();
  await correction.getByRole("button", { name: /录音 · Record/ }).click();
  await preview(correction);
  const second = await save(correction);
  expect(second).not.toBe(sample);
  const card = page.locator(".recap .mistakes .mistake").filter({ hasText: note.said }).first();
  await expect(card).toContainText("请先删除示范音");
  await expect(card.getByRole("button", { name: "删除 Delete Xóa", exact: true })).toHaveCount(0);
  await card.getByRole("button", { name: "修改 Edit Sửa", exact: true }).click();
  const form = page.locator(".recap .mistake form");
  await expect(form.getByLabel("地道说法")).toHaveAttribute("readonly", "");
  await expect(form.getByLabel("说明", { exact: false })).toBeEditable();
  await form.getByRole("button", { name: "取消 Cancel Hủy", exact: true }).click();
  const after = await state();
  const learner = await browser.newPage({ storageState: test.info().project.use.storageState, baseURL, viewport: { width: 375, height: 812 }, colorScheme: "dark" });
  await login(learner, "learner");
  const saved = (await (await learner.request.get("/api/state")).json()) as Snapshot;
  expect(saved.recordings).toEqual(after.recordings);
  // 只固定当日到期记录，不改数据库。两个播放器均从真实本地私有桶取文件。
  const due = { ...note, dueOn: saved.today };
  const item = { ...due, id: "target", targetTopicId: topic.id, said: phrase.vi, better: phrase.zh };
  for (const [isTarget, path] of [[false, second], [true, sample]] as const) {
    await learner.route("**/api/state", (route) => route.fulfill({ json: {
      ...saved, reviews: [], relapses: [], mistakes: isTarget ? [] : [due], takeaways: isTarget ? [item] : [],
    } }));
    await learner.goto("/mistakes");
    const deck = learner.locator(".review-card");
    await expect(deck).toBeVisible();
    await expect(deck.locator(".review-said")).toContainText(isTarget ? phrase.vi : note.said);
    await expect(deck.locator(".example-audio, audio")).toHaveCount(0);
    await deck.getByRole("button", { name: "看答案" }).click();
    await deck.getByText("听示范", { exact: false }).click();
    const player = deck.locator("audio");
    await expect(player).toHaveAttribute("src", path);
    await play(player);
    await expect(deck.locator(".voice button")).toHaveCount(0);
    expect(await learner.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await learner.unroute("**/api/state");
  }
  await learner.close();
  for (const path of [second, sample]) {
    expect((await page.request.delete(path, { headers: { Origin: baseURL! } })).status()).toBe(200);
    expect((await page.request.get(path)).status()).toBe(404);
  }
});

test("每月同题录音可并排回听，跨年、隔月仍能选旧录音，不可补录往月", async ({ page }) => {
  test.setTimeout(60_000);
  await silentMicrophone(page);
  await login(page, "learner");
  await page.goto("/growth");
  const pair = page.locator(".recording-pair");
  const current = pair.locator("section").first();
  const earlier = pair.locator("section").last();
  await expect(earlier).toContainText("下个月");
  await current.getByRole("button", { name: /录音 · Record/ }).click();
  await preview(current, true);
  const url = await save(current);
  const state = (await (await page.request.get("/api/state")).json()) as Snapshot;
  const clip = state.recordings!.find((r) => url.endsWith(r.id))!;
  // 切到跨年场景，用相同的本地静音样本测试两个播放器。生产存取边界在接口测试中验证。
  const sample = (month: string) => ({ ...clip, slot: "monthly/" + month, recordedOn: month + "-15" });
  await page.route("**/api/state", (r) => r.fulfill({ json: {
    ...state, today: "2027-01-20", recordings: ["2026-02", "2027-01", "2026-11"].map(sample),
  } }));
  await page.reload();
  await expect(earlier.locator("select")).toHaveValue("2026-11");
  await earlier.locator("select").selectOption("2026-02");
  await expect(earlier.locator(".voice-meta")).toContainText("2026-02-15");
  await expect(current.locator(".voice-meta")).toContainText("2027-01-15");
  await expect(earlier.getByRole("button", { name: /重录/ })).toHaveCount(0);
  await expect(earlier.getByRole("button", { name: /删除录音/ })).toBeVisible();
  let prompt = "";
  page.once("dialog", async (dialog) => {
    prompt = dialog.message();
    await dialog.dismiss();
  });
  await earlier.getByRole("button", { name: /删除录音.*2026-02-15/ }).click();
  expect(prompt).toContain("2026-02-15");
  expect(prompt).toContain("往月不能补录");
  expect(prompt).toContain("Không thể thu lại");
  await play(earlier.locator("audio"));
  await play(current.locator("audio"));
  const oldPlayer = earlier.locator("audio");
  const newPlayer = current.locator("audio");
  await oldPlayer.evaluate(async (a: HTMLAudioElement) => { a.playbackRate = 0.5; await a.play(); });
  const at = await oldPlayer.evaluate((a: HTMLAudioElement) => a.currentTime);
  await newPlayer.evaluate(async (a: HTMLAudioElement) => { await a.play(); });
  await expect.poll(() => oldPlayer.evaluate((a: HTMLAudioElement) => a.paused)).toBe(true);
  expect(await oldPlayer.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThanOrEqual(at);
  await newPlayer.evaluate((a: HTMLAudioElement) => a.pause());
  const first = (await current.boundingBox())!;
  const second = (await earlier.boundingBox())!;
  expect(first.x + first.width).toBeLessThanOrEqual(second.x);
  await page.setViewportSize({ width: 360, height: 780 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.unroute("**/api/state");
  await page.reload();
  page.once("dialog", async (d) => { await d.accept(); });
  await current.getByRole("button", { name: /删除录音/ }).click();
  await expect(current.locator(".voice-ok")).toContainText("已从存储中删除");
  expect((await page.request.get(url)).status()).toBe(404);
});

test("课中点新手指引立即停麦，关闭后仍在同一堂课，未上传录音", async ({ page }) => {
  await silentMicrophone(page);
  const snap = demoState();
  let uploads = 0;
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/recordings", (r) => { uploads++; return r.abort(); });
  const path = "/session/" + snap.sessions[0]!.id;
  await page.goto(path);
  const control = page.getByRole("group", { name: /睡前作业/ });
  await control.getByRole("button", { name: /录音 · Record/ }).click();
  await control.getByRole("button", { name: /同意并录音/ }).click();
  await expect(control.getByRole("timer")).toBeVisible();
  await page.locator(".guide-launch").click();
  await expect(page.locator(".guide-modal")).toBeVisible();
  expect(await page.evaluate(() => Reflect.get(window, "testTrackStates"))).toEqual(["ended"]);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(path);
  await expect(control).toBeVisible();
  expect(uploads).toBe(0);
});

test("切页时立即停麦，即使下一个页面还没下载完", async ({ page }) => {
  await silentMicrophone(page);
  const snap = demoState();
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  const loading = Promise.withResolvers<void>();
  const resume = Promise.withResolvers<void>();
  await page.route((url) => url.pathname.endsWith("/GrowthPage.tsx"), async (route) => {
    loading.resolve();
    await resume.promise;
    await route.continue();
  });
  await page.goto("/session/" + snap.sessions[0]!.id);
  const control = page.getByRole("group", { name: /睡前作业/ });
  await control.getByRole("button", { name: /录音 · Record/ }).click();
  await control.getByRole("button", { name: /同意并录音/ }).click();
  await expect(control.getByRole("timer")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-device", "live");
  try {
    await page.locator("nav a[href='/growth']").click();
    await loading.promise;
    await expect(page.locator("html")).toHaveAttribute("data-device", "ended");
    await expect(page.locator(".overview")).toHaveCount(0);
  } finally {
    resume.resolve();
  }
  await expect(page.locator(".overview")).toBeVisible();
});

test("离开时还在等授权，晚到的设备会关闭，重新录音再后退也会停麦", async ({ page }) => {
  await silentMicrophone(page);
  const snap = demoState();
  let uploads = 0;
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/recordings", (r) => { uploads++; return r.abort(); });
  await page.goto("/growth");
  const current = page.locator(".monthly-voice");
  const start = current.getByRole("button", { name: /录音 · Record/ });
  await start.click();
  await page.evaluate(() => {
    const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (constraints) => {
      navigator.mediaDevices.getUserMedia = original;
      const stream = await original(constraints);
      await new Promise<void>((resolve) => window.addEventListener("demo-grant", () => resolve(), { once: true }));
      return stream;
    };
  });
  await current.getByRole("button", { name: /同意并录音/ }).click();
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-device", "live");
  await expect(current).toContainText("正在打开麦克风");
  await page.evaluate(() => {
    window.dispatchEvent(new Event("pagehide"));
    window.dispatchEvent(new Event("demo-grant"));
  });
  await expect(root).toHaveAttribute("data-device", "ended");
  await expect(current.locator(".voice-preview")).toHaveCount(0);
  await page.evaluate(() => history.pushState(history.state, "", "#demo"));
  await start.click();
  await expect(current.getByRole("timer")).toBeVisible();
  await expect(root).toHaveAttribute("data-device", "live");
  await page.evaluate(() => history.back());
  await expect(page).toHaveURL(/\/growth$/);
  await expect(root).toHaveAttribute("data-device", "ended");
  const devices = () => page.evaluate(() => Reflect.get(window, "testTrackStates"));
  expect(await devices()).toEqual(["ended", "ended"]);
  // 超过四分之一秒会保留本地试听，较短的片段直接回到录音按钮。
  await current.getByRole("button", { name: /录音 · Record|重录 · Redo/ }).click();
  await expect(current.getByRole("timer")).toBeVisible();
  expect(await devices()).toEqual(["ended", "ended", "live"]);
  await page.evaluate(() => history.replaceState(history.state, "", "#previous"));
  await expect(root).toHaveAttribute("data-device", "ended");
  expect(await devices()).toEqual(["ended", "ended", "ended"]);
  expect(uploads).toBe(0);
});

test("教练从预习给开场问题录音，学员在跟读本课逐句听", async ({ page, browser, baseURL }) => {
  await silentMicrophone(page);
  await login(page, "coach");
  await page.goto("/topics/lobby-greeting");
  await page.locator(".shadow-entry").click();
  await expect(page).toHaveURL(/shadow\/lesson\/lobby-greeting$/);
  await page.locator(".shadow-play").first().click();
  const control = page.locator(".shadow-dialog .voice");
  await control.getByRole("button", { name: /录音 ·/ }).click();
  await preview(control, true);
  const first = await save(control);
  await page.locator(".shadow-dialog .close-dialog").click();
  const learner = await browser.newPage({ storageState: test.info().project.use.storageState, baseURL });
  try {
    await login(learner, "learner");
    await learner.goto("/topics/lobby-greeting");
    await learner.locator("ol.lines .example-audio summary").first().click();
    await expect(learner.locator("ol.lines .example-audio audio").first()).toHaveAttribute("src", first);
    await learner.locator(".shadow-entry").click();
    await learner.locator(".shadow-play").first().click();
    await expect(learner.locator(".shadow-desk audio")).toHaveAttribute("src", first);
    await expect(learner.locator(".shadow-grid")).toHaveAttribute("data-stage", "ended");
    await learner.locator(".shadow-play").nth(1).click();
    await expect(learner.locator(".shadow-dialog")).toContainText("教练可以在这里添加示范");
    await expect(learner.locator(".shadow-dialog .voice")).toHaveCount(0);
  } finally { await learner.close(); }
});
