import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

const nextVersion = "e".repeat(64);

async function guest(page: Page) {
  await page.route("**/api/state", (route) => route.fulfill({ status: 401, json: {} }));
  await page.goto("/");
  await expect(page.locator("form.login")).toBeVisible();
}

async function failedImport(page: Page) {
  await page.evaluate(() => window.dispatchEvent(new Event("vite:preloadError", { cancelable: true })));
}

test("统计脚本或外部样式被拦截，重开和刷新登录页都不提示换版", async ({ page }) => {
  let checks = 0;
  let blocked = 0;
  await page.route("**/api/health", (route) => {
    checks++;
    return route.fulfill({ json: { version: nextVersion, database: true } });
  });
  await page.route(/\.invalid\/|\/cdn-cgi\//, (route) => {
    blocked++;
    return route.abort("blockedbyclient");
  });
  await page.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      for (const src of ["https://metrics.example.invalid/assets/index-test.js", "/cdn-cgi/optional.js"]) {
        const script = document.createElement("script");
        script.type = "module";
        script.src = src;
        document.head.append(script);
      }
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://metrics.example.invalid/assets/index-test.css";
      document.head.append(link);
    });
  });
  await page.route("**/api/state", (route) => route.fulfill({ status: 401, json: {} }));
  for (const open of [() => page.goto("/"), () => page.reload(), () => page.goto("/")]) {
    await open();
    await expect(page.locator("#update")).toBeHidden();
    await expect(page.locator("form.login button")).toBeEnabled();
  }
  expect(blocked).toBe(9);
  expect(checks).toBe(0);
});

test("同版本缺文件或断网不会误报更新，故障消失后能再检查", async ({ page }) => {
  await guest(page);
  const version = await page.locator('meta[name="app-version"]').getAttribute("content");
  expect(version).toMatch(/^(local|[a-f0-9]{40}|[a-f0-9]{64})$/);
  let checks = 0;
  await page.route("**/api/health", (route) => {
    checks++;
    if (checks === 1) return route.abort();
    return route.fulfill({ json: { version: checks === 2 ? version : nextVersion, database: true } });
  });
  for (const count of [1, 2, 3]) {
    const finished = count === 1
      ? page.waitForEvent("requestfailed", (request) => request.url().endsWith("/api/health"))
      : page.waitForEvent("requestfinished", (request) => request.url().endsWith("/api/health"));
    await failedImport(page);
    await finished;
    expect(checks).toBe(count);
    if (count < 3) await expect(page.locator("#update")).toBeHidden();
  }
  await expect(page.getByText("有新版本", { exact: true })).toBeVisible();
});

test("本站入口没下载好时仍可重试，不把加载失败说成有新版", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await page.emulateMedia({ colorScheme: "dark" });
  await guest(page);
  await page.route("**/assets/index-missing.js", (r) => r.abort());
  await page.route("**/api/health", (r) => r.fulfill({ json: { version: "unknown" } }));
  const check = page.waitForResponse("**/api/health");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/assets/index-missing.js";
    document.head.append(script);
  });
  await (await check).finished();
  const notice = page.locator("#update");
  await expect(notice.getByText("页面没加载完整")).toBeVisible();
  await expect(notice.getByText("有新版本")).toBeHidden();
  await expect(notice.getByText("Trang chưa tải đầy đủ")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await notice.getByRole("button").click();
  await expect(notice).toBeHidden();
  await expect(page.locator("form.login")).toBeVisible();
});

test("课堂确认换版后只提示一次，手动刷新保留课堂和反馈草稿", async ({ page }) => {
  const snap = demoState();
  const session = { ...snap.sessions[0]!, id: "demo", finishedAt: null, feedback: "", topicId: "how-was-today" };
  await page.route("**/api/state", (route) => route.fulfill({ json: { ...snap, role: "coach", sessions: [session] } }));
  const ready = Promise.withResolvers<void>();
  let checks = 0;
  let navigations = 0;
  let headers: Record<string, string> = {};
  page.on("request", (q) => { if (q.isNavigationRequest()) navigations++; });
  await page.route("**/api/health", async (route) => {
    checks++;
    headers = await route.request().allHeaders();
    await ready.promise;
    await route.fulfill({ json: { version: nextVersion, database: true } });
  });
  await page.goto("/session/demo");
  await page.evaluate(() => { document.cookie = "demo=class; path=/"; });
  await page.locator('[data-step="finish"]').click();
  const draft = "今天学会了“搭把手”。";
  await page.locator("#feedback").fill(draft);
  const notice = page.locator("#update");
  await failedImport(page);
  await failedImport(page);
  await expect(notice).toBeHidden();
  ready.resolve();
  await expect(notice.getByText("有新版本")).toBeVisible();
  await expect(notice.getByText("页面没加载完整")).toBeHidden();
  await expect(page.locator("#feedback")).toHaveValue(draft);
  expect(navigations).toBe(1);
  expect(headers).not.toHaveProperty("cookie");
  expect(headers).not.toHaveProperty("referer");
  await notice.getByRole("button", { name: /刷新.*Reload.*Tải lại/ }).press("Enter");
  await expect.poll(() => navigations).toBe(2);
  await expect(notice).toBeHidden();
  await expect(page.locator("#feedback")).toHaveValue(draft);
  expect(checks).toBe(1);
});
