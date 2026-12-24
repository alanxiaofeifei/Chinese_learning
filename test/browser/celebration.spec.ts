import { expect, test } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import { observeMotion, expectMotion } from "./motion.ts";

test("收工依次亮星、拿新徽章、亮窗。跳过和重看不重复收工", async ({ page }) => {
  await observeMotion(page);
  const topic = TOPICS[0]!;
  let finished = 0;
  await page.route("**/api/state", (r) => r.fulfill({
    json: { role: "coach", mistakes: [], reviewCount: 0, reviews: [], relapses: [], removed: [], today: "2026-09-10",
      sessions: [{
        id: "demo", topicId: topic.id, heldOn: "2026-09-10", startedAt: "2026-09-10T11:00:00Z",
        finishedAt: finished ? "2026-09-10T11:53:00Z" : null, guess: null,
        phrasesUsed: topic.phrases.slice(0, 3).map((p) => p.zh), reviewsCleared: true, feedback: "",
      }] },
  }));
  await page.route("**/api/sessions/demo/finish", (r) => {
    finished++;
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/session/demo");
  await page.locator(".steps button").last().click();
  await page.locator(".finish .primary").click();
  const panel = page.locator(".celebration");
  const toggle = page.locator(".celebrate-toggle");
  await expect(panel.locator(".star-list .on")).toHaveCount(3);
  await expect(panel.locator(".new-badges")).toContainText("第一盏灯");
  await expect(panel.locator(".night-view")).toContainText(topic.title.zh);
  await expect(panel.locator(".tonight-light")).toHaveCount(1);
  await expectMotion(page, "star-in");
  if (test.info().project.use.reducedMotion === "reduce") {
    await expect(toggle).toBeHidden();
    expect(await panel.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  } else {
    await expect(toggle).toHaveAccessibleName(/跳过/);
    await toggle.click();
    await expect(toggle).toHaveAccessibleName(/重看/);
    await expect(panel).not.toHaveClass(/playing/);
    await toggle.click();
    await expect(toggle).toHaveAccessibleName(/跳过/);
    await expect(toggle).toHaveAccessibleName(/重看/);
    const list: string[] = JSON.parse((await page.locator("html").getAttribute("data-animations"))!);
    expect(list.lastIndexOf("star-in")).toBeLessThan(list.indexOf("medal-in"));
    expect(list.indexOf("medal-in")).toBeGreaterThan(-1);
    expect(list.indexOf("window-on")).toBeGreaterThan(list.indexOf("medal-in"));
  }
  await expect(panel.locator(".tonight-light")).toHaveCSS("opacity", "1");
  expect(finished).toBe(1);
  await page.reload();
  await expect(panel).toBeVisible();
  await expect(panel).not.toHaveClass(/playing/);
});

test("回看只有开口星的一晚，没有新徽章，不提前亮未来的窗", async ({ page }) => {
  const sessions = [0, 1, 2].map((i) => {
    const date = "2026-09-0" + (i + 1);
    return {
      id: String(i), topicId: TOPICS[i]!.id, heldOn: date,
      startedAt: date + "T11:00:00Z", finishedAt: date + "T11:55:00Z",
      phrasesUsed: [], reviewsCleared: false, guess: null, feedback: "",
    };
  });
  await page.route("**/api/state", (r) => r.fulfill({
    json: { role: "learner", sessions, mistakes: [], reviews: [], relapses: [], removed: [], today: "2026-09-03" },
  }));
  await page.goto("/session/1");
  await expect(page.locator(".star-list .on")).toHaveCount(1);
  await expect(page.locator(".new-badges")).toHaveCount(0);
  await expect(page.locator(".night-view .lit-window")).toHaveCount(2);
  await expect(page.locator(".night-view .tonight-light")).toHaveCount(1);
  await expect(page.locator(".celebration")).not.toHaveClass(/playing/);
  await page.locator(".star-guide summary").click();
  await expect(page.locator(".star-guide")).toContainText("Ôn hết phần hôm nay");
});
