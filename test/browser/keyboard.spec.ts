import { expect, test, type Locator, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import type { Session } from "../../shared/types.ts";

// 不调用 click、focus 或 fill。遇到不可聚焦的按钮，走完整页后失败。
async function reach(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  for (let i = 0; i < 75; i++) {
    if (await target.evaluate((node) => node === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  await expect(target).toBeFocused();
}

test("仅键盘走完整堂课，读出星星和图表摘要", async ({ page }) => {
  test.setTimeout(75_000);
  const snap = demoState();
  snap.role = "coach";
  const note = { ...snap.mistakes[0]!, sessionId: null, dueOn: snap.today };
  snap.mistakes = [note];
  snap.reviews = [];
  snap.relapses = [];
  snap.sessions = [];
  snap.reviewCount = 0;
  const active: Session = {
    id: "keyboard", heldOn: snap.today, topicId: "", startedAt: "2026-09-10T11:00:00Z", finishedAt: null,
    guess: null, feedback: "", phrasesUsed: [], reviewsCleared: false,
  };
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/sessions", (r) => {
    active.topicId = r.request().postDataJSON().topicId;
    snap.sessions = [active];
    return r.fulfill({ json: { id: active.id } });
  });
  await page.route("**/api/mistakes/*/review", (r) => {
    note.dueOn = "2026-09-13";
    active.reviewsCleared = true;
    return r.fulfill({ json: { ok: true } });
  });
  await page.route("**/api/sessions/keyboard", (r) => {
    active.phrasesUsed = r.request().postDataJSON().phrasesUsed;
    return r.fulfill({ json: { ok: true } });
  });
  await page.route("**/api/mistakes", (r) => {
    snap.mistakes.unshift({ ...note, ...r.request().postDataJSON(), id: "new", sessionId: active.id });
    return r.fulfill({ json: { id: "new" } });
  });
  await page.route("**/api/sessions/keyboard/finish", (r) => {
    Object.assign(active, r.request().postDataJSON(), { finishedAt: "2026-09-10T11:53:00Z" });
    return r.fulfill({ json: { ok: true } });
  });
  const press = async (target: Locator, key = "Enter") => {
    await reach(page, target);
    await page.keyboard.press(key);
  };
  const step = (n: number) => page.locator(".steps button").nth(n);
  await page.goto("/");
  await press(page.locator(".tonight-topic button.primary"));
  await press(page.getByRole("button", { name: "看答案" }));
  await press(page.locator(".ratings .good"));
  await expect(page.locator(".live-main > .empty")).toBeVisible();
  await expect(page.locator(".live-main > .empty")).toBeFocused();
  await press(step(1));
  await press(page.getByRole("button", { name: "下一个问题" }));
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  for (let i = 0; i < 3; i++) await press(page.locator(".phrase-checks input").nth(i), "Space");
  await expect(page.locator(".star-earned")).toBeVisible();
  await reach(page, page.locator(".notes").getByLabel("原话 Original Câu gốc", { exact: true }));
  await page.keyboard.insertText("我跑步在公园。");
  await page.keyboard.press("Tab");
  await page.keyboard.insertText("我在公园跑步。");
  await press(page.locator(".notes button[type=submit]"));
  await expect(page.locator(".note-receipt")).toContainText("已记下");
  await press(step(2));
  await expect(page.locator(".live-main .mistake .said")).toContainText("我跑步在公园。");
  await press(page.locator(".retell summary"));
  await expect(page.locator(".retell button.primary")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".retell button.primary")).toContainText("暂停");
  await press(step(3));
  await press(page.locator(".guess button").nth(1));
  await reach(page, page.locator("#feedback"));
  await page.keyboard.insertText("先说地点，意思就清楚了。");
  await press(page.locator(".takeaways input").first(), "Space");
  await press(page.locator(".finish button.primary"));
  await expect(page.locator(".star-list li.on")).toHaveCount(3);
  await expect(page.locator(".star-list")).toHaveAccessibleName("今晚获得 3 颗星 · 3 stars · 3 sao");
  await expect(page.locator(".recap blockquote")).toHaveText("先说地点，意思就清楚了。");
  await expect(page.locator(".recap-takeaways li")).toHaveCount(1);
  await press(page.locator("nav a[href='/growth']"));
  await expect(page.locator(".growth-charts")).toBeVisible();
  await press(page.locator(".growth-charts summary").first());
  await expect(page.locator(".growth-charts table").first()).toBeVisible();
  await expect(page.locator(".chart-nights svg")).toHaveAccessibleName(/每周晚数/);
});

test("键盘评分后焦点留在下一题，读屏能获取题面", async ({ page }) => {
  const snap = demoState();
  const notes = snap.mistakes.slice(0, 2).map((m) => ({ ...m, dueOn: snap.today }));
  snap.mistakes = notes;
  snap.reviews = [];
  snap.relapses = [];
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/mistakes/*/review", (r) => {
    const id = r.request().url().split("/").at(-2);
    snap.mistakes = notes.filter((m) => m.id !== id);
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/mistakes");
  const reveal = page.getByRole("button", { name: "看答案" });
  await reach(page, reveal);
  await page.keyboard.press("Enter");
  await reach(page, page.locator(".ratings .good"));
  await page.keyboard.press("Enter");
  await expect(reveal).toBeFocused();
  await expect(reveal).toHaveAccessibleDescription("“" + snap.mistakes[0]!.said + "”");
});

test("评分还没返回时开始写笔记，下一题出现后光标仍留在输入框", async ({ page }) => {
  const snap = demoState();
  snap.role = "coach";
  snap.mistakes = snap.mistakes.slice(0, 2).map((m) => ({ ...m, dueOn: snap.today }));
  snap.reviews = [];
  snap.relapses = [];
  const pending = Promise.withResolvers<void>();
  const done = Promise.withResolvers<void>();
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.route("**/api/mistakes/*/review", async (r) => {
    pending.resolve();
    await done.promise;
    const id = r.request().url().split("/").at(-2);
    snap.mistakes = snap.mistakes.filter((m) => m.id !== id);
    await r.fulfill({ json: { ok: true } });
  });
  await page.goto("/mistakes");
  const reveal = page.getByRole("button", { name: "看答案" });
  await reach(page, reveal);
  await page.keyboard.press("Enter");
  await reach(page, page.locator(".ratings .good"));
  await page.keyboard.press("Enter");
  await pending.promise;
  const input = page.locator(".quick-note").getByLabel("原话 Original Câu gốc", { exact: true });
  await reach(page, input);
  await page.keyboard.insertText("上次");
  done.resolve();
  await expect(reveal).toBeVisible();
  await expect(input).toBeFocused();
  await page.keyboard.insertText("见面");
  await expect(input).toHaveValue("上次见面");
});
