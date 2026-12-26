import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

const reply = {
  example: { zh: "我平时六点半下班。", en: "I usually finish at 6:30.", vi: "Mình thường tan làm lúc 6 giờ rưỡi." },
  tip: { zh: "时间一般放在动作前。", en: "Put time before the action.", vi: "Thời gian thường đứng trước hành động." },
};
const question = "Khi nào dùng 半?";

async function simulate(page: Page, role: "coach" | "learner" = "learner") {
  const snap = demoState();
  snap.role = role;
  snap.sessions = [{ ...snap.sessions[0]!, id: "demo", topicId: "how-was-today", hasBoard: true,
    feedback: "“总算”用得好。下次先说时间。" }];
  snap.mistakes = [{ ...snap.mistakes[0]!, id: "note", sessionId: "demo", said: "我下班六点半。",
    better: "我六点半下班。", kind: "order", note: "先说时间。", box: 0, dueOn: snap.today, targetTopicId: undefined }];
  snap.reviews = [];
  snap.relapses = [];
  snap.reviewCount = 0;
  const board = { text: "今天总算下班了。\n我下班六点半 → 我六点半下班。", revision: 1 };
  const writes: string[] = [];
  const questions: unknown[] = [];
  const service = { checks: 0, active: true, online: true, fail: false, delay: Promise.resolve() };
  await page.route("https://api.openai.com/**", (r) => {
    writes.push("不应由浏览器直接请求模型");
    return r.abort();
  });
  await page.route("**/api/**", async (route) => {
    const req = route.request();
    if (req.url().endsWith("/review-tip")) {
      if (req.method() === "GET") {
        service.checks++;
        if (!service.online) return route.abort();
        return route.fulfill({ json: { available: service.active } });
      }
      questions.push(req.postDataJSON());
      await service.delay;
      if (service.fail) return route.fulfill({ status: 502, json: { error: "不能显示的原始错误" } });
      return route.fulfill({ json: reply });
    }
    if (req.method() !== "GET") writes.push(req.method() + " " + req.url());
    if (req.url().endsWith("/state")) return route.fulfill({ json: snap });
    if (req.url().endsWith("/demo/board")) return route.fulfill({ json: board });
    return route.fulfill({ status: 404, json: {} });
  });
  return { writes, questions, service };
}

test("反馈旁边可用例句替换原句，未确认、回车或按 Esc 都不发送，不留输入", async ({ page }) => {
  const { questions, writes, service } = await simulate(page);
  await page.setViewportSize({ width: 390, height: 820 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const card = page.locator(".recent-feedback");
  await card.scrollIntoViewIfNeeded();
  const open = card.locator(".tip-open");
  await expect(open).toBeVisible();
  await card.getByRole("button", { name: /换一句/ }).click();
  expect(service.checks).toBe(0);
  await open.press("Enter");
  const dialog = page.getByRole("dialog", { name: /问 AI/ });
  const field = dialog.locator(".tip-sentence");
  await expect(field).toHaveValue("“总算”用得好。");
  await field.fill("总算等到车了。");
  await dialog.getByRole("button", { name: /用例句/ }).click();
  await expect(field).toHaveValue(/总算/);
  await expect(field).not.toHaveValue("“总算”用得好。");
  await field.fill("天总算晴了。");
  await dialog.getByRole("button", { name: /用原句/ }).click();
  await expect(field).toHaveValue("总算等到车了。");
  await dialog.getByRole("button", { name: /用例句/ }).click();
  await expect(field).toHaveValue("天总算晴了。");
  await dialog.locator(".tip-question").fill(question);
  await dialog.locator(".tip-question").press("Enter");
  await expect(dialog).toContainText("OpenAI");
  await expect(dialog).toContainText("按量计费");
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await expect(field).toHaveValue("“总算”用得好。");
  await expect(dialog.locator(".tip-question")).toHaveValue("");
  await dialog.getByRole("button", { name: /取消/ }).click();
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toContain(question);
  expect(questions).toEqual([]);
  expect(writes).toEqual([]);
});

test("只提交选中的一句和问题，连点不重发，返回一条例句、一个提示，不改课堂或进度", async ({ page }) => {
  const { questions, writes, service } = await simulate(page);
  await page.setViewportSize({ width: 320, height: 690 });
  await page.goto("/session/demo#board");
  await page.locator("#board select").selectOption("1");
  const open = page.locator("#board .tip-open");
  await open.click();
  const dialog = page.locator(".tip-dialog");
  const field = dialog.locator(".tip-sentence");
  await expect(field).toHaveValue("我六点半下班。");
  await field.fill("第一句。\n第二句。");
  await expect(dialog.locator(".tip-send")).toBeDisabled();
  await field.fill(" 平时六点半下班。 ");
  const prompt = dialog.locator(".tip-question");
  await prompt.fill("demo@data.example");
  await expect(dialog.locator(".tip-send")).toBeDisabled();
  await prompt.fill(question);
  expect(questions).toEqual([]);
  const gate = Promise.withResolvers<void>();
  service.delay = gate.promise;
  await dialog.locator(".tip-send").evaluate((el: HTMLButtonElement) => { el.click(); el.click(); });
  await expect(dialog.locator(".tip-send")).toBeDisabled();
  await expect(dialog.getByRole("status")).toContainText("等回答");
  await expect.poll(() => questions).toEqual([{ sentence: "平时六点半下班。", question, confirmed: true }]);
  gate.resolve();
  const result = dialog.locator(".tip-result");
  await expect(result.locator(".sample-body ruby").first()).toBeVisible();
  await expect(result.locator("[lang=vi]")).toHaveText([reply.example.vi, reply.tip.vi]);
  await expect(result.locator("[lang=en]")).toHaveText([reply.example.en, reply.tip.en]);
  await expect(result).toContainText(reply.tip.zh);
  await expect(dialog.getByRole("heading")).toBeFocused();
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await dialog.getByRole("button", { name: /再问/ }).click();
  await expect(prompt).toHaveValue("");
  expect(questions).toHaveLength(1);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await expect(page.locator("#board select")).toHaveValue("1");
  const storage = await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]));
  expect(storage).not.toContain(question);
  expect(storage).not.toContain(reply.tip.zh);
  expect(writes).toEqual([]);
});

test("看答案后才出现问 AI。未启用、断网、上游出错仍可复习，手动确认后才重试", async ({ page }) => {
  const { questions, writes, service } = await simulate(page);
  service.active = false;
  await page.goto("/mistakes");
  const card = page.locator(".review-card");
  const open = card.locator(".tip-open");
  await expect(card.locator(".review-start")).toBeVisible();
  await expect(open).toHaveCount(0);
  await card.locator(".review-start").click();
  await open.click();
  const dialog = page.locator(".tip-dialog");
  await expect(dialog).toContainText("AI 暂未开启");
  await expect(dialog.locator(".tip-send")).toHaveCount(0);
  await page.keyboard.press("Escape");
  service.active = true;
  service.online = false;
  await open.click();
  await expect(dialog).toContainText("暂时连不上");
  service.online = true;
  service.fail = true;
  await dialog.getByRole("button", { name: /重试/ }).click();
  await expect(dialog.locator(".tip-sentence")).toHaveValue("我六点半下班。");
  expect(questions).toEqual([]);
  await dialog.locator(".tip-send").click();
  await expect(dialog.getByRole("alert")).toContainText("继续练例句");
  await expect(dialog).not.toContainText("不能显示的原始错误");
  expect(questions).toHaveLength(1);
  service.fail = false;
  await dialog.locator(".tip-send").click();
  await expect(dialog.locator(".tip-result")).toContainText(reply.tip.zh);
  expect(questions).toHaveLength(2);
  await dialog.getByRole("button", { name: /继续练/ }).click();
  await card.getByRole("button", { name: /换一句/ }).click();
  await expect(card.locator(".ratings")).toBeVisible();
  expect(writes).toEqual([]);
});

test("教练试带只预览本地例句，不出现付费入口", async ({ page }) => {
  const { questions, writes, service } = await simulate(page, "coach");
  await page.goto("/");
  await page.locator("#coach-practice").click();
  await page.locator(".practice-steps button").last().click();
  await expect(page.locator(".practice-dialog .sample-body")).toBeVisible();
  await expect(page.locator(".tip-open")).toHaveCount(0);
  expect(service.checks).toBe(0);
  expect(questions).toEqual([]);
  expect(writes).toEqual([]);
});
