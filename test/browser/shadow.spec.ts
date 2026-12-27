import { test, expect, type Page, type Locator } from "@playwright/test";
import { headerFor, VOICE_RATE } from "../../shared/voice.ts";
import { passages } from "../../content/shadow.ts";

const grid = (p: Page) => p.locator(".shadow-grid");
const lines = (p: Page) => p.locator(".shadow-play");
const audio = (p: Page) => p.locator(".shadow-desk audio");
const dialog = (p: Page) => p.locator(".shadow-dialog[open]");
const stage = (p: Page, value: string) => expect(grid(p)).toHaveAttribute("data-stage", value, { timeout: 9000 });
const button = (p: Page, value: string) => dialog(p).getByRole("button", { name: new RegExp(value) });
const completed = (p: Page) => p.evaluate(() => document.body.dataset.finished ?? "");
async function selectFile(input: Locator, name = "demo.wav", contents?: string) {
  await input.evaluate((el: HTMLInputElement, { name, contents, header, bytes }) => {
    const selected = new DataTransfer();
    const type = name.endsWith(".txt") ? "text/plain" : "audio/wav";
    selected.items.add(new File(contents ? [contents] : [new Uint8Array(header), new Uint8Array(bytes)], name, { type }));
    el.files = selected.files;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }, { name, contents, header: Array.from(headerFor(VOICE_RATE * 2)), bytes: VOICE_RATE * 4 });
}

async function login(p: Page, role: "coach" | "learner") {
  await p.goto("/");
  await p.locator("#passcode").fill(role + "-local");
  await p.locator(".login button").click();
  await expect(p.locator(".tonight")).toBeVisible();
}

async function observe(p: Page) {
  await p.addInitScript(() => {
    // WebKit 缓冲恢复也会产生 playing。每次完整读完，以捕获阶段的 ended 为准。
    document.addEventListener("ended", (e) => {
      if (!(e.target instanceof HTMLAudioElement && e.target.closest(".shadow-desk"))) return;
      document.body.dataset.finished = (document.body.dataset.finished ?? "") + e.target.getAttribute("src")!.split("/").at(-1) + ",";
    }, true);
  });
}

test("单句按真实音频结束重复三遍，能调整速度、暂停、改间隔和停止", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await observe(page);
  await page.goto("/shadow");
  await stage(page, "idle");
  expect(await completed(page)).toBe("");
  await expect(audio(page)).not.toHaveAttribute("src");
  const settings = page.locator(".shadow-ranges input");
  const speed = settings.first();
  const gap = settings.last();
  await speed.press("Home");
  await gap.press("End");
  await page.locator(".shadow-mode button").nth(1).click();
  await lines(page).nth(2).click();
  await stage(page, "speaking");
  expect(await audio(page).evaluate((a: HTMLAudioElement) => a.playbackRate)).toBeCloseTo(0.6);
  await stage(page, "gap");
  await expect(page.locator(".shadow-status")).toContainText("5s");
  await page.locator(".shadow-toggle").click();
  await stage(page, "paused");
  await speed.press("End");
  await gap.press("Home");
  await page.locator(".shadow-toggle").click();
  await stage(page, "ended");
  expect(await audio(page).evaluate((a: HTMLAudioElement) => a.playbackRate)).toBe(1.25);
  expect(await completed(page)).toBe("hotpot-3.mp3,".repeat(3));
  await page.reload();
  await expect(page.locator(".shadow-mode button").nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(speed).toHaveValue("1.25");
  await expect(gap).toHaveValue("0");
  await page.locator(".shadow-mode button").last().click();
  await lines(page).nth(2).click();
  await expect.poll(() => completed(page), { timeout: 11000 }).toContain("hotpot-3.mp3,".repeat(4));
  await gap.press("End");
  await stage(page, "gap");
  await lines(page).first().click();
  await stage(page, "speaking");
  await expect(audio(page)).toHaveAttribute("src", "/shadow/hotpot-1.mp3");
  await page.locator(".shadow-stop").click();
  await stage(page, "idle");
  await expect(audio(page)).not.toHaveAttribute("src");
});

test("全文按顺序播放并高亮，循环到开头，切课或打开指引会停", async ({ page }) => {
  await observe(page);
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/shadow/shop");
  await page.locator(".shadow-ranges input").last().press("Home");
  await page.locator(".shadow-ranges input").first().press("End");
  await page.locator(".shadow-mode button").last().click();
  await page.locator(".shadow-all").click();
  const active = page.locator(".shadow-lines li.current");
  for (const i of [1, 2, 3, 4, 1]) {
    await expect(audio(page)).toHaveAttribute("src", "/shadow/shop-" + i + ".mp3", { timeout: 7500 });
    await stage(page, "speaking");
    await expect(active.locator(".shadow-number")).toContainText("0" + i);
    await expect(active).toBeInViewport();
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(await completed(page)).toBe("shop-1.mp3,shop-2.mp3,shop-3.mp3,shop-4.mp3,");
  await page.locator(".guide-launch").click();
  await stage(page, "paused");
  await page.locator(".guide-close").click();
  await page.locator(".shadow-toggle").click();
  await stage(page, "speaking");
  await page.locator(".shadow-pick").click();
  await stage(page, "idle");
  await expect(dialog(page).locator('a[href^="/shadow/"]')).toHaveCount(passages.length);
  await dialog(page).locator('a[href="/shadow/tofu"]').click();
  await expect(lines(page)).toHaveCount(9);
  await stage(page, "idle");
  await page.locator(".shadow-notes summary").click();
  await expect(page.locator(".shadow-notes")).toContainText("CC BY 3.0");
});

test("新手指引的两处快捷入口和逐步试听，不登录、不上传、不触发无限循环", async ({ page }) => {
  await observe(page);
  const writes: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") writes.push(r.url()); });
  await page.addInitScript(() => localStorage.setItem("shadow-options", JSON.stringify({ repeats: "loop", gap: 0, speed: 1 })));
  await page.goto("/#guide");
  await page.locator(".guide-tools [lang=vi]").click();
  await expect(page.locator(".guide-paths")).toContainText("Nói đuổi");
  await page.locator(".guide-actions button").last().click();
  await page.locator('.guide-directory .guide-paths a[href="/shadow"]').click();
  await stage(page, "idle");
  await expect(page.locator(".guide-modal")).toHaveCount(0);
  await page.locator(".guide-launch").click();
  await page.locator(".guide-paths button").click();
  for (let i = 1; i <= 9; i++) {
    const card = page.locator(".walk-card");
    await expect(card).toHaveAttribute("data-step", String(i));
    await expect(card.locator(".primary")).toBeEnabled();
    await expect(page.locator(".walk-light")).not.toHaveClass(/dimmed/);
    if (i === 4) {
      await lines(page).first().click();
      await stage(page, "ended");
      expect(await completed(page)).toBe("hotpot-1.mp3,");
    } else await card.locator(".primary").click();
  }
  await expect(page.locator(".walk-card")).toHaveCount(0);
  expect(writes).toEqual([]);
});


test("学员导入中文，逐句配音前先试听；教练用整篇标点补空，两端录音独立保留", async ({ page, browser, baseURL }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 375, height: 812 });
  await login(page, "learner");
  await page.locator('nav a[href="/shadow"]').click();
  await page.locator(".shadow-import").click();
  const box = dialog(page);
  const title = "跟读练习 " + Date.now();
  await selectFile(box.locator('input[type="file"]'), title + ".txt", "来两个包子。要什么馅儿的？");
  await expect(box.locator("textarea")).toHaveValue("来两个包子。要什么馅儿的？");
  await expect(box.locator("[role=status]")).toContainText("2 句");
  await button(page, "手动调整分句").click();
  await expect(box.locator("textarea")).toHaveValue("来两个包子。\n要什么馅儿的？");
  await button(page, "保存并练习").click();
  await expect(page.locator(".shadow-cover")).toContainText(title);
  await expect(lines(page)).toHaveCount(2);
  await expect(page.locator(".shadow-all")).toBeDisabled();
  await lines(page).first().click();
  const input = box.locator('.shadow-file input[type="file"]');
  await selectFile(input, "bad.wav", "invalid");
  await expect(box.locator("[role=alert]")).toContainText("读不了");
  await selectFile(input);
  await expect(box.locator(".voice-preview")).toHaveAttribute("src", /^blob:/);
  page.once("dialog", (d) => d.dismiss());
  await button(page, "下一句").click();
  await expect(box.locator(".voice-preview")).toHaveAttribute("src", /^blob:/);
  await expect(page.locator(".shadow-all")).toBeDisabled();
  await button(page, "保存录音").click();
  await expect(box.locator(".voice-ok")).toContainText("已保存");
  const first = await box.locator(".voice-player audio").getAttribute("src");
  await button(page, "回去跟读").click();
  await expect(page.locator(".shadow-missing")).toHaveCount(1);
  const coach = await browser.newPage({ baseURL, storageState: test.info().project.use.storageState });
  try {
    await login(coach, "coach");
    await coach.goto("/shadow");
    await coach.locator(".shadow-pick").click();
    await dialog(coach).getByText(title).click();
    await expect(coach).toHaveURL(page.url());
    await coach.locator(".shadow-manage").click();
    await expect(dialog(coach).locator(".voice-player audio")).toHaveAttribute("src", first!);
    await expect(dialog(coach).locator(".voice input")).toHaveCount(0);
    await button(coach, "回去跟读").click();
    await coach.locator(".shadow-whole").click();
    await selectFile(dialog(coach).locator('input[type="file"]'));
    const full = dialog(coach).locator(".shadow-split audio").first();
    await button(coach, "在这里断句").click();
    await expect(dialog(coach).locator("[role=alert]")).toContainText("0.25");
    await expect.poll(() => full.evaluate((a: HTMLAudioElement) => a.duration)).toBe(2);
    await full.evaluate((a: HTMLAudioElement) => { a.currentTime = 1; });
    await button(coach, "在这里断句").click();
    await button(coach, "撤回上一处").click();
    await full.evaluate((a: HTMLAudioElement) => { a.currentTime = 1; });
    await button(coach, "在这里断句").click();
    await expect(dialog(coach).locator("li button")).toHaveCount(2);
    await dialog(coach).locator("li button").last().click();
    const excerpt = dialog(coach).locator(".shadow-split audio").last();
    await expect.poll(() => excerpt.evaluate((a: HTMLAudioElement) => a.duration)).toBe(1);
    await button(coach, "保存分句录音").click();
    await expect(dialog(coach)).toHaveCount(0);
    await expect(coach.locator(".shadow-manage")).toHaveCount(2);
  } finally { await coach.close(); }
  await page.reload();
  await expect(page.locator(".shadow-manage")).toHaveCount(2);
  await page.locator(".shadow-all").click();
  await expect(audio(page)).toHaveAttribute("src", first!);
  await stage(page, "speaking");
  await expect(lines(page).last()).toHaveAttribute("aria-current", "true", { timeout: 7500 });
  await stage(page, "ended");
  await page.locator(".shadow-manage").last().click();
  await expect(box.locator(".voice-player audio")).not.toHaveAttribute("src", first!);
  await expect(box.locator(".voice button")).toHaveCount(0);
});

test("粘贴自备课文时只借用完全匹配的原声，不上传正文到第三方", async ({ page }) => {
  await login(page, "learner");
  await page.goto("/shadow");
  const calls: string[] = [];
  page.on("request", (r) => { if (r.method() !== "GET") calls.push(new URL(r.url()).pathname); });
  await page.locator(".shadow-import").click();
  await dialog(page).locator("textarea").fill("哎呀，太棒了！哎呀，太好啦！");
  await expect(dialog(page).locator("[role=status]")).toContainText("匹配到 1 句");
  await button(page, "保存并练习").click();
  await expect(lines(page)).toHaveCount(2);
  await expect(page.locator(".shadow-missing")).toHaveCount(1);
  await page.locator(".shadow-all").click();
  await stage(page, "ended");
  await expect(audio(page)).toHaveAttribute("src", "/shadow/hotpot-3.mp3");
  expect(calls).toEqual(["/api/shadow"]);
});

test("手机没加载完整拼音词典时，固定题目和内置跟读第一帧就有注音", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.route("**/pinyin.ts*", (r) => r.abort());
  await login(page, "learner");
  await page.goto("/growth");
  await expect(page.locator(".monthly-voice .lead rt").first()).toHaveText("shuō");
  await page.goto("/shadow/tofu");
  await expect(page.locator(".shadow-word rt")).not.toHaveCount(0);
  await expect(lines(page).nth(1).locator("ruby").filter({ hasText: "教" }).locator("rt")).toHaveText("jiāo");
  await page.locator(".toggles button").first().click();
  await expect(page.locator(".shadow-word rt")).toHaveCount(0);
});
