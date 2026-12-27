import { expect, test, type Page } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";
import type { Mistake, Role, Snapshot } from "../../shared/types.ts";
import { demoState } from "../demo-state.mjs";

const friday = "2027-01-01";
const saturday = "2027-01-02";
const sunday = "2027-01-03";
const lastMonth = "2026-12-23";
const topic = TOPICS[0]!;
const phrase = topic.phrases[0]!;

async function setup(page: Page, role: Role = "learner") {
  const snap = demoState() as Snapshot;
  const sessions = [saturday, saturday, friday, lastMonth].map((heldOn, i) => ({
    ...snap.sessions[0]!, id: "s" + i, heldOn, topicId: topic.id,
    startedAt: heldOn + "T10:00:00Z", finishedAt: heldOn + "T10:35:00Z",
    feedback: "示例反馈" + i, hasBoard: true, takeaways: i === 1 || i === 3 ? [phrase.zh] : [],
  }));
  const note = (id: string, createdOn: string, overrides: Partial<Mistake> = {}): Mistake => ({
    ...snap.mistakes[0]!, id, createdOn, createdAt: createdOn + "T10:30:00Z", sessionId: null, box: 5,
    dueOn: null, kind: "order", said: "我跑步昨天。", better: "我昨天跑步了。", note: "示例说明", ...overrides,
  });
  Object.assign(snap, {
    today: sunday, role, sessions,
    mistakes: [
      note("m0", saturday, { sessionId: "s0" }),
      note("m1", friday, { sessionId: "s2", said: "我要明天去。" }),
      note("m2", lastMonth, { box: 1, dueOn: friday, said: "我看书明天。" }),
    ],
    takeaways: [note("t", lastMonth, { targetTopicId: topic.id, sessionId: "s3", said: phrase.vi, better: phrase.zh })],
    reviews: [], relapses: [], reviewCount: 0, undoReviewId: null,
  });
  const writes: string[] = [], boards: string[] = [];
  await page.route("**/api/**", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (r.request().method() !== "GET") { writes.push(path); return r.abort(); }
    if (path === "/api/state") return r.fulfill({ json: snap });
    if (path.endsWith("/board")) {
      boards.push(path);
      return r.fulfill({ json: { text: "示例板书" + path.split("/")[3], revision: 1 } });
    }
    return r.fulfill({ status: 404, json: {} });
  });
  return { writes, boards, snap };
}

test("从今晚点日期，周末连续加练两天，补过和未到期的句子都能翻，返回今日仍是同一张到期卡", async ({ page }) => {
  const { writes, boards } = await setup(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const week = page.locator(".week");
  await expect(week.locator("a")).toHaveCount(7);
  await expect(week.locator(".on a")).toHaveCount(2);
  await expect(week.locator("[aria-current=date]")).toHaveAttribute("href", "/mistakes#day-" + sunday);
  await week.locator("a").nth(4).click();
  await expect(page.locator(".day-switch h2")).toHaveText(friday);
  await expect(page.locator(".day-lesson")).toHaveCount(1);
  await expect(page.locator(".review-said")).toContainText("我要明天去");
  await expect(page.locator(".practice-heading [role=status]")).toHaveText("1 / 2");
  await page.locator(".day-actions button").last().click();
  await expect(page.locator(".review-card")).toContainText("这天到期，待复习");
  await page.locator(".review-start").press("Enter");
  await expect(page.locator(".review-better")).toBeFocused();
  await expect(page.locator(".ratings")).toHaveCount(0);
  await expect(page.locator(".day-newer")).toHaveAttribute("href", "/mistakes#day-" + saturday);
  await expect(page.locator(".day-continue")).toHaveAttribute("href", "/mistakes#day-" + saturday);
  await page.locator(".day-continue").click();
  await expect(page.locator(".day-switch h2")).toHaveText(saturday);
  await expect(page.locator(".day-lesson")).toHaveCount(2);
  await expect(page.locator(".review-better")).not.toBeVisible();
  await expect(page.locator(".review-said")).toContainText("我跑步昨天");
  await page.locator(".pick-card select").selectOption("t");
  await expect(page.locator(".review-said")).toContainText(phrase.vi);
  await expect(page.locator(".review-said")).toContainText(phrase.en);
  await expect(page.locator(".review-better")).not.toBeVisible();
  await page.locator(".review-start").click();
  await expect(page.locator(".review-better")).toBeVisible();
  await page.locator(".day-actions button").last().click();
  await expect(page.locator(".review-better")).not.toBeVisible();
  expect(boards).toEqual([]);
  const second = page.locator(".day-lesson").last();
  await second.locator("summary").nth(1).click();
  await expect(second.locator("blockquote")).toHaveText("示例反馈1");
  await second.locator("summary").first().click();
  await expect(second.locator(".saved-board .board-reading")).toBeVisible();
  await page.locator(".day-lesson").first().locator("summary").first().click();
  await expect(page.locator(".board-reading")).toHaveCount(2);
  expect(boards).toEqual(["/api/sessions/s1/board", "/api/sessions/s0/board"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator(".notebook-dates a").click();
  await expect(page.locator(".review-card")).toContainText("今天还剩 1 句");
  await expect(page.locator(".review-said")).toContainText("我看书明天");
  await expect(page.locator(".ratings")).toHaveCount(1);
  expect(writes).toEqual([]);
});

test("教练从错句本跨年翻月，键盘切换，空白日能找相邻资料，刷新和返回保留日期", async ({ page }) => {
  const { writes } = await setup(page, "coach");
  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto("/mistakes");
  const trigger = page.locator("#review-dates");
  await trigger.press("Enter");
  const picker = page.locator(".date-dialog");
  await expect(picker.locator(".calendar-days .available")).toHaveCount(2);
  await expect(picker.locator(".calendar-days button").nth(3)).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await picker.locator(".calendar-tools button").first().click();
  await expect(picker.locator(".calendar-tools select")).toHaveValue("2026-12");
  const target = picker.locator(".calendar-days button.available");
  await target.press("ArrowRight");
  await expect(picker.locator(".calendar-days button:focus time")).toHaveAttribute("datetime", "2026-12-24");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(page.locator(".day-switch h2")).toHaveText(lastMonth);
  await expect(page.locator(".day-older")).toHaveCount(0);
  await expect(page.locator(".day-lesson a").first()).toHaveAttribute("href", "/session/s3");
  await page.reload();
  await expect(page.locator(".day-switch h2")).toHaveText(lastMonth);
  await trigger.click();
  await picker.locator("select").selectOption("2027-01");
  await picker.locator("[aria-current=date]").click();
  await expect(page.locator(".no-day")).toContainText("这天还没有复习资料");
  await expect(page.locator(".day-newer, .day-lesson, .review-card")).toHaveCount(0);
  await page.locator(".no-day a").click();
  await expect(page.locator(".day-switch h2")).toHaveText(saturday);
  await page.goBack();
  await expect(page.locator(".no-day")).toBeVisible();
  await page.goBack();
  await expect(page.locator(".day-switch h2")).toHaveText(lastMonth);
  expect(writes).toEqual([]);
});

test("手机从今晚翻日历选更早的资料。同步新增、删除和三语开关都不泄露答案或切错卡", async ({ page }) => {
  const { writes, snap } = await setup(page);
  await page.setViewportSize({ width: 320, height: 660 });
  await page.goto("/");
  await page.locator("#review-dates").click();
  await expect(page.locator(".calendar-recent button")).toHaveCount(3);
  await page.locator(".calendar-recent button").first().click();
  await page.locator(".day-actions button").last().click();
  await expect(page.locator(".review-said")).toContainText(phrase.vi);
  await page.locator(".toggles button").last().click();
  await expect(page.locator(".review-said")).not.toContainText(phrase.vi);
  await expect(page.locator(".review-said")).toContainText(phrase.en);
  await page.locator(".toggles button").nth(1).click();
  await expect(page.locator(".review-said")).toContainText(phrase.vi);
  await expect(page.locator(".review-better")).not.toBeVisible();
  await expect(page.locator(".day-switch [lang=en], .day-switch [lang=vi]")).toHaveCount(0);
  const sync = () => page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  snap.mistakes.unshift({ ...snap.mistakes[0]!, id: "more", said: "新增示例" });
  await sync();
  await expect(page.locator(".practice-heading [role=status]")).toHaveText("3 / 3");
  await expect(page.locator(".review-said")).toContainText(phrase.vi);
  await page.locator(".day-actions button").first().click();
  await expect(page.locator(".review-said")).toContainText("我跑步昨天");
  snap.mistakes = snap.mistakes.filter((m) => m.id !== "m0");
  await sync();
  await expect(page.locator(".practice-heading [role=status]")).toHaveText("1 / 2");
  await expect(page.locator(".day-review")).not.toContainText("我跑步昨天");
  await expect(page.locator(".review-said")).toContainText("新增示例");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toMatch(/新增示例|我跑步昨天|示例板书/);
  expect(writes).toEqual([]);
});

test("无学习记录时，本周每一天都能打开，错句本、日历和返回入口可用", async ({ page }) => {
  const { writes, snap } = await setup(page);
  Object.assign(snap, { mistakes: [], sessions: [], takeaways: [] });
  await page.goto("/");
  await page.locator(".week li a").first().click();
  await expect(page.locator(".no-day")).toBeVisible();
  await expect(page.locator(".day-switch a")).toHaveCount(0);
  await page.locator("#review-dates").click();
  await expect(page.locator(".calendar-days button")).toHaveCount(31);
  await expect(page.locator(".calendar-recent button")).toHaveCount(0);
  await page.locator(".date-dialog .close-dialog").click();
  await page.locator(".day-return a").last().click();
  await expect(page.locator("#all-notes")).toBeFocused();
  await expect(page.locator("#all-notes")).toContainText("全部 0 句");
  expect(writes).toEqual([]);
});
