import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test("学员能看自己的全部场次和统计，超时只标记，不丢星星或晚数", async ({ page }) => {
  const snap = demoState();
  const mostRecent = snap.sessions[0]!;
  mostRecent.finishedAt = mostRecent.heldOn + "T13:00:01Z";
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/growth");
  await expect(page.locator(".history li")).toHaveCount(44);
  await expect(page.locator(".overview .excluded")).toContainText("1 场");
  await expect(page.locator(".history li").first()).toContainText("未计时长");
  await expect(page.locator(".history li").nth(1)).not.toContainText("未计时长");
  await expect(page.locator(".totals dd").first()).toHaveText("44");
  await expect(page.locator(".totals dd").nth(2)).toHaveText("86");
  await expect(page.locator(".summary-counts")).toContainText("真改了 1 句");
  await expect(page.locator("a[download]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("空数据库的成长页有零值和开聊入口，只有教练能看到导出", async ({ page }) => {
  const snap = {
    ...demoState(), role: "coach", sessions: [], reviews: [], mistakes: [], reviewCount: 0, relapses: [],
  };
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/growth");
  await expect(page.locator(".totals dd")).toHaveText(["0", "0", "0", "0"]);
  await expect(page.locator("main")).not.toContainText(/NaN|undefined/);
  await expect(page.locator("main .empty a[href='/']")).toBeVisible();
  await expect(page.locator("a[download]")).toHaveAttribute("href", "/api/export");
});
