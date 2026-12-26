import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test("入口和页面只取一次首屏数据，刷新重新读取", async ({ page }) => {
  const snap = demoState();
  const headers = { "Cache-Control": "private, no-store" };
  let requests = 0;
  let dictionary = 0;
  await page.route(/\/src\/pinyin\.ts\b|\/assets\/pinyin-/, (route) => {
    dictionary++;
    return route.abort();
  });
  await page.route("**/api/state", (route) => {
    requests++;
    return route.fulfill({ headers, json: snap });
  });
  await page.goto("/");
  await expect(page.locator(".tonight-topic")).toBeVisible();
  const readings = page.locator(".tonight-topic h1 ruby");
  await expect(readings.first()).toBeVisible();
  const pinyin = page.getByRole("button", { name: "显示拼音" });
  await pinyin.click();
  await expect(readings).toHaveCount(0);
  await pinyin.click();
  await expect(readings.first()).toBeVisible();
  expect(requests).toBe(1);
  expect(await page.evaluate(() => "firstStateRequest" in window)).toBe(false);
  snap.role = "coach";
  await page.reload();
  await expect(page.locator(".prep")).toBeVisible();
  await expect(readings.first()).toBeVisible();
  expect(dictionary).toBe(0);
  expect(requests).toBe(2);
});

test("首屏断网后可以重试，不停留在加载提示中", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  let attempts = 0;
  let navigations = 0;
  page.on("request", (req) => { if (req.isNavigationRequest()) navigations++; });
  await page.route("**/api/state", (route) => ++attempts <= 2 ? route.abort() : route.fulfill({ json: demoState() }));
  await page.goto("/");
  const alert = page.getByRole("alert");
  await expect(alert).toContainText("网络断了");
  await expect(alert).toContainText("Check your connection");
  await expect(alert).toContainText("Kiểm tra kết nối");
  const retry = alert.getByRole("button", { name: /重试.*Retry.*Thử lại/ });
  await expect(retry).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await retry.click();
  await expect.poll(() => attempts).toBe(2);
  await expect(alert).toContainText("网络断了");
  await retry.press("Enter");
  await expect(page.locator(".tonight-topic")).toBeVisible();
  await expect(alert).toHaveCount(0);
  expect(attempts).toBe(3);
  expect(navigations).toBe(1);
});

test("首屏数据先到时，第一次绘制导航就能看到今晚，仍清理过期草稿", async ({ page }) => {
  const ready = Promise.withResolvers<void>();
  await page.addInitScript(() => {
    localStorage.setItem("lesson:learner:old", "{}");
    const obs = new MutationObserver(() => {
      if (!document.querySelector("nav")) return;
      document.documentElement.dataset.firstView = document.querySelector(".tonight h1") ? "tonight" : "loading";
      obs.disconnect();
    });
    obs.observe(document, { childList: true, subtree: true });
  });
  await page.route("**/api/state", (r) => r.fulfill({ json: demoState() }));
  page.on("requestfinished", (req) => {
    if (req.url().endsWith("/api/state")) ready.resolve();
  });
  await page.route("**/src/main.tsx*", async (route) => {
    await ready.promise;
    await route.continue();
  });
  await page.goto("/");
  await expect(page.locator(".tonight h1")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-first-view", "tonight");
  expect(await page.evaluate(() => localStorage.getItem("lesson:learner:old"))).toBeNull();
  expect(await page.evaluate(() => "firstStateRequest" in window)).toBe(false);
});

test("首屏数据还没传完，也能先看公开话题，返回后显示本次身份", async ({ page }) => {
  const allow = Promise.withResolvers<void>();
  let calls = 0;
  await page.route("**/api/state", async (route) => {
    calls++;
    await allow.promise;
    await route.fulfill({ json: { ...demoState(), role: "coach" } });
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("status")).toContainText("正在加载");
  await page.locator('nav a[href="/topics"]').click();
  await expect(page.locator(".building")).toBeVisible();
  await expect(page.locator("nav a[href='/updates']")).toHaveCount(0);
  allow.resolve();
  await expect(page.locator("nav a[href='/updates']")).toBeVisible();
  await page.locator('nav a[href="/"]').click();
  await expect(page.locator(".prep")).toBeVisible();
  expect(await page.evaluate(() => "firstStateRequest" in window)).toBe(false);
  expect(calls).toBe(1);
});

test("晚六点半在小屏登录页三种语言逐一切换，标签页和站名一致", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/api/state", (r) => r.fulfill({ status: 401, json: {} }));
  await page.goto("/");
  await expect(page).toHaveTitle("六点半开聊");
  await expect(page.locator(".wordmark")).toHaveText("六点半开聊");
  await expect(page.locator(".welcome h1")).toContainText("晚上六点半");
  const choices = page.locator(".welcome-languages");
  await expect(choices.locator("button[aria-pressed=true]")).toHaveText("中文");
  await expect(page.locator(".welcome [lang=en],.welcome [lang=vi]")).toHaveCount(0);
  await choices.getByRole("button", { name: "English" }).click();
  await expect(page.locator('.landing[lang="en"] .lead')).toContainText("6:30 pm");
  await expect(page.locator(".wordmark")).toHaveText("Chat at 6:30");
  await expect(page).toHaveTitle("Chat at 6:30");
  await expect(page.locator(".welcome [lang=vi]")).toHaveCount(0);
  await choices.getByRole("button", { name: "Tiếng Việt" }).click();
  await expect(page.locator('.landing[lang="vi"] .lead')).toContainText("6 giờ rưỡi tối");
  await expect(page.locator(".wordmark")).toHaveText("Hẹn lúc 6 rưỡi");
  await expect(page).toHaveTitle("Hẹn lúc 6 rưỡi");
  await expect(choices.locator("button[aria-pressed=true]")).toHaveText("Tiếng Việt");
  await expect(page.locator('.welcome [lang="en"]')).toHaveCount(0);
  await expect(page.locator(".login button")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("教练平板上站名和语言开关在同一行，学员和教练的一周小结同名", async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 840 });
  const snap = demoState();
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/backup-status", (r) => r.fulfill({ json: { monday: "2026-09-07", retained: 1 } }));
  for (const role of ["coach", "learner"] as const) {
    snap.role = role;
    await page.goto("/growth#weekly-summary");
    await page.locator("#weekly-summary").press("Enter");
    await expect(page.locator(".week-note footer")).toHaveText("六点半开聊");
    const home = page.getByRole("link", { name: "六点半开聊", exact: true });
    await expect(home).toHaveAttribute("href", "/");
    const mark = await home.boundingBox();
    const toggles = await page.locator(".site-header .toggles").boundingBox();
    expect(mark && toggles && mark.y < toggles.y + toggles.height && toggles.y < mark.y + mark.height).toBe(true);
    await home.click();
    await expect(page.locator(".tonight")).toBeVisible();
    await expect(page).toHaveTitle("六点半开聊");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
