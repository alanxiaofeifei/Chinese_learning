import { expect, test } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";

test("学员留在今晚页，旧的勾选请求不能覆盖收工结果", async ({ page }) => {
  const topic = TOPICS[0]!;
  const lesson = {
    id: "classroom", topicId: topic.id, startedAt: "2026-09-10T11:00:00Z", heldOn: "2026-09-10",
    finishedAt: null as string | null, feedback: "", guess: null, phrasesUsed: [], reviewsCleared: false,
  };
  await page.route("**/api/state", (r) => r.fulfill({ json: {
    today: lesson.heldOn, role: "learner", timeZone: "Asia/Ho_Chi_Minh",
    sessions: [lesson], reviews: [], reviewCount: 0, removed: [], relapses: [], mistakes: [],
  } }));
  const hold = Promise.withResolvers<void>();
  await page.route("**/api/sessions/classroom/live", async (r) => {
    await hold.promise;
    await r.fulfill({ json: { phrasesUsed: [topic.phrases[0]!.zh] } });
  });
  await page.goto("/");
  await expect(page.locator(".learner-progress")).toContainText("0 句");
  await page.waitForRequest("**/api/sessions/classroom/live");
  lesson.finishedAt = "2026-09-10T11:50:00Z";
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await expect(page.locator(".learner-recap")).toBeVisible();
  const response = page.waitForResponse("**/api/sessions/classroom/live");
  hold.resolve();
  await response;
  await page.locator(".learner-recap").click();
  await expect(page.locator(".learner-progress")).toHaveCount(0);
  await expect(page.locator(".recap .star-list li.on")).toHaveCount(1);
});
