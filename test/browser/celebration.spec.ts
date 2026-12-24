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
    // 记录保留所有轮次。跳过时徽章可能已经出现，不能拿它和下一轮的星星比较。
    const events = async (): Promise<string[]> =>
      JSON.parse((await page.locator("html").getAttribute("data-animations"))!);
    const order = ["star-in", "star-in", "star-in", "medal-in", "window-on"];
    let start = 0;
    for (const stopAt of ["star-in", "medal-in"]) {
      await expect.poll(async () => (await events()).slice(start), { intervals: [50, 100] }).toContain(stopAt);
      await expect(toggle).toHaveAccessibleName(/跳过/);
      await toggle.click();
      await expect(toggle).toHaveAccessibleName(/重看/);
      await expect(panel).not.toHaveClass(/playing/);
      const trace = await events();
      const played = trace.slice(start).filter((name) => order.includes(name));
      expect(played).toContain(stopAt);
      expect(played).toEqual(order.slice(0, played.length));
      expect(finished).toBe(1);
      start = trace.length;
      await toggle.click();
      await expect(toggle).toHaveAccessibleName(/跳过/);
    }
    await expect(toggle).toHaveAccessibleName(/重看/);
    const list = (await events()).slice(start);
    expect(list.filter((name) => order.includes(name))).toEqual(order);
    expect(list.filter((name) => name === "window-pulse")).toHaveLength(1);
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
