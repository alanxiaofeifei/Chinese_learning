import { expect, test } from "@playwright/test";
import { demoState } from "../demo-state.mjs";

test("手机小结按周回看，关闭翻译开关时分享卡仍为三语，可以换好句，空周不催促", async ({ page }) => {
  const snap = demoState();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/growth");
  await page.getByRole("button", { name: "显示越南语" }).click();
  await page.getByRole("button", { name: "显示英文" }).click();
  await page.locator(".week-share > summary").click();
  const card = page.locator(".week-note");
  await expect(card).toContainText("聊了 3 晚 · 151 分钟");
  await expect(card).toContainText("我开了灯，顺手把门锁上了。");
  await expect(card).toContainText("语序");
  await expect(card).toContainText("量词");
  await expect(card.locator("header [lang=vi]").last()).toContainText("3 buổi");
  await expect(card.locator("header [lang=en]").last()).toContainText("3 nights");
  await expect(card.locator("select,button,input")).toHaveCount(0);
  for (const select of await page.locator(".week-share select").all()) {
    expect(await select.evaluate((node) => node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  }
  const before = await card.locator("section strong").textContent();
  await page.locator(".pick-phrase select").selectOption({ index: 1 });
  await expect(card.locator("section strong")).not.toHaveText(before!);
  expect(await card.evaluate((n) => n.scrollHeight)).toBeLessThan(844);
  await page.locator(".week-share select").first().selectOption("2026-07-06");
  await expect(card).toContainText("聊了 0 晚");
  await expect(card).not.toContainText(/下周留意|本周好句|加油|还差|继续努力/);
  await expect(card).not.toContainText("我开了灯，顺手把门锁上了。");
  await expect(page.locator(".pick-phrase")).toHaveCount(0);
});
