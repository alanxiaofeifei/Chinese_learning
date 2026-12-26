import { expect, test, type Page } from "@playwright/test";
import type { Snapshot } from "../../shared/types.ts";
import { isDue } from "../../shared/review.ts";

async function login(page: Page, role: "coach" | "learner") {
  await page.goto("/");
  await page.locator("#passcode").fill(role + "-local");
  await page.locator(".login button").click();
  await expect(page.locator(".tonight")).toBeVisible();
}

const read = async (p: Page): Promise<Snapshot> => (await p.request.get("/api/state")).json();

async function review(p: Page) {
  const before = await read(p);
  await p.getByRole("button", { name: "看答案" }).click();
  await expect(p.locator(".review-better")).toBeVisible();
  await p.locator(".ratings .good").click();
  await expect.poll(async () => (await read(p)).reviewCount).toBe(before.reviewCount + 1);
  await expect(p.locator(".ratings")).not.toBeVisible();
}

test("手机学员复习、不能修改记录，教练走完四步，学员读到回顾", async ({ page, browser, baseURL }) => {
  test.setTimeout(60_000);
  await login(page, "coach");
  const phone = await browser.newPage({ baseURL, storageState: test.info().project.use.storageState, reducedMotion: test.info().project.use.reducedMotion, viewport: { width: 390, height: 844 }, colorScheme: "dark" });
  await login(phone, "learner");
  await expect(phone.locator(".quick-note, a[href='/updates']")).toHaveCount(0);
  await phone.locator("nav a[href='/mistakes']").click();
  await expect(phone.locator(".mistake-actions")).toHaveCount(0);
  await review(phone);
  await phone.locator(".undo button").click();
  await expect(phone.locator(".undo")).toHaveCount(0);
  await review(phone);
  expect((await phone.request.get("/api/export")).status()).toBe(403);
  const state = await read(phone);
  expect(state.reviews[0]?.ratedBy).toBe("learner");
  expect(state.mistakes.filter((m) => isDue(m.dueOn, state.today))).toHaveLength(2);
  const id = state.mistakes[0]!.id;
  const denied = await Promise.all([
    phone.request.post("/api/sessions", { data: { topicId: "how-was-today" } }),
    phone.request.post("/api/mistakes", { data: { said: "示例" } }),
    phone.request.delete("/api/mistakes/" + id),
    phone.request.put("/api/mistakes/" + id, { data: { note: "不应保存" } }),
  ]);
  for (const res of denied) expect(res.status()).toBe(403);
  await page.locator(".tonight-topic .primary").click();
  await expect(page.locator(".live")).toBeVisible();
  const url = page.url();
  await phone.goto(url);
  await phone.locator(".steps button").nth(1).click();
  await expect(phone.locator(".phrase-checks input").first()).toBeDisabled();
  await expect(phone.locator(".notes")).toHaveCount(0);
  const active = (await read(phone)).sessions.find((s) => !s.finishedAt)!;
  const path = "/api/sessions/" + active.id;
  expect((await phone.request.patch(path, { data: { phrasesUsed: [] } })).status()).toBe(403);
  expect((await phone.request.post(path + "/finish", { data: {} })).status()).toBe(403);
  expect((await phone.request.delete(path)).status()).toBe(403);

  const board = page.locator(".blackboard textarea");
  const notes = "先说地点，再说动作。\n我在家看电影。";
  await board.fill(notes);
  await expect(page.locator(".board-bar")).toContainText("已保存");
  await expect(phone.locator(".board-reading ruby").first()).toBeVisible();
  await phone.getByRole("button", { name: "显示拼音" }).click();
  await expect(phone.locator(".board-reading")).toHaveText(notes);
  await expect(phone.locator(".blackboard textarea")).toHaveCount(0);
  await expect(phone.locator(".board-reading")).toHaveAttribute("aria-readonly", "true");
  await review(page);
  await review(page);
  await expect(page.locator(".live-main > .empty")).toBeVisible();
  await page.locator(".steps button").nth(1).click();
  await page.getByText("下一个问题", { exact: true }).click();
  for (const box of (await page.locator(".phrase-checks input").all()).slice(0, 3)) await box.check();
  // 两个独立浏览器上下文，手机不刷新也能收到教练的勾选和收工结果。
  await expect(phone.locator(".phrase-checks input:checked")).toHaveCount(3);
  await expect(phone.locator(".star-earned")).toBeVisible();
  await phone.locator(".steps button").last().click();
  await expect(phone.locator(".learner-progress")).toContainText("地道星到手");
  await page.locator(".notes").getByLabel("原话 Original Câu gốc", { exact: true }).fill("我看电影在家。");
  await page.locator(".notes").getByLabel("地道说法 Correction Cách nói tự nhiên", { exact: true }).fill("我在家看电影。");
  await page.locator(".notes button[type='submit']").click();
  await expect(page.locator(".notes h2")).toContainText("今晚 1 句");
  await page.locator(".steps button").nth(2).click();
  await expect(page.locator(".live-main .mistakes .said")).toContainText("我看电影在家。");
  await page.locator(".steps button").last().click();
  await page.getByText("偶尔要猜", { exact: true }).click();
  await expect(phone.locator(".takeaways")).toHaveCount(0);
  const choices = page.locator(".takeaways input");
  for (let i = 0; i < 3; i++) await choices.nth(i).check();
  await expect(choices.nth(3)).toBeDisabled();
  await page.reload();
  await expect(page.locator(".takeaways input:checked")).toHaveCount(3);
  await expect(board).toHaveValue(notes);
  await page.locator("#feedback").fill("例子讲得真清楚。下次注意：先说地点。");
  const full = notes + "\n换个地方再说一遍。";
  await board.fill(full);
  await page.getByText("收工，看星星", { exact: true }).click();
  await expect(page.locator(".star-list li.on")).toHaveCount(3);
  await expect(phone.locator(".star-list li.on")).toHaveCount(3);
  await expect(phone.locator(".recap")).toContainText("先说地点");
  await expect(phone.locator(".star-list")).toBeInViewport();
  await expect(phone.locator(".recap-takeaways li")).toHaveCount(3);
  const finished = await read(phone);
  expect(finished.takeaways).toHaveLength(3);
  expect(finished.mistakes).toHaveLength(state.mistakes.length + 1);
  await phone.reload();
  await expect(phone.locator(".recap")).toContainText("先说地点");
  await expect(phone.locator(".recap")).toContainText("偶尔要猜");
  await expect(phone.locator(".recap textarea, .recap .mistake-actions")).toHaveCount(0);
  await expect(phone.locator("#board .board-reading")).toHaveText(full);
  await phone.goto("/");
  await phone.locator(".board-link").click();
  await expect(phone.locator("#board")).toBeInViewport();
  await expect(phone.locator("#board .board-reading")).toHaveText(full);
  await phone.locator("nav a[href='/mistakes']").click();
  await phone.locator(".board-history a").first().click();
  await expect(phone.locator("#board .board-reading")).toHaveText(full);
  await page.getByRole("button", { name: "修改这场记录" }).click();
  await page.locator("#recap-feedback").fill("地点和时间都讲清楚了。");
  await page.getByText("几乎不用猜", { exact: true }).click();
  await page.locator(".recap-edit .phrase-checks input").nth(3).check();
  await page.getByRole("button", { name: "保存修改" }).click();
  await expect(page.locator(".recap blockquote")).toHaveText("地点和时间都讲清楚了。");
  await page.getByRole("button", { name: "修改这场记录" }).click();
  await page.getByRole("button", { name: "删除误开的场次" }).click();
  await expect(page.getByRole("dialog")).toContainText("地道星");
  await expect(page.getByRole("dialog")).toContainText("课堂板书");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator(".recap")).toBeVisible();
  await page.getByRole("button", { name: "删除误开的场次" }).click();
  await page.getByRole("button", { name: "确认删除这场" }).click();
  await expect(page.locator(".history")).toBeVisible();
  const final = await read(page);
  expect(final.sessions.some((s) => s.id === active.id)).toBe(false);
  expect(final.mistakes.find((m) => m.said === "我看电影在家。")?.sessionId).toBeNull();
  await phone.close();
});
