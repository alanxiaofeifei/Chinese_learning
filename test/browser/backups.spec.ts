import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test("教练在成长页核对周备份，过期提示；学员不发起请求", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.emulateMedia({ colorScheme: "dark" });
  const snap = { ...demoState("2026-09-10"), role: "coach" };
  let checks = 0;
  let monday: string | null = "2026-09-07";
  await page.route("**/api/state", (route) => route.fulfill({ json: snap }));
  await page.route("**/api/backup-status", (route) => {
    checks++;
    return route.fulfill({ json: monday ? { monday, retained: 12 } : null });
  });
  await page.goto("/growth");
  const note = page.locator(".backup-note");
  await expect(note).toContainText("2026-09-07");
  await expect(note).toContainText("12 / 12");
  await expect(note.locator("a")).toHaveCount(0);
  monday = "2026-08-31";
  await page.reload();
  await expect(note.locator("a")).toContainText("备份任务");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await note.locator("a").evaluate((a) => a.getClientRects().length)).toBe(1);
  monday = null;
  await page.reload();
  await expect(note).toContainText("暂未确认");
  await expect(note).not.toContainText("2026-08-31");
  await expect(note.locator("a")).toHaveAttribute("href", /weekly\.yml$/);
  const byCoach = checks;
  expect(byCoach).toBeGreaterThanOrEqual(3);
  snap.role = "learner";
  await page.reload();
  await expect(page.locator(".overview")).toBeVisible();
  await expect(note).toHaveCount(0);
  expect(checks).toBe(byCoach);
});
