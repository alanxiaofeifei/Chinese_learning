import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";
import type { Snapshot } from "../../shared/types.ts";

async function signIn(page: Page, password: string, username = "") {
  await page.goto("/");
  await page.locator("#username").fill(username);
  await page.locator("#passcode").fill(password);
  await page.locator(".login button").click();
  await expect(page.locator(".tonight")).toBeVisible();
}

test("教练建学员，用两个标签分别上课，学员手机读到自己的黑板，换密码保留进度", async ({ page, browser, baseURL }) => {
  test.setTimeout(75_000);
  await signIn(page, "coach-local");
  const otherTab = await page.context().newPage();
  await otherTab.goto("/");
  const original = await (await otherTab.request.get("/api/state")).json() as Snapshot;
  await expect(otherTab.locator(".classroom-bar")).toContainText("原学员");

  const username = "test-" + crypto.randomUUID().slice(0, 10);
  const password = crypto.randomUUID();
  const student = "口语练习乙";
  await page.locator(".guide-launch").click();
  await page.locator(".guide-paths a[href='/students']").click();
  const card = page.locator(".student-list li").filter({ hasText: student }).last();
  await expect(page.locator("h1")).toContainText("学员管理");
  await page.locator(".student-add").click();
  const form = page.locator(".student-dialog");
  await expect(form.locator("#student-name")).toBeFocused();
  await form.locator("#student-name").fill(student);
  await form.locator("#student-username").fill(username);
  await form.locator("#student-password").fill(password);
  await expect(form.getByRole("checkbox").first()).toBeChecked();
  await expect(form.getByRole("checkbox").last()).not.toBeChecked();
  await form.locator("button[type=submit]").click();
  await expect(form.getByRole("alert")).toContainText("两次密码不一致");
  await form.locator("#student-repeat").fill(password);
  await form.locator("button[type=submit]").click();
  await expect(card).toContainText("@" + username);
  await expect(card.locator("dd")).toHaveText(["0", "0", "0", "0"]);
  await expect(form).toHaveCount(0);
  await card.getByRole("button", { name: /进入课堂/ }).click();
  await expect(page.locator(".tonight")).toBeVisible();
  await page.reload();
  await expect(page.locator(".classroom-bar")).toContainText(student);
  await expect(page.locator(".guide-modal[open]")).toHaveCount(0);
  await otherTab.reload();
  await expect(otherTab.locator(".classroom-bar")).toContainText("原学员");

  const phone = await browser.newPage({
    baseURL, storageState: test.info().project.use.storageState, viewport: { width: 375, height: 812 },
    colorScheme: "dark", reducedMotion: test.info().project.use.reducedMotion,
  });
  await signIn(phone, password, username);
  await expect(phone.locator(".guide-paths a[href='/students']")).toHaveCount(0);
  await phone.locator(".guide-modal input[type=checkbox]").check();
  await phone.locator(".guide-close").click();
  await expect(phone.locator(".classroom-bar, a[href='/students']")).toHaveCount(0);
  await expect(phone.locator(".site-footer")).toContainText(student);
  const read = async () => await (await phone.request.get("/api/state")).json() as Snapshot;
  const first = await read();
  expect(first.sessions).toEqual([]);
  expect(first.mistakes).toEqual([]);
  expect(first.role).toBe("learner");
  expect(first.student?.name).toBe(student);
  expect((await phone.request.get("/api/students")).status()).toBe(403);
  await page.locator(".tonight-topic .primary").click();
  await expect(page.locator(".live")).toBeVisible();
  await phone.goto(page.url());
  await page.locator(".blackboard textarea").fill("这个地方的茶真香。");
  await expect(page.locator(".board-bar")).toContainText("已保存");
  await expect(phone.locator(".board-reading ruby").first()).toBeVisible();
  expect((await read()).sessions[0]?.board?.text).toBe("这个地方的茶真香。");
  // 快捷入口用新标签保留正在编辑的课堂，选择不跨标签传递，名单仍受共享提醒保护。
  await page.locator(".guide-launch").click();
  const newPage = page.waitForEvent("popup");
  await page.locator(".guide-paths a[href='/students#sharing']").click();
  const students = await newPage;
  await expect(students.locator(".student-shield")).toContainText("原标签页");
  await expect(students.locator(".student-list")).toHaveCount(0);
  await expect(students.locator(".student-shield a")).toHaveCount(0);
  await students.locator(".student-shield .primary").click();
  await expect(students.locator(".student-list")).toContainText("@" + username);
  await students.close();
  await expect(page.locator(".blackboard textarea")).toHaveValue("这个地方的茶真香。");
  const visits: string[] = [];
  page.on("request", (r) => { if (new URL(r.url()).pathname === "/api/students") visits.push(r.method()); });
  await page.locator(".classroom-bar a").click();
  await expect(page.locator(".student-shield")).toContainText("请先暂停共享屏幕");
  await expect(page.locator(".student-list")).toHaveCount(0);
  expect(visits).toEqual([]);
  await page.locator(".student-shield a").click();
  await expect(page.locator(".blackboard textarea")).toHaveValue("这个地方的茶真香。");
  expect(visits).toEqual([]);
  await page.locator(".steps button").last().click();
  await page.locator("#feedback").fill("茶馆里的对话很自然。");
  await page.getByText("收工，看星星", { exact: true }).click();
  await expect(page.locator(".recap")).toBeVisible();
  await expect(phone.locator(".recap")).toContainText("茶馆里的对话很自然。");
  await expect(phone.locator(".tip-open")).toHaveCount(0);
  await page.locator(".classroom-bar a").click();
  await expect(card.locator("dd")).toHaveText(["1", "1", "0", "0"]);
  await card.getByRole("button", { name: /学习进度/ }).click();
  await expect(page.locator(".history-feedback")).toHaveText("茶馆里的对话很自然。");
  await expect(page.locator("a[download]")).toHaveAttribute("href", "/api/export?classroom=" + first.student!.id);
  expect((await (await otherTab.request.get("/api/state")).json() as Snapshot).sessions).toEqual(original.sessions);

  await page.locator(".classroom-bar a").click();
  await card.getByRole("button", { name: /账号设置/ }).click();
  await expect(form.locator("#student-password")).toHaveCount(0);
  await form.getByRole("checkbox", { name: /重设密码/ }).check();
  await expect(form.locator("#student-password")).toHaveValue("");
  const changed = crypto.randomUUID();
  await form.locator("#student-password").fill(changed);
  await form.locator("#student-repeat").fill(changed);
  await form.locator("button[type=submit]").click();
  await expect(page.locator(".student-saved")).toBeVisible();
  await phone.reload();
  await expect(phone.locator(".login")).toBeVisible();
  await signIn(phone, changed, username);
  expect((await read()).sessions[0]?.feedback).toBe("茶馆里的对话很自然。");
  await phone.close();
  await otherTab.close();
});

test("手机教练的管理页和弹窗支持三语与键盘，查看账号不会更换原口令", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 738 });
  await page.emulateMedia({ colorScheme: "dark" });
  await signIn(page, "coach-local");
  await page.locator(".classroom-bar a").click();
  const original = page.locator(".student-list > li").first();
  await expect(original).toContainText("口令登录");
  await expect(page.locator("h1")).toContainText("Quản lý học viên");
  const settings = original.getByRole("button", { name: /账号设置/ });
  await settings.click();
  const form = page.locator(".student-dialog");
  await expect(form.locator("#student-username, #student-password")).toHaveCount(0);
  await form.getByRole("checkbox", { name: /改用账号和密码/ }).check();
  await expect(form.locator("#student-username")).toHaveValue("");
  await expect(form).toContainText("原口令失效");
  expect(await form.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(settings).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator(".guide-launch").click();
  await page.locator(".guide-actions .primary").click();
  const walk = page.locator(".walk-card");
  const targets = [".site-header nav", ".site-header .toggles", ".student-add", ".student-list li:first-child", ".guide-launch"];
  for (const [i, target] of targets.entries()) {
    await expect(page.locator(target)).toBeVisible();
    await expect(walk).toHaveAttribute("data-step", String(i + 1));
    await expect(walk.locator(".primary")).toBeEnabled();
    await expect(page.locator(".walk-light")).not.toHaveClass(/dimmed/);
    if (target === ".student-add") await expect(walk).toContainText("开一个独立账号");
    if (target.includes("li:first")) await expect(walk).toContainText("选学员，再上课");
    await walk.locator(".primary").click();
  }
  await expect(walk).toHaveCount(0);
  await expect(original).toContainText("口令登录");
});

test("账号切换遇到网络延迟，退出登录后不显示迟到的学员资料", async ({ page }) => {
  const first = { id: "original", name: "课堂甲", enabled: true };
  const other = { id: crypto.randomUUID(), name: "课堂乙", enabled: true };
  const snap = { ...demoState(), role: "coach", sessions: [] };
  let signedIn = true;
  const pending = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  await page.route("**/api/state", async (r) => {
    if (!signedIn) return r.fulfill({ status: 401, json: {} });
    if (r.request().headers()["x-classroom"] === other.id) {
      pending.resolve();
      await release.promise;
      return r.fulfill({ json: { ...snap, student: other } });
    }
    return r.fulfill({ json: { ...snap, student: first } });
  });
  await page.route("**/api/students", (r) => r.fulfill({ json: [first, other].map((s) => ({
    ...s, completed: 0, topics: 0, due: 0, live: false, reviews: 0, aiEnabled: false, revision: 0, lastDate: null,
  })) }));
  await page.route("**/api/logout", (r) => {
    signedIn = false;
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/students");
  await page.locator(".student-list li").last().getByRole("button", { name: /学习进度/ }).click();
  await pending.promise;
  await page.locator(".site-footer button").click();
  try {
    await expect(page.locator("#passcode")).toBeVisible();
  } finally {
    release.resolve();
  }
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".student-list, .classroom-bar, .site-footer")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(other.name);
  expect(await page.evaluate(() => sessionStorage.getItem("classroom"))).toBeNull();
});

test("长名单可搜账号或昵称。另一页先改过时不覆盖，刷新显示最新进度", async ({ page }) => {
  const first = { id: "original", name: "课堂甲", enabled: true };
  const list = Array.from({ length: 5 }, (_, i) => ({
    ...first, id: i ? crypto.randomUUID() : first.id, name: i ? "练习用户" + i : first.name,
    username: i ? "sample." + i : null, revision: 0, aiEnabled: false, live: false,
    completed: i, topics: i, lastDate: null, reviews: i * 2, due: i,
  }));
  const target = list[3]!;
  let writes = 0;
  await page.route("**/api/state", (r) => r.fulfill({ json: { ...demoState(), role: "coach", sessions: [], student: first } }));
  await page.route("**/api/students", (r) => r.fulfill({ json: list }));
  await page.route("**/api/students/" + target.id, (r) => {
    writes++;
    expect(r.request().method()).toBe("PUT");
    expect(r.request().postDataJSON()).toEqual({
      name: "改过的昵称", username: target.username, enabled: true, aiEnabled: false, revision: 0,
    });
    target.name = "另一页的昵称";
    target.revision++;
    target.reviews++;
    return r.fulfill({ status: 409, json: { error: "学员资料已更新" } });
  });
  await page.goto("/students");
  const search = page.getByRole("searchbox");
  const cards = page.locator(".student-list li");
  await expect(cards).toHaveCount(5);
  await search.fill("用户3");
  await expect(cards).toHaveCount(1);
  await expect(cards.locator("dd")).toHaveText(["3", "3", "6", "3"]);
  await search.fill("SAMPLE.3");
  await cards.getByRole("button", { name: /账号设置/ }).click();
  await page.locator("#student-name").fill("改过的昵称");
  const form = page.locator(".student-dialog");
  await form.locator("button[type=submit]").click();
  await expect(form.locator("[role=alert]")).toContainText("刷新进度");
  await expect(form.locator("#student-name")).toHaveValue("改过的昵称");
  await page.keyboard.press("Escape");
  await page.locator(".student-tools button").click();
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("另一页的昵称");
  await expect(cards.locator("dd")).toHaveText(["3", "3", "7", "3"]);
  expect(writes).toBe(1);
});
