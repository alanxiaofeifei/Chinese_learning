import { expect, test, type Locator, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import type { Board } from "../../shared/types.ts";

async function classroom(page: Page) {
  const snap = demoState();
  snap.role = "coach";
  const lesson = { ...snap.sessions[0]!, id: "demo", topicId: "how-was-today", finishedAt: null };
  snap.sessions = [lesson];
  const log: Board[] = [];
  const server = { online: true, delay: Promise.resolve() };
  await page.route("**/api/**", async (route) => {
    const req = route.request();
    if (req.url().endsWith("/state")) return route.fulfill({ json: snap });
    if (req.url().endsWith("/demo/board")) {
      if (req.method() === "GET") return route.fulfill({ json: lesson.board });
      const draft: Board = req.postDataJSON();
      log.push(draft);
      if (!server.online) return route.abort();
      await server.delay;
      if (draft.revision !== (lesson.board?.revision ?? 0)) return route.fulfill({ status: 409, json: {} });
      lesson.board = { text: draft.text, revision: draft.revision + 1 };
      return route.fulfill({ json: lesson.board });
    }
    return route.fulfill({ status: 404, json: {} });
  });
  await page.goto("/session/demo");
  const field = page.locator(".live-main > .blackboard textarea");
  await expect(field).toBeVisible();
  return { field, log, lesson, server };
}

test("共享标签页内放大输入，等待回执时的修改不丢。按 Esc 回到原题", async ({ page }) => {
  const { field, log, lesson, server } = await classroom(page);
  const gate = Promise.withResolvers<void>();
  server.delay = gate.promise;
  await page.locator('[data-step="talk"]').click();
  await page.getByRole("button", { name: "下一个问题" }).click();
  await field.fill("总算");
  const expand = page.getByRole("button", { name: "放大黑板" });
  await expand.click();
  const large = page.getByRole("dialog").getByRole("textbox");
  await expect(large).toBeFocused();
  await expect(large).toHaveValue("总算");
  await expect.poll(() => log.length).toBe(1);
  const text = "总算下班了！\n  我在家吃饭。";
  await large.fill(text);
  gate.resolve();
  await expect.poll(() => lesson.board).toEqual({ revision: 2, text });
  await expect(large).toHaveValue(text);
  await page.keyboard.press("Escape");
  await expect(expand).toBeFocused();
  await expect(field).toHaveValue(text);
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  expect(log).toEqual([{ revision: 0, text: "总算" }, { revision: 1, text }]);
  expect(await page.evaluate(() => localStorage.getItem("board:coach:demo"))).toBeNull();
});

// 直接模拟输入法写入 DOM，再逐个派发真实顺序的事件。Firefox 的 fill 会自己开始并结束组词。
async function imeValue(field: Locator, text: string) {
  await field.evaluate((el, value) => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(el, value);
  }, text);
}

test("手机输入法组词时不发送，断网重载保留草稿，恢复后才允许收工", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await page.emulateMedia({ colorScheme: "dark" });
  const { field, log, lesson, server } = await classroom(page);
  server.online = false;
  async function composing(text: string) {
    await field.dispatchEvent("compositionupdate", { data: text });
    await imeValue(field, text);
    await field.dispatchEvent("input", { inputType: "insertCompositionText", data: text, isComposing: true });
    await expect(field).toHaveValue(text);
  }
  await field.focus();
  await field.dispatchEvent("compositionstart");
  await composing("jin");
  await expect(page.locator(".board-bar")).toContainText("待保存");
  await page.waitForTimeout(850);
  expect(log).toHaveLength(0);
  await composing("今天很忙。");
  expect(log).toHaveLength(0);
  await field.dispatchEvent("compositionend", { data: "今天很忙。" });
  await expect(page.locator(".board-warning")).toBeVisible();
  await page.locator('[data-step="finish"]').click();
  await expect(page.locator(".finish .primary")).toBeDisabled();
  await page.reload();
  await expect(field).toHaveValue("今天很忙。");
  await expect(page.locator(".board-warning")).toBeVisible();
  expect(lesson.board).toBeUndefined();
  server.online = true;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect(page.locator(".finish .primary")).toBeEnabled();
  await expect(page.locator(".board-bar")).toContainText("已保存");
  expect(lesson.board).toEqual({ text: "今天很忙。", revision: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("输入法先结束组词再发 input，普通和放大的黑板都保存最后选定的整句", async ({ page }) => {
  const { field, log, lesson } = await classroom(page);
  async function commit(box: Locator, text: string, data: string) {
    await box.focus();
    await box.dispatchEvent("compositionstart");
    await imeValue(box, text);
    await box.dispatchEvent("compositionend", { data });
    await expect(box).toHaveValue(text);
    await box.dispatchEvent("input", { inputType: "insertCompositionText", data });
    await expect(box).toHaveValue(text);
  }

  const first = "您想问的是哪一天？\n周五能发。";
  await commit(field, first, first);
  await expect.poll(() => lesson.board).toEqual({ revision: 1, text: first });
  await field.dispatchEvent("compositionstart");
  await field.dispatchEvent("compositionend", { data: "" });
  await page.getByRole("button", { name: "放大黑板" }).click();
  const large = page.getByRole("dialog").getByRole("textbox");
  await expect(large).toHaveValue(first);
  const second = first.replace("能发", "能到");
  await commit(large, second, "到");
  await page.keyboard.press("Escape");
  await expect(field).toHaveValue(second);
  await expect.poll(() => lesson.board).toEqual({ revision: 2, text: second });
  expect(log).toEqual([{ revision: 0, text: first }, { revision: 1, text: second }]);
  await expect.poll(() => page.evaluate(() => localStorage.getItem("board:coach:demo"))).toBeNull();
});

test("发现另一页先保存时保留两份文字，教练核对前不会覆盖", async ({ page }) => {
  const { field, log, lesson } = await classroom(page);
  lesson.board = { text: "另一页的句子", revision: 1 };
  await field.fill("我刚写的句子");
  await expect(page.locator(".board-compare")).toHaveText("另一页的句子");
  await expect(field).toHaveValue("我刚写的句子");
  expect(log).toHaveLength(1);
  await page.getByRole("button", { name: "用另一页的" }).click();
  await expect(field).toHaveValue("另一页的句子");
  lesson.board = { text: "新句子", revision: 2 };
  await field.fill("这句也想保留。");
  await expect(page.locator(".board-compare")).toHaveText("新句子");
  await field.fill("新句子\n这句也想保留。");
  await page.getByRole("button", { name: "保留我写的" }).click();
  await expect.poll(() => lesson.board?.revision).toBe(3);
  expect(lesson.board.text).toBe("新句子\n这句也想保留。");
});

test("小屏写四行板书后，前后换题不滚走黑板", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  const { field } = await classroom(page);
  await page.locator('[data-step="talk"]').click();
  await field.fill("我在家吃饭。\n你呢？\n我在公司吃饭。\n你几点下班？");
  await expect(page.locator(".board-bar")).toContainText("已保存");
  await expect(page.locator(".question-stack ruby").first()).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  const next = page.getByRole("button", { name: "下一个问题" });
  await expect(next).toBeInViewport({ ratio: 1 });
  await next.click();
  await expect(page.locator(".opener")).toContainText("问题 2 /");
  await page.getByRole("button", { name: "上一个" }).click();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(field).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".notes .classroom-bar a")).toContainText("学员管理");
  // 多了跟读入口后，小屏课堂菜单仍应在同一行，保留黑板和换题的空间。
  const nav = page.locator(".site-header nav a");
  await expect(nav.filter({ hasText: "跟读" })).toBeInViewport({ ratio: 1 });
  expect(await nav.evaluateAll((links) => new Set(links.map((link) => link.getBoundingClientRect().top)).size)).toBe(1);
  // 三种语言全开，模拟字距略宽的系统字体，再看一次下边界。
  await page.addStyleTag({ content: ".board-bar, .board-bar button { letter-spacing: 0.04em; }" });
  await expect(page.locator(".board-bar button")).toHaveAccessibleName("放大黑板 · Expand blackboard · Phóng to bảng");
  await expect(page.locator(".board-bar button")).toBeInViewport({ ratio: 1 });
  await expect(next).toBeInViewport({ ratio: 1 });
});
