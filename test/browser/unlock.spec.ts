import { expect, test } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import { expectMotion, observeMotion } from "./motion.ts";

test("亮三扇不同的普通窗才开门，首次看见才播放，刷新不重播", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await observeMotion(page);
  const sample = (index: number) => ({
    id: String(index), topicId: TOPICS[index]!.id, heldOn: "2026-09-10",
    startedAt: "2026-09-10T11:00:00Z", finishedAt: "2026-09-10T11:30:00Z",
    phrasesUsed: [], reviewsCleared: false, feedback: "",
  });
  const sessions = [sample(0), sample(1), { ...sample(1), id: "duplicate" }];
  await page.route("**/api/state", (r) => r.fulfill({
    json: { role: "learner", sessions, today: "2026-09-10", reviewCount: 0, mistakes: [], reviews: [], relapses: [], removed: [] },
  }));
  await page.goto("/topics");
  const target = page.locator(".window.boss").last();
  await expect(page.locator(".site-footer")).toBeVisible();
  await target.scrollIntoViewIfNeeded();
  await expect(target).toHaveClass(/locked/);
  await expect(target.locator(".door")).toHaveCount(0);
  const before = await target.boundingBox();
  sessions.push(sample(2));
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await expect(target).not.toHaveClass(/locked/);
  await expect(target).toContainText("已解锁");
  await expectMotion(page, "door-open");
  expect(await target.boundingBox()).toEqual(before);
  await expect(target.locator(".door")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("door:learner:1"))).toBe("open");
  await target.click();
  await expect(page.locator(".topic")).toBeVisible();
  await page.goto("/topics");
  await expect(page.locator(".site-footer")).toBeVisible();
  await target.scrollIntoViewIfNeeded();
  await expect(target).not.toHaveClass(/locked/);
  await expect(target.locator(".door")).toHaveCount(0);
  expect(await page.locator("html").getAttribute("data-animations") || "").not.toContain("door-open");
});
