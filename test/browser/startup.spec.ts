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
