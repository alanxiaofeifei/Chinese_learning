import { expect, test, type Page } from "@playwright/test";
import { TOPICS } from "../../content/index.ts";

async function login(page: Page, role: string) {
  await page.goto("/");
  await page.locator("#passcode").fill(role + "-local");
  await page.locator(".login button").click();
  await expect(page.locator(".tonight")).toBeVisible();
}

test("手机学员标记越南语，教练标拼音、复制清单、处理并确认校对", async ({ page, browser, browserName, baseURL }) => {
  const topic = TOPICS[0]!;
  const path = "/topics/" + topic.id;
  await page.goto(path);
  await expect(page.locator(".topic")).toBeVisible();
  await expect(page.locator(".flag-line")).toHaveCount(0);
  const phone = await browser.newPage({
    baseURL, storageState: test.info().project.use.storageState, viewport: { width: 390, height: 844 }, colorScheme: "dark",
    reducedMotion: test.info().project.use.reducedMotion,
  });
  await login(phone, "learner");
  await phone.goto(path);
  // 第 1 课已完成 AI 校对，初始不显示默认“还没校对”标记。
  await expect(phone.locator(".proof-status")).toHaveCount(0);
  await expect(phone.locator(".topic .flag-line")).toHaveCount(
    3 + topic.openers.length + topic.phrases.length + topic.upgrades.length * 2,
  );
  await phone.locator(".lines").last().locator(".flag-line").first().click();
  await expect(phone.getByRole("dialog").getByRole("button", { name: /中文/ })).toBeFocused();
  await phone.keyboard.press("Escape");
  await expect(phone.locator(".lines").last().locator(".flag-line").first()).toBeFocused();
  await phone.keyboard.press("Enter");
  for (let i = 0; i < 10; i++) {
    await expect(phone.getByRole("dialog").getByRole("button", { name: /中文/ })).toBeFocused();
    await phone.keyboard.press("Escape");
    await phone.keyboard.press("Enter");
  }
  await phone.getByRole("dialog").getByRole("button", { name: /越南语/ }).click();
  await expect(phone.locator(".flag-line.marked")).toHaveCount(1);
  // 收到新待改反馈后重新提醒，但学员不能代替教练确认或查看待改清单。
  await expect(phone.locator(".proof-status")).toContainText("还没校对");
  await expect(phone.locator(".proof-status button")).toHaveCount(0);
  await expect(phone.locator("a[href='/corrections']")).toHaveCount(0);
  await login(page, "coach");
  await page.goto(path);
  await expect(page.locator(".proof-status")).toContainText("待改 1 处");
  await page.locator(".lines").first().locator(".flag-line").first().click();
  await page.getByRole("dialog").getByRole("button", { name: /拼音/ }).click();
  await expect(page.locator(".proof-status")).toContainText("待改 2 处");
  await expect(page.locator(".proof-status button")).toHaveCount(0);
  await page.locator(".proof-status a").click();
  const list = page.locator(".corrections");
  await expect(list.locator("li")).toHaveCount(2);
  // WebKit 通过真实点击授权写入，只需显式授权读取。两个引擎都核对实际剪贴板的全部内容。
  const permissions = browserName === "webkit" ? ["clipboard-read"] : ["clipboard-read", "clipboard-write"];
  await page.context().grantPermissions(permissions);
  await list.getByRole("button", { name: /复制全部/ }).click();
  await expect(list.getByRole("status")).toContainText("已复制");
  const lines = await page.evaluate(() => navigator.clipboard.readText());
  expect(lines).toContain(topic.phrases[0]!.vi);
  expect(lines).toContain("拼音");
  expect(lines).toContain(topic.openers[0]!.zh);
  expect(lines).not.toContain("下次注意");
  await list.getByRole("button", { name: "已改好" }).first().click();
  await expect(list.locator("li")).toHaveCount(1);
  await list.getByRole("button", { name: "已改好" }).click();
  await expect(list).toContainText("没有待改项");
  await page.goto(path);
  await expect(page.locator(".proof-status")).toHaveCount(0);
  await phone.reload();
  await expect(phone.locator(".site-footer")).toBeVisible();
  await expect(phone.locator(".topic")).toBeVisible();
  await expect(phone.locator(".proof-status")).toHaveCount(0);
  await phone.goto("/mistakes");
  const privateCard = phone.locator(".mistake").first();
  await privateCard.locator(".flag-line").click();
  await phone.getByRole("dialog").getByRole("button", { name: /中文/ }).click();
  await expect(privateCard.locator(".flag-line")).toContainText("已标记");
  await page.goto("/corrections");
  const note = list.locator("li").first();
  const correction = await note.locator("p").first().innerText();
  expect(correction).toBeTruthy();
  await list.getByRole("button", { name: /复制全部/ }).click();
  await expect(list.getByRole("status")).toContainText("已复制");
  const safe = await page.evaluate(() => navigator.clipboard.readText());
  expect(safe).toContain("私人内容");
  expect(safe).not.toContain(correction);
  await note.getByRole("button", { name: "修改错句" }).click();
  await expect(note.locator("form")).toBeVisible();
  await note.getByRole("button", { name: "取消" }).click();
  await note.getByRole("button", { name: "已改好" }).click();
  await expect(list).toContainText("没有待改项");
  await phone.close();
});
