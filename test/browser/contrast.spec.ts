import { expect, test } from "@playwright/test";
import { floor11 } from "../../content/topics/floor11.ts";
import { lessons } from "../../content/listening.ts";
import { SCENES } from "../../content/scenes.ts";
import { demoState } from "../demo-state.mjs";

for (const topic of floor11) {
  test(topic.title.zh + " 从最近更新按图进课，听辨卡与本课对应，不自动播放", async ({ page }) => {
    const snap = { ...demoState(), role: "coach" };
    const writes: string[] = [];
    const media: string[] = [];
    page.on("request", (r) => {
      if (r.resourceType() === "media" || r.url().match(/\/listening\/.*\.(ogg|mp3|webm|mp4|vtt)$/)) media.push(r.url());
    });
    await page.route("**/api/**", (r) => {
      if (r.request().method() !== "GET") writes.push(r.request().method());
      return r.fulfill({ json: snap });
    });
    await page.setViewportSize({ width: 320, height: 670 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/updates");
    await page.getByRole("link", { name: "去十一楼练听辨" }).click();
    await expect(page.locator('.floor-jump a[href="#floor-11"]')).toHaveAccessibleName("11 楼 听清再确认 Listen and confirm Nghe kỹ rồi xác nhận");
    const floor = page.locator("#floor-11");
    await expect(floor).toBeFocused();
    await expect(floor.locator(".window")).toHaveCount(5);
    await expect(floor.locator(".window.boss.locked")).toHaveCount(1);
    await floor.locator('a[href="/topics/' + topic.id + '"]').press("Enter");
    await expect(page.locator(".topic-copy")).toContainText(topic.title.vi);
    const entry = page.locator("#real-voices");
    await entry.press("Enter");
    const dialog = page.locator(".listen-dialog");
    await expect(dialog.locator("select")).toHaveValue(String(lessons.findIndex((l) => l.topics.includes(topic.id))));
    await expect(dialog.locator(".listen-result")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(entry).toBeFocused();

    await page.locator("#picture-talk").press("Enter");
    await expect(page.locator(".spot")).toHaveCount(3);
    await page.locator(".spot").last().press("Enter");
    await expect(page.locator(".picture-question")).toContainText(SCENES[topic.id]!.spots[2]!.question.vi);
    await page.locator(".picture-actions button").first().press("Enter");
    await expect(page.locator(".picture-example")).toContainText(SCENES[topic.id]!.spots[2]!.example.en);
    await page.keyboard.press("Escape");
    await expect(page.locator("#picture-talk")).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(media).toEqual([]);
    expect(writes).toEqual([]);
  });

  test(topic.title.zh + " 接话再看听感，校对和换句不改记录", async ({ page }) => {
    const snap = demoState();
    const writes: string[] = [];
    await page.route("**/api/**", (r) => {
      if (r.request().method() !== "GET") writes.push(r.request().method());
      return r.fulfill({ json: snap });
    });
    await page.setViewportSize({ width: 360, height: 720 });
    await page.goto("/topics/" + topic.id);
    const section = page.locator(".topic-background");
    const choices = section.locator(".contrast-choices button");
    const answer = section.locator(".contrast-answer");
    await expect(choices.first()).not.toBeVisible();
    await section.locator("summary").press("Enter");
    await expect(choices).toHaveCount(2);
    await expect(answer).toHaveCount(0);
    for (const [i, { cue, clue, reply }] of topic.contrast!.entries()) {
      await expect(choices.nth(i)).toContainText(cue.en);
      await choices.nth(i).evaluate((button) => button.scrollIntoView({ block: "end" }));
      await choices.nth(i).press("Enter");
      await expect(choices.nth(i)).toBeFocused();
      await expect(choices.nth(i)).toBeInViewport();
      await expect(answer.locator("strong")).toBeInViewport({ ratio: 1 });
      await expect(choices.nth(i)).toHaveAttribute("aria-pressed", "true");
      await expect(answer.locator(".contrast-sound b")).toHaveText(cue.sound);
      await expect(answer).toContainText(clue.vi);
      await expect(answer).toContainText(reply.en);
      await expect(answer.locator(".flag-line")).toHaveCount(3);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    }
    await answer.locator(".flag-line").first().press("Enter");
    await expect(page.locator(".flag-dialog")).toContainText(topic.contrast![1].cue.sound);
    await page.keyboard.press("Escape");
    await answer.locator("button.link").press("Enter");
    await expect(choices.first()).toBeFocused();
    await expect(answer).toHaveCount(0);
    await expect(choices.first()).toHaveAttribute("aria-pressed", "false");
    expect(writes).toEqual([]);
  });
}

test("课堂中听完再接客户的话，切语言不换选项，关闭原声仍保留原题和黑板", async ({ page }) => {
  const snap = demoState();
  const session = { ...snap.sessions[0]!, id: "call", topicId: "broken-call", finishedAt: null, phrasesUsed: [],
    board: { revision: 1, text: "电话有点断。" }, hasBoard: true };
  const writes: string[] = [];
  await page.route("**/api/**", (r) => {
    if (r.request().method() !== "GET") writes.push(r.request().method());
    return r.fulfill({ json: { ...snap, sessions: [session] } });
  });
  await page.goto("/session/call");
  await page.locator('[data-step="talk"]').click();
  await page.locator(".opener-controls .primary").click();
  const section = page.locator(".opener .topic-background");
  await section.locator("summary").click();
  const second = section.locator(".contrast-choices button").last();
  await second.click();
  await expect(section.locator(".contrast-sound")).toContainText("tīng bu jiàn");
  await page.getByRole("button", { name: "显示拼音" }).click();
  await page.getByRole("button", { name: "显示英文 EN" }).click();
  await expect(section.locator(".contrast-sound, [lang=en], ruby")).toHaveCount(0);
  await expect(section.locator(".contrast-answer")).toContainText("您看得到吗");
  await expect(section.locator(".contrast-answer")).toContainText(floor11[3]!.contrast![1].reply.vi);
  await page.locator("#real-voices").click();
  await page.locator(".listen-dialog .listen-reveal").click();
  await page.keyboard.press("Escape");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await section.locator("summary").click();
  await expect(page.locator(".opener-controls")).toContainText("问题 2 / 4");
  await expect(page.locator(".board-reading")).toContainText(session.board.text);
  await expect(page.locator(".phrase-checks input:checked")).toHaveCount(0);
  expect(writes).toEqual([]);
});

test("在校对清单按准确的对照句和读音定位，不重算成别的注音", async ({ page }) => {
  const issue = { topicId: "lobby-greeting", markedAt: "2026-12-27T02:00:00Z", markedBy: "learner" };
  const snap = { ...demoState(), role: "coach", issues: [
    { ...issue, id: "h", lineKey: "hear-0", part: "pinyin" },
    { ...issue, id: "r", lineKey: "reply-1", part: "vi" },
  ] };
  await page.route("**/api/state", (r) => r.fulfill({ json: snap }));
  await page.goto("/corrections");
  await expect(page.locator("main")).toContainText("听辨原话 1");
  await expect(page.locator("main")).toContainText("hěn hǎo → hén hǎo");
  await expect(page.locator("main")).toContainText(floor11[0]!.contrast![1].reply.vi);
});

test("从更新跳到楼层，立刻移到第一张图后，页面定位不会再抢走键盘焦点", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 670 });
  await page.route("**/api/state", (route) => route.fulfill({ json: { ...demoState(), role: "coach" } }));
  await page.addInitScript(() => {
    // 模拟到达楼层就把焦点送到第一张图的键盘辅助工具。只动一次。
    let jumped = false;
    document.addEventListener("focusin", (event) => {
      const floor = event.target;
      if (jumped || !(floor instanceof HTMLElement) || floor.id !== "floor-11") return;
      jumped = true;
      floor.querySelector("a")!.focus({ preventScroll: true });
    });
  });
  await page.goto("/updates");
  await page.getByRole("link", { name: "去十一楼练听辨" }).click();
  const first = page.locator("#floor-11 .window").first();
  await expect(first).toBeVisible();
  await page.evaluate(async () => {
    const doc = document as Document & { activeViewTransition?: { finished: Promise<unknown> } };
    await doc.activeViewTransition?.finished;
    await new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
  });
  await expect(first).toBeFocused();
  // 直接按回车，不让定位器代替用户重新选中链接。
  await page.keyboard.press("Enter");
  await expect(page.locator(".topic-copy")).toContainText(floor11[0]!.title.vi);
});
