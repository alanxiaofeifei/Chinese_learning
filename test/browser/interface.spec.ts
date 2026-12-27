import { expect, test, type Locator, type Page } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

async function state(page: Page, who: "guest" | "learner" | "coach") {
  const sample = demoState();
  const writes: string[] = [];
  await page.route("**/api/**", (route) => {
    const req = route.request();
    if (req.method() !== "GET") writes.push(req.method());
    if (req.url().endsWith("/state")) return who === "guest" ? route.fulfill({ status: 401, json: {} })
      : route.fulfill({ json: { ...sample, role: who } });
    return route.fulfill({ status: 404, json: {} });
  });
  return writes;
}

async function languages(target: Locator, en: string, vi: string) {
  await expect(target).toContainText(en);
  await expect(target).toContainText(vi);
  await expect(target.locator('[lang="en"]').first()).toBeVisible();
  await expect(target.locator('[lang="vi"]').first()).toBeVisible();
}

const english = (p: Page) => p.locator(".site-header").getByRole("button", { name: /显示英文/ });
const vietnamese = (p: Page) => p.locator(".site-header").getByRole("button", { name: /显示越南语/ });
const fits = async (p: Page) => expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

test("登录页、导航和预习随语言开关变化，保留已输入的口令", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const writes = await state(page, "guest");
  await page.goto("/");
  const topic = page.locator('nav a[href="/topics"]');
  const login = page.locator(".login button");
  const picker = page.locator(".welcome-languages");
  const choose = (lang: string) => picker.locator(`[lang="${lang}"]`).click();
  await expect(picker.locator("button")).toHaveCount(3);
  await expect(picker.locator('[aria-pressed=true]')).toHaveText("中文");
  await expect(topic).toHaveAccessibleName("话题");
  await expect(login).toHaveAccessibleName("进来聊");
  const example = crypto.randomUUID();
  await page.locator("#passcode").fill(example);
  await choose("vi");
  await expect(topic).toHaveAccessibleName("Chủ đề");
  await expect(login).toHaveAccessibleName("Đăng nhập");
  await expect(page.locator("#passcode")).toHaveValue(example);
  await expect(page.locator(".landing [lang=en]")).toHaveCount(0);
  await fits(page);
  await choose("en");
  await expect(picker.locator('[aria-pressed=true]')).toHaveText("English");
  await expect(topic).toHaveAccessibleName("Topics");
  await expect(login).toHaveAccessibleName("Sign in");
  await expect(page.locator("#passcode")).toHaveValue(example);
  await choose("zh-CN");
  await expect(login).toHaveAccessibleName("进来聊");
  await choose("en");
  await page.reload();
  await expect(login).toHaveAccessibleName("Sign in");
  await expect(page.locator("#passcode")).toHaveValue("");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.evaluate(() => localStorage.getItem("display"))).toBeNull();
  await topic.click();
  await expect(page.locator(".floor:nth-last-child(-n+10) .window")).toHaveCount(50);
  await expect(page.locator(".window")).toHaveCount(60);
  await languages(topic, "Topics", "Chủ đề");
  await vietnamese(page).click();
  await expect(topic).toHaveAccessibleName("话题 Topics");
  await page.locator(".window").first().click();
  await expect(page.locator(".topic")).toBeVisible();
  await expect(page.locator(".topic [lang=vi]")).toHaveCount(0);
  await expect(page.locator(".scene-open")).toHaveAccessibleName(/Picture talk/);
  await fits(page);
  await page.locator(".wordmark").click();
  await expect(picker.locator('[aria-pressed=true]')).toHaveText("English");
  await choose("vi");
  await expect(login).toHaveAccessibleName("Đăng nhập");
  await topic.click();
  await expect(topic).toHaveAccessibleName("话题 Topics");
  expect(writes).toEqual([]);
});

test("学员从首页直达学习和复习，越南语可以单独保留，不误评分", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  const writes = await state(page, "learner");
  await page.goto("/");
  const learn = page.locator('.study-paths a[href="/topics"]');
  const review = page.locator('.study-paths a[href="/mistakes"]');
  await expect(learn).toBeInViewport();
  await expect(review).toBeInViewport();
  await languages(learn, "Learn", "Học theo tranh");
  await languages(review, "Review", "Sổ ôn tập");
  await languages(page.locator('nav a[href="/"]'), "Tonight", "Tối nay");
  await languages(page.locator('nav a[href="/growth"]'), "Progress", "Tiến bộ");
  await learn.click();
  await expect(page.locator(".floor:nth-last-child(-n+10) .window")).toHaveCount(50);
  await expect(page.locator(".window")).toHaveCount(60);
  await expect(page.locator(".floor-jump a").last().locator("[lang=vi]")).toBeVisible();
  await fits(page);
  await page.locator('nav a[href="/"]').click();
  await review.click();
  const reveal = page.locator(".review-start");
  await languages(reveal, "Show answer", "Xem đáp án");
  await english(page).click();
  await page.reload();
  await expect(reveal).toHaveAccessibleName("看答案 Xem đáp án");
  await reveal.click();
  await expect(page.locator(".ratings button [lang=vi]")).toHaveCount(3);
  await expect(page.locator(".ratings [lang=en], .site-header nav [lang=en]")).toHaveCount(0);
  await expect(page.locator(".site-footer button")).toHaveAccessibleName("退出登录 Đăng xuất");
  await fits(page);
  expect(writes).toEqual([]);
});

test("选中纠错分类时，中英越三行共用一块选中底色", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  const writes = await state(page, "coach");
  await page.goto("/mistakes");
  const kinds = page.locator(".quick-note .chip");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    for (const kind of [kinds.nth(1), kinds.first()]) {
      await kind.locator("[lang=vi]").click();
      await expect(kind.getByRole("radio")).toBeChecked();
      const label = kind.locator(".ui-label");
      const background = await label.evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(background).not.toBe("rgba(0, 0, 0, 0)");
      const lines = label.locator("[lang]");
      await expect(lines).toHaveCount(3);
      for (const line of await lines.all()) {
        await expect(line).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
        await expect(line).not.toHaveCSS("color", background);
      }
      await fits(page);
    }
  }
  expect(writes).toEqual([]);
});

test("教练在小屏切换语言，备课和试带随开关变化，仍可用键盘进入", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const writes = await state(page, "coach");
  await page.goto("/");
  await languages(page.locator(".try-class"), "practice", "Dạy thử");
  await languages(page.locator("a.prep-jump"), "Prepare", "Soạn bài");
  await languages(page.locator('nav a[href="/updates"]'), "Updates", "Cập nhật");
  await vietnamese(page).click();
  await expect(page.locator(".try-class")).toHaveAccessibleName("试带 1 分钟 1-min practice");
  await page.locator(".try-class").press("Enter");
  await expect(page.locator(".practice-dialog")).toBeVisible();
  await expect(page.locator(".practice-steps [lang=vi]")).toHaveCount(0);
  await expect(page.locator(".practice-steps [lang=en]")).toHaveCount(4);
  await page.keyboard.press("Escape");
  await expect(page.locator(".try-class")).toBeFocused();
  await fits(page);
  expect(writes).toEqual([]);
});

test("学员在小屏第一屏加入课堂，切换语言后题号和板书原样保留", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  const sample = demoState();
  const board = { text: "我在家吃饭。", revision: 1 };
  const lesson = { ...sample.sessions[0]!, id: "demo", topicId: "how-was-today", finishedAt: null, board };
  const writes: string[] = [];
  await page.route("**/api/**", (route) => {
    if (route.request().method() !== "GET") writes.push(route.request().method());
    return route.fulfill({ json: route.request().url().endsWith("/state")
      ? { ...sample, role: "learner", sessions: [lesson] } : { board, phrasesUsed: [] } });
  });
  await page.goto("/");
  const join = page.locator(".join-lesson");
  await expect(join).toBeInViewport({ ratio: 1 });
  await languages(join, "Join lesson", "Vào lớp");
  await join.click();
  await page.locator('[data-step="talk"]').click();
  await page.locator(".opener-controls button").last().click();
  await vietnamese(page).click();
  await expect(page.locator(".opener-controls")).toContainText("问题 2 /");
  await page.locator(".site-header .toggles button").first().click();
  await expect(page.locator(".board-reading")).toHaveText("我在家吃饭。");
  await expect(page.locator(".opener-controls [lang=vi], .board-bar [lang=vi]")).toHaveCount(0);
  await expect(page.locator(".board-bar button")).toHaveAccessibleName("放大黑板 · Expand blackboard");
  await english(page).click();
  await expect(page.locator(".opener-controls button").last()).toHaveAccessibleName("下一个问题");
  await expect(page.locator(".opener-controls")).toContainText("问题 2 /");
  await fits(page);
  expect(writes).toEqual([]);
});

test("登录页单语和课堂多语分别记忆，课次链接和星星读屏名称跟着切换", async ({ page }) => {
  const sample = demoState();
  let logged = false;
  await page.route("**/api/state", (r) => logged ? r.fulfill({ json: sample }) : r.fulfill({ status: 401, json: {} }));
  await page.route("**/api/login", (r) => { logged = true; return r.fulfill({ json: {} }); });
  await page.route("**/api/logout", (r) => { logged = false; return r.fulfill({ json: {} }); });
  await page.goto("/");
  await page.locator(".welcome-languages [lang=vi]").click();
  await page.locator("#passcode").fill(crypto.randomUUID());
  await page.locator(".login button").click();
  await languages(page.locator('.study-paths a').first(), "Learn", "Học");
  await expect(page.locator(".welcome-languages")).toHaveCount(0);
  await english(page).click();
  await page.locator(".learner-recap").click();
  const recap = page.locator(".recap > .muted a").first();
  await expect(recap.locator("[lang=vi]")).toBeVisible();
  await expect(recap.locator("[lang=en]")).toHaveCount(0);
  await expect(page.locator(".star-list")).toHaveAccessibleName(/颗星 · [0-3] sao$/);
  await page.locator(".site-footer button").click();
  await expect(page.locator(".login button")).toHaveAccessibleName("Đăng nhập");
  await expect(page.locator(".welcome-languages [aria-pressed=true]")).toHaveText("Tiếng Việt");
});
