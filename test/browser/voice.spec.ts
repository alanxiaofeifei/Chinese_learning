import { expect, test, type Locator, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import type { Snapshot } from "../../shared/types.ts";

// 只替换设备入口，提供无声的麦克风流。录制、封装、上传、D1、R2、按范围播放走真实本地路径。
async function silentMicrophone(page: Page) {
  await page.addInitScript(() => {
    const sessions: AudioContext[] = [];
    // WebKit 可能在文档加载时替换 mediaDevices 实例，在本页固定整个设备入口。
    const getUserMedia = async () => {
      const ctx = new AudioContext();
      sessions.push(ctx);
      const destination = ctx.createMediaStreamDestination();
      await ctx.resume();
      const root = document.documentElement;
      root.dataset.mics = String(sessions.length);
      root.dataset.device = "live";
      const track = destination.stream.getAudioTracks()[0]!;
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
  const control = page.locator(".recap .voice").first();
  const start = control.getByRole("button", { name: /录音 · Record/ });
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
  const teacher = await browser.newPage({ baseURL });
  await login(teacher, "coach");
  await teacher.goto(page.url());
  await play(teacher.locator(".recap .voice-player audio").first());
  await expect(teacher.locator(".recap .voice").first().locator("button")).toHaveCount(0);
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
  const control = page.locator(".recap .voice").first();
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
