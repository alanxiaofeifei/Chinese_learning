import { expect, test, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test.use({ storageState: { cookies: [], origins: [] } });

const home = (p: Page) => p.locator(".guide-modal[open]");
const walk = (p: Page) => p.locator(".walk-card");
const close = (p: Page) => p.locator(".guide-close");
const launch = (p: Page) => p.locator(".guide-launch");
const start = (p: Page) => p.locator(".guide-actions .primary").click();

async function fixture(page: Page, role: "guest" | "learner" | "coach", width = 390, height = 844) {
  await page.setViewportSize({ width, height });
  const state = demoState();
  const forbidden: string[] = [];
  await page.route("**/api/**", (r) => {
    const { pathname } = new URL(r.request().url());
    if (r.request().method() !== "GET" || /recordings|export|\/ai/.test(pathname)) {
      forbidden.push(pathname);
      return r.abort();
    }
    if (pathname === "/api/state") return role === "guest" ? r.fulfill({ status: 401, json: {} })
      : r.fulfill({ json: { ...state, role } });
    return r.fulfill({ status: 404, json: {} });
  });
  return forbidden;
}

async function step(page: Page, n: number) {
  await expect(walk(page)).toHaveAttribute("data-step", String(n));
  await expect(walk(page).locator(".primary")).toBeEnabled();
  await expect(page.locator(".walk-light")).not.toHaveClass(/dimmed/);
  await expect.poll(() => page.evaluate(() => {
    const light = document.querySelector(".walk-light")!.getBoundingClientRect();
    const card = document.querySelector(".walk-card")!.getBoundingClientRect();
    return light.width > 8 && light.height > 8 && card.left >= 0 && card.top >= 0 &&
      card.right <= innerWidth + 1 && card.bottom <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth &&
      (card.bottom < light.top || card.top > light.bottom || card.right < light.left || card.left > light.right);
  })).toBe(true);
}
async function next(page: Page, n: number) {
  await step(page, n);
  await walk(page).locator(".primary").click();
}

test("每次打开都提示，叉号和 Esc 只关本次，可以勾选、重开、取消", async ({ page }) => {
  const writes = await fixture(page, "guest", 320, 640);
  await page.goto("/");
  await expect(home(page)).toHaveAccessibleName("新手指引");
  await expect(home(page).getByRole("checkbox")).not.toBeChecked();
  await home(page).getByRole("button", { name: "Tiếng Việt", exact: true }).click();
  await expect(home(page)).toHaveAccessibleName("Hướng dẫn");
  await close(page).click();
  await expect(launch(page)).toBeFocused();
  await expect(launch(page)).toHaveAccessibleName("Hướng dẫn");
  await page.reload();
  await expect(home(page)).toHaveAccessibleName("Hướng dẫn");
  await page.keyboard.press("Escape");
  await expect(home(page)).toHaveCount(0);
  await page.reload();
  await home(page).getByRole("checkbox", { name: "Không nhắc lại" }).check();
  await close(page).click();
  await page.reload();
  await expect(launch(page)).toBeVisible();
  await expect(home(page)).toHaveCount(0);
  await launch(page).click();
  await home(page).getByRole("checkbox").uncheck();
  await page.reload();
  await expect(home(page)).toBeVisible();
  await expect(home(page)).toBeInViewport();
  expect(writes).toEqual([]);
});

test("登录页保护已填口令，指引单语切换不影响课内选项", async ({ page }) => {
  const writes = await fixture(page, "guest");
  await page.goto("/");
  await close(page).click();
  const demo = crypto.randomUUID();
  await page.locator("#passcode").fill(demo);
  await launch(page).click();
  await start(page);
  await step(page, 1);
  await walk(page).getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator(".landing")).toHaveAttribute("lang", "en");
  await next(page, 1);
  await next(page, 2);
  await next(page, 3);
  await expect(walk(page)).toHaveCount(0);
  await expect(page.locator("#passcode")).toHaveValue(demo);
  expect(await page.evaluate(() => localStorage.getItem("display"))).toBeNull();
  expect(writes).toEqual([]);
});

test("学员在暗色手机跟着真实入口学、翻示例卡、看成长，不评分或发请求", async ({ page }) => {
  const writes = await fixture(page, "learner");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(home(page).locator("h2")).toContainText("Học và ôn bài");
  await start(page);
  await next(page, 1);
  await next(page, 2);
  await next(page, 3);
  await step(page, 4);
  await page.locator('.study-paths a[href="/topics"]').click();
  await next(page, 5);
  await step(page, 6);
  await page.locator('.building a[href="/topics/how-was-today"]').click();
  await step(page, 7);
  await page.locator("#picture-talk").click();
  await expect(page.locator(".scene-dialog")).toBeVisible();
  await page.locator(".scene-dialog .spot").first().click();
  await page.keyboard.press("Escape");
  await step(page, 8);
  await page.locator('nav a[href="/mistakes"]').click();
  await step(page, 9);
  await walk(page).getByRole("button", { name: "Xem đáp án" }).click();
  await expect(walk(page)).toContainText("我在家吃饭。");
  await next(page, 9);
  await next(page, 10);
  await next(page, 11);
  await step(page, 12);
  await expect(page).toHaveURL(/\/growth$/);
  await walk(page).locator(".walk-back").click();
  await step(page, 11);
  await expect(page).toHaveURL(/\/mistakes$/);
  await next(page, 11);
  await next(page, 12);
  await next(page, 13);
  await expect(walk(page)).toHaveCount(0);
  await expect(page.locator("#root [inert]:has(.site-header), #root[inert]")).toHaveCount(0);
  await expect(page.locator(".study-paths")).toBeVisible();
  await expect(home(page)).toHaveCount(0);
  expect(writes).toEqual([]);
});

test("教练试带只写模拟黑板，关闭练习回到下一步，退出后可以操作", async ({ page }) => {
  const writes = await fixture(page, "coach", 1280, 800);
  await page.goto("/");
  await start(page);
  for (const n of [1, 2, 3, 4]) await next(page, n);
  await step(page, 5);
  await page.locator("#coach-practice").click();
  const dialog = page.locator(".practice-dialog");
  await dialog.locator(".practice-steps button").nth(1).click();
  await dialog.locator("textarea").fill("今晚聊点什么？");
  await dialog.locator(".close-dialog").click();
  await step(page, 6);
  await walk(page).getByRole("checkbox").check();
  await page.keyboard.press("Escape");
  await expect(launch(page)).toBeFocused();
  await page.reload();
  await expect(page.locator(".try-class")).toBeVisible();
  await expect(home(page)).toHaveCount(0);
  await page.locator(".try-class").click();
  await dialog.locator(".practice-steps button").nth(1).click();
  await expect(dialog.locator("textarea")).toHaveValue("");
  expect(writes).toEqual([]);
});

test("三语查功能，能用无声调越南语找到操作，切语言保留搜索词", async ({ page }) => {
  const writes = await fixture(page, "learner", 320, 568);
  await page.goto("/mistakes");
  await home(page).getByRole("button", { name: "Tìm chức năng" }).click();
  const search = home(page).getByRole("searchbox");
  await search.fill("hoi ai");
  await expect(home(page).locator("dt").first()).toContainText("Hỏi AI");
  await home(page).getByRole("button", { name: "English", exact: true }).click();
  await expect(home(page).locator("dt").first()).toContainText("Ask AI");
  await expect(search).toHaveValue("hoi ai");
  await search.fill("黑板");
  await expect(home(page).locator("dd").first()).toBeVisible();
  await expect(home(page)).not.toContainText("Export records");
  await home(page).getByRole("button", { name: "Back", exact: true }).click();
  await expect(home(page).locator(".guide-actions")).toBeVisible();
  expect(writes).toEqual([]);
});

test("访客关闭提醒后，第一次以学员身份登录仍能看到自己的入门指引", async ({ page }) => {
  const state = demoState();
  let inside = false;
  await page.route("**/api/state", (route) => inside
    ? route.fulfill({ json: state })
    : route.fulfill({ status: 401, json: {} }));
  await page.route("**/api/login", (route) => {
    inside = true;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/");
  await home(page).getByRole("checkbox").check();
  await close(page).click();
  const input = page.locator("#passcode");
  const example = crypto.randomUUID();
  await input.fill(example);
  await expect(input).toHaveValue(example);
  await page.locator(".login button").click();
  await expect.poll(() => inside).toBe(true);
  await expect(home(page).locator("h2")).toContainText("Học và ôn bài");
  await expect(home(page).locator('a[href^="/students"]')).toHaveCount(0);
  await expect(home(page).locator('a[href="/shadow"]')).toBeVisible();
  await expect(home(page).locator('a[href="/shadow"]')).not.toHaveAttribute("target", "_blank");
  await expect(home(page).getByRole("checkbox")).not.toBeChecked();
  await close(page).click();
  await expect(page.locator(".study-paths")).toBeVisible();
  await expect(page.locator(".site-header .toggles button[aria-pressed=true]")).toHaveCount(3);
  await page.reload();
  await expect(home(page)).toBeVisible();
  await home(page).getByRole("checkbox").check();
  await close(page).click();
  await page.goto("/#guide");
  await expect(home(page)).toBeVisible();
  await expect(home(page).getByRole("checkbox")).toBeChecked();
  await close(page).click();
  await expect(page).toHaveURL(/\/$/);
  await page.reload();
  await expect(launch(page)).toBeVisible();
  await expect(home(page)).toHaveCount(0);
});

test("教练填口令时保留表单，登录完成后从指引在当前页打开学员管理", async ({ page }) => {
  const state = { ...demoState(), role: "coach", sessions: [] };
  let inside = false;
  await page.route("**/api/state", (route) => inside
    ? route.fulfill({ json: state })
    : route.fulfill({ status: 401, json: {} }));
  await page.route("**/api/login", (route) => {
    inside = true;
    return route.fulfill({ json: { role: "coach" } });
  });
  await page.route("**/api/students", (route) => route.fulfill({ json: [] }));
  await page.goto("/");
  await close(page).click();
  const input = page.locator("#passcode");
  const example = crypto.randomUUID();
  await input.fill(example);
  await launch(page).click();
  await expect(home(page).locator('a[href="/shadow"]')).toHaveAttribute("target", "_blank");
  await close(page).click();
  await expect(input).toHaveValue(example);
  await input.press("Enter");
  const students = home(page).getByRole("link", { name: "学员管理" });
  await expect(students).toHaveAttribute("href", "/students");
  await expect(students).not.toHaveAttribute("target", "_blank");
  await students.click();
  await expect(page.locator(".student-add")).toBeVisible();
  await expect(page.locator(".student-shield")).toHaveCount(0);
  expect(page.context().pages()).toHaveLength(1);
  // 截取旧页面的那一刻，名单不能单独留下来做淡出动画。
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const main = document.querySelector("main:has(.students)");
      if (main) document.documentElement.dataset.roster = getComputedStyle(main).getPropertyValue("view-transition-name");
      return start(...args);
    };
  });
  await page.locator("nav a[href='/updates']").click();
  await expect(page.locator(".updates")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-roster", "none");
});

test("关掉指引立刻点进口令框，下一帧仍能接着输入", async ({ page }) => {
  const writes = await fixture(page, "guest");
  await page.goto("/");
  await expect(home(page)).toBeVisible();
  await page.evaluate(async () => {
    const closed = new Promise<void>((resolve) => {
      const observer = new MutationObserver(() => {
        if (document.querySelector(".guide-modal[open]")) return;
        observer.disconnect();
        resolve();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    });
    document.querySelector<HTMLButtonElement>(".guide-close")!.click();
    await closed;
    document.getElementById("passcode")!.focus();
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  });
  const input = page.locator("#passcode");
  await expect(input).toBeFocused();
  const example = crypto.randomUUID();
  await page.keyboard.insertText(example);
  await expect(input).toHaveValue(example);
  expect(writes).toEqual([]);
});

test("从带尾斜线的话题链接开始，在话题列表看到选图提示", async ({ page }) => {
  const writes = await fixture(page, "guest");
  await page.goto("/topics/");
  await start(page);
  await next(page, 1);
  await next(page, 2);
  await step(page, 3);
  await expect(walk(page).locator("h2")).toContainText("选图");
  await close(page).click();
  expect(writes).toEqual([]);
});

test("存储不可用时仍能关闭，键盘可在亮起的链接和弹窗间移动", async ({ page }) => {
  const writes = await fixture(page, "guest", 568, 320);
  await page.addInitScript(() => {
    const save = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith("guide:")) throw new DOMException("disabled", "SecurityError");
      save.call(this, key, value);
    };
  });
  await page.goto("/");
  await home(page).getByRole("checkbox").check();
  await expect(home(page).getByRole("status")).toContainText("未能记住");
  await close(page).click();
  await page.reload();
  await expect(home(page).getByRole("checkbox")).not.toBeChecked();
  await start(page);
  await next(page, 1);
  await next(page, 2);
  await step(page, 3);
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".browse-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await step(page, 4);
  await page.keyboard.press("Escape");
  await expect(launch(page)).toBeFocused();
  await expect(page.locator(".building a").first()).toBeVisible();
  expect(writes).toEqual([]);
});

test("指引脚本失效时只显示一个弹窗，能点叉号、手动刷新并保留语言和提醒选择", async ({ page }) => {
  const writes = await fixture(page, "guest", 360, 760);
  let newer = true;
  const blocked = new Set<string>();
  await page.route(/\/src\/guide\/(Directory|Walk)\.tsx(?:\?.*)?$/, (route) => {
    if (!newer) return route.continue();
    blocked.add(new URL(route.request().url()).pathname);
    return route.abort();
  });
  await page.route("**/api/health", (route) => route.fulfill({ json: { version: "d".repeat(64), database: true } }));
  await page.goto("/");
  await home(page).locator("button[lang=vi]").click();
  await home(page).getByRole("checkbox").check();

  for (const action of ["Tìm chức năng", "Hướng dẫn từng bước"]) {
    await home(page).getByRole("button", { name: action }).click();
    await expect(page.locator(".guide-notice")).toContainText("Chưa tải được");
    await expect(home(page)).toHaveCount(1);
    await home(page).locator(".guide-close").click();
    await expect(home(page)).toHaveCount(0);
    await expect(launch(page)).toBeFocused();
    if (action === "Tìm chức năng") await launch(page).click();
  }
  expect([...blocked]).toEqual(["/src/guide/Directory.tsx", "/src/guide/Walk.tsx"]);
  // 开发服务器不注入构建后的按需加载事件，模拟浏览器发现版本已换。
  await page.evaluate(() => window.dispatchEvent(new Event("vite:preloadError", { cancelable: true })));
  await expect(page.locator("#update-ready")).toBeVisible();
  newer = false;
  await Promise.all([page.waitForEvent("load"), page.locator("#update button").click()]);
  await expect(page.locator(".landing")).toHaveAttribute("lang", "vi");
  await expect(page.locator("#update")).toBeHidden();
  await expect(home(page)).toHaveCount(0);
  await launch(page).click();
  await home(page).getByRole("button", { name: "Tìm chức năng" }).click();
  await expect(page.locator(".guide-directory input[type=search]")).toBeEditable();
  expect(writes).toEqual([]);
});
