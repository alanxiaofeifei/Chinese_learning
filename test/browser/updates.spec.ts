import { expect, test } from "@playwright/test";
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
