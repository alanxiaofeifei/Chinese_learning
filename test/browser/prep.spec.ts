import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import { topicById } from "../../content/index.ts";

test("教练一屏看到到期、复发、近期例句、下次注意和没用过的句子，学员看不到备课卡", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const snap = demoState();
  snap.role = "coach";
  const last = snap.sessions[0]!;
  const topic = topicById.get(last.topicId)!;
  const missed = topic.phrases.filter(({ zh }) => !last.phrasesUsed.includes(zh));
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/");
  const card = page.locator(".prep");
  await expect(card).toContainText("句到期");
  await expect(card).toContainText("我没去过。");
  await expect(card).toContainText("先说时间和地点");
  await expect(card).toContainText("语序");
  await expect(card).toContainText("量词");
  await expect(card).toContainText("667 分钟");
  for (const phrase of missed) await expect(card).toContainText(phrase.zh);
  await expect(card).not.toContainText(last.phrasesUsed[0]!);
  await expect(card).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".tonight-topic .primary")).toBeInViewport();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".prep-jump").click();
  await expect(card).toBeInViewport({ ratio: 1 });
  snap.role = "learner";
  await page.reload();
  await expect(page.locator(".tonight")).toBeVisible();
  await expect(card).toHaveCount(0);
  await expect(page.locator(".tonight-side")).toContainText("上次的反馈");
});

test("只有备课才请求目标句，取不到也能回到上一课", async ({ page }) => {
  const snap = demoState();
  snap.role = "learner";
  let attempts = 0;
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route(/\/(?:src\/prepPhrases\.ts\b|assets\/prepPhrases-)/, (r) => {
    attempts++;
    return r.abort("failed");
  });
  await page.goto("/");
  await expect(page.locator(".tonight-side")).toContainText("上次的反馈");
  expect(attempts).toBe(0);
  snap.role = "coach";
  await page.reload();
  const jump = page.locator(".prep").getByRole("link", { name: /去上次的话题看目标句/ });
  await expect(jump).toBeVisible();
  expect(attempts).toBeGreaterThan(0);
  await jump.click();
  await expect(page).toHaveURL(new RegExp("/topics/" + snap.sessions[0]!.topicId + "$"));
  await expect(page.locator(".topic-copy")).toBeVisible();
});
