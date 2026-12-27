import { expect, test, type Page } from "@playwright/test";
import { dishes } from "../../content/cuisines.ts";
import { floor12 } from "../../content/topics/floor12.ts";
import { demoState } from "../demo-state.mjs";

async function browse(page: Page, role: "learner" | "coach") {
  const writes: string[] = [];
  const snap = { ...demoState(), role };
  await page.route("**/api/**", (r) => {
    if (r.request().method() !== "GET") writes.push(r.request().method());
    return r.fulfill({ json: snap });
  });
  return writes;
}

test("小屏三语猜菜、先说再揭晓、切换菜品和校对，返回时焦点仍在原处", async ({ page }) => {
  const writes = await browse(page, "coach");
  await page.setViewportSize({ width: 320, height: 670 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/updates");
  await page.getByRole("link", { name: /去十二楼聊中国菜/ }).click();
  const floor = page.locator("#floor-12");
  await expect(floor).toBeFocused();
  await expect(floor.locator(".window")).toHaveCount(5);
  await expect(floor.locator(".window.boss.locked")).toHaveCount(1);
  await floor.locator('a[href="/topics/eight-cuisines"]').press("Enter");
  const entry = page.locator("#cuisine-menu");
  await entry.press("Enter");
  const menu = page.locator(".food-dialog[open]");
  const choices = menu.locator(".dish-grid button");
  await expect(choices).toHaveCount(8);
  await expect(choices.nth(1)).toContainText("Đậu phụ Ma Bà");
  await menu.locator(".menu-intro button").click();
  await expect(menu.locator(".tile-copy")).toHaveCount(0);
  await choices.first().press("Enter");

  for (const [i, dish] of dishes.entries()) {
    const prompt = menu.locator(".menu-dialogue .primary");
    await expect(menu.locator(".menu-dish h3")).toBeFocused();
    await expect(menu.locator(".menu-photo")).toHaveAttribute("src", "/dishes/" + dish.id + ".webp");
    await expect(menu.locator(".menu-dish rt").first()).toBeVisible();
    await expect(menu.locator(".menu-taste")).toContainText(dish.taste.en);
    await expect(menu.locator(".menu-ask")).toContainText(dish.ask.vi);
    await expect(menu.locator(".menu-answer")).toHaveCount(0);
    await expect(prompt).toHaveAttribute("aria-expanded", "false");
    await prompt.click();
    await expect(menu.locator(".menu-answer")).toContainText(dish.answer.vi);
    await expect(prompt).toHaveAttribute("aria-expanded", "true");
    await expect(menu.locator(".menu-switch")).toBeInViewport({ ratio: 1 });
    if (i === 3) {
      await menu.locator(".menu-answer .flag-line").click();
      await expect(menu.locator(".flag-dialog[open]")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(menu.locator(".flag-dialog[open]")).toHaveCount(0);
      await expect(menu).toBeVisible();
    }
    expect(await menu.locator(".menu-scroll").evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    if (i < dishes.length - 1) await menu.locator(".menu-switch button").last().click();
  }
  await menu.locator(".menu-switch button").first().click();
  await expect(choices.last()).toBeFocused();
  await expect(choices.last()).toBeInViewport();
  await expect(menu.locator(".menu-intro button")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(entry).toBeFocused();
  expect(writes).toEqual([]);
});

test("越南语快捷入口和逐步指引都能到图菜单，再点一句中餐采访听完", async ({ page }) => {
  const writes = await browse(page, "learner");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/topics");
  await page.locator(".guide-launch").click();
  await page.locator(".guide-tools [lang=vi]").click();
  const shortcuts = page.locator(".guide-paths");
  await expect(shortcuts.locator('a[href="/shadow"]')).toHaveText("Nói đuổi");
  await expect(shortcuts.locator('a[href="/topics#floor-12"]')).toHaveText("Món Hoa");
  await page.locator(".guide-actions button").last().click();
  await shortcuts.getByRole("link", { name: "8 trường phái" }).click();
  await expect(page.locator("#cuisine-menu")).toBeFocused();
  await page.locator(".guide-launch").click();
  await page.locator(".guide-actions .primary").click();
  const card = page.locator(".walk-card");
  for (const step of [1, 2, 3, 4]) {
    await expect(card).toHaveAttribute("data-step", String(step));
    if (step === 4) await expect(card).toContainText("Chọn món rồi thử đối đáp");
    await card.locator(".primary").click();
    if (step > 2) {
      await expect(page.locator(step === 3 ? ".scene-dialog[open]" : ".dish-grid")).toBeVisible();
      await page.keyboard.press("Escape");
    }
  }
  await expect(card).toHaveAttribute("data-step", "5");
  await expect(card).toContainText("Quay lại bài học");
  await page.keyboard.press("Escape");
  await page.locator('.food-voices a[href="/shadow/cuisine"]').click();
  await expect(page.locator(".shadow-play")).toHaveCount(5);
  await page.locator(".shadow-play").nth(2).click();
  await expect(page.locator(".shadow-desk audio")).toHaveAttribute("src", "/shadow/cuisine-3.mp3");
  await expect(page.locator(".shadow-grid")).toHaveAttribute("data-stage", "ended", { timeout: 10000 });
  await page.locator(".shadow-back").click();
  await expect(page.locator("#food-voices")).toBeFocused();
  await expect(page).toHaveURL(/\/topics\/eight-cuisines#food-voices$/);
  expect(writes).toEqual([]);
});

test("五个话题都可预习问题和原声，相关音频不会自行播放", async ({ page }) => {
  const writes = await browse(page, "learner");
  const media: string[] = [];
  page.on("request", (r) => { if (r.resourceType() === "media") media.push(r.url()); });
  for (const topic of floor12) {
    await page.goto("/topics/" + topic.id);
    await expect(page.locator(".topic-copy")).toContainText(topic.title.vi);
    await expect(page.locator(".topic")).toContainText(topic.openers[0]!.en);
    await expect(page.locator(".topic")).toContainText(topic.phrases.at(-1)!.vi);
    const links = page.locator(".food-voices a");
    await expect(links.first()).toBeVisible();
    if (topic.id === "hotpot-client") await expect(links.first()).toHaveAttribute("href", "/shadow/hotpot");
    if (topic.id === "eight-cuisines") await expect(links.nth(1)).toHaveAttribute("href", "/shadow/tofu");
    if (topic.boss) await expect(links.first()).toHaveAttribute("href", "/shadow/roujiamo");
    await expect(page.locator('a[href="/shadow/lesson/' + topic.id + '"]')).toBeVisible();
  }
  expect(media).toEqual([]);
  expect(writes).toEqual([]);
});

test("开聊时可以看菜，返回后接着原来的问题和板书", async ({ page }) => {
  const snap = demoState();
  snap.role = "coach";
  const board = { text: "花椒麻，辣椒辣。", revision: 1 };
  snap.sessions = [{ ...snap.sessions[0]!, id: "meal", topicId: "eight-cuisines", finishedAt: null, board }];
  const writes: string[] = [];
  await page.route("**/api/**", (r) => {
    if (r.request().method() !== "GET") writes.push(r.request().method());
    return r.fulfill({ json: r.request().url().endsWith("/board") ? board : snap });
  });
  await page.goto("/session/meal");
  await page.locator('[data-step="talk"]').click();
  await page.locator(".opener-controls .primary").click();
  await page.locator("#cuisine-menu").click();
  await page.locator(".dish-grid button").nth(1).click();
  await expect(page.locator(".menu-dish")).toContainText("Mapo tofu");
  await page.locator(".food-dialog .close-dialog").click();
  await expect(page.locator(".opener-controls")).toContainText("问题 2 / 4");
  await expect(page.locator(".live-main > .blackboard textarea")).toHaveValue(board.text);
  await page.locator(".guide-launch").click();
  await expect(page.locator('.guide-paths a[href$="#cuisine-menu"]')).toHaveAttribute("target", "_blank");
  expect(writes).toEqual([]);
});
