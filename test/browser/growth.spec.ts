import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test("学员能看自己的全部场次和统计，超时只标记，不丢星星或晚数", async ({ page }) => {
  const snap = demoState();
  const mostRecent = snap.sessions[0]!;
  mostRecent.finishedAt = mostRecent.heldOn + "T13:00:01Z";
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/growth");
  await expect(page.locator(".history li")).toHaveCount(44);
  await expect(page.locator(".overview .excluded")).toContainText("1 场");
  await expect(page.locator(".history li").first()).toContainText("未计时长");
  await expect(page.locator(".history li").nth(1)).not.toContainText("未计时长");
  await expect(page.locator(".totals dd").first()).toHaveText("44");
  await expect(page.locator(".totals dd").nth(2)).toHaveText("86");
  await expect(page.locator(".summary-counts")).toContainText("真改了 1 句");
  await expect(page.locator("a[download]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("空数据库的成长页有零值和开聊入口，只有教练能看到导出", async ({ page }) => {
  const snap = {
    ...demoState(), role: "coach", sessions: [], reviews: [], mistakes: [], reviewCount: 0, relapses: [],
  };
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/growth");
  await expect(page.locator(".growth-charts svg")).toHaveCount(0);
  await expect(page.locator(".totals dd")).toHaveText(["0", "0", "0", "0"]);
  await expect(page.locator("main")).not.toContainText(/NaN|undefined/);
  await expect(page.locator("main .empty a[href='/']")).toBeVisible();
  await expect(page.locator("a[download]")).toHaveAttribute("href", "/api/export");
});

test("固定三个月演示数据，SVG 标记、三语说明、明细表都与手算一致", async ({ page }) => {
  const snap = demoState();
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/growth");
  const charts = page.locator(".chart");
  await expect(charts).toHaveCount(4);
  for (const chart of await charts.all()) {
    await expect(chart.getByRole("img")).toHaveAccessibleName(/.+/);
    await expect(chart.locator("p [lang=vi]")).toBeVisible();
    const problems = await chart.locator("svg").evaluate((svg) => {
      const frame = svg.getBoundingClientRect();
      const labels = Array.from(svg.querySelectorAll("text"), (t) => t.getBoundingClientRect());
      return labels.filter((box, i) =>
        box.top < frame.top - 0.5 || box.bottom > frame.bottom + 0.5 ||
        box.left < frame.left - 0.5 || box.right > frame.right + 0.5 ||
        labels.slice(i + 1).some((other) =>
          box.left < other.right - 1 && box.right > other.left + 1 &&
          box.top < other.bottom - 1 && box.bottom > other.top + 1,
        ),
      ).length;
    });
    expect(problems).toBe(0);
    await chart.locator("summary").click();
    await expect(chart.getByRole("table")).toBeVisible();
    expect(await chart.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
  }

  const nights = page.locator(".chart-nights");
  await expect(nights.locator("p")).toContainText("3 晚，共 151 分钟");
  await expect(nights.locator("svg > g").last().locator("text")).toHaveText("3");
  await expect(nights.locator("tbody tr").first().locator("th,td")).toHaveText(["2026-09-07", "3", "151", "0"]);

  const reviews = page.locator(".chart-reviews");
  await expect(reviews.locator("p")).toContainText("24 次脱口而出（80%）");
  await expect(reviews.locator("svg > g").last().locator("text")).toHaveText("80%");
  await expect(reviews.locator("tbody tr").first().locator("th,td")).toHaveText(["2026-09-07", "24 / 30", "80%", "30 / 0 / 0"]);
  await expect(reviews.locator("tbody tr").nth(1).locator("th,td")).toHaveText(["2026-08-31", "29 / 40", "72.5%", "20 / 20 / 0"]);

  const guesses = page.locator(".chart-guesses");
  await expect(guesses.locator("svg > g").last().locator("rect")).toHaveCount(0);
  await expect(guesses.locator("svg > g").last()).toContainText("1 / 1 / 1 场");
  await expect(guesses.locator("tbody tr").first().locator("th,td")).toHaveText(["2026-09", "1", "1", "1", "1"]);
  await expect(guesses.locator("svg")).toContainText("23.1% / 53.8% / 23.1%");
  await expect(guesses.locator("tbody tr").nth(1).locator("small")).toHaveText(["23.1%", "53.8%", "23.1%"]);

  const types = page.locator(".chart-kinds");
  await expect(types.locator("p")).toContainText("2241 分钟");
  await expect(types.locator("svg > g").first()).toContainText("33 / 0");
  await expect(types.locator("tbody tr").first().locator("td")).toHaveText(["33", "5", "0"]);
  await expect(types.locator("tbody tr").filter({ hasText: "用词" }).locator("td")).toHaveText(["11", "2", "1"]);
});

test("样本不够时显示事实，不画空图、不把没记录当成零", async ({ page }) => {
  const snap = demoState();
  snap.sessions = snap.sessions.slice(0, 1);
  snap.mistakes = [];
  snap.reviews = snap.reviews.slice(0, 9);
  snap.reviewCount = 9;
  snap.relapses = [];
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/growth");
  await expect(page.locator(".chart")).toHaveCount(4);
  await expect(page.locator(".chart svg")).toHaveCount(1);
  await expect(page.locator(".chart-reviews")).toContainText("评了 9 次");
  await expect(page.locator(".chart-guesses")).toContainText("记满 4 场");
  await expect(page.locator(".growth-charts")).not.toContainText(/NaN|undefined|Infinity/);
});
