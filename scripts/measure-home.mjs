import assert from "node:assert/strict";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { TOPICS } from "../content/index.ts";
import { addDays } from "../shared/date.ts";

const today = "2026-12-28";
const sessions = Array.from({ length: 1000 }, (_, i) => {
  const heldOn = addDays(today, -i);
  const topic = TOPICS[i % TOPICS.length];
  return {
    id: "s" + i, topicId: topic.id, heldOn,
    startedAt: heldOn + "T11:00:00Z", finishedAt: heldOn + "T11:54:00Z",
    feedback: "总算说得很自然。下次注意：先说地点。", guess: "rare",
    phrasesUsed: topic.phrases.slice(0, 3).map((p) => p.zh), reviewsCleared: true,
  };
});
const mistakes = Array.from({ length: 5000 }, (_, i) => {
  const s = sessions[Math.floor(i / 5)];
  return {
    id: "m" + i, sessionId: s.id, createdOn: s.heldOn, createdAt: s.startedAt,
    said: "我吃饭在家。", better: "我在家吃饭。", kind: "order", note: "先说地点。", box: 3, dueOn: today,
  };
});
const reviews = Array.from({ length: 30000 }, (_, i) => {
  const m = mistakes[i % mistakes.length];
  return {
    id: "r" + i, mistakeId: m.id, reviewedOn: m.createdOn,
    reviewedAt: m.createdAt, previousBox: 2, rating: "good", ratedBy: i % 2 ? "coach" : "learner",
  };
});

// 只测本地生产包加载和交互时延。慢网由另外的网络限速实验验证。
const root = ".cloudflare/output/v1/workers/default/assets";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const role of ["coach", "learner"]) {
    const state = JSON.stringify({
      role, today, timeZone: "Asia/Ho_Chi_Minh", sessions, reviews, mistakes,
      reviewCount: reviews.length, removed: [], relapses: [], undoReviewId: null,
    });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, colorScheme: "dark" });
    await page.route("**/*", (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === "/api/state") return route.fulfill({ contentType: "application/json", body: state });
      if (pathname.startsWith("/api/")) return route.fulfill({ status: 404, json: {} });
      const path = pathname.startsWith("/assets/") || pathname.startsWith("/scenes/") || pathname === "/favicon.svg" ? pathname : "index.html";
      return route.fulfill({ path: join(root, path) });
    });
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.querySelector(".tonight")) return;
        observer.disconnect();
        window.readyAt = performance.now();
      }).observe(document, { subtree: true, childList: true });
    });
    await page.goto("http://127.0.0.1/", { waitUntil: "domcontentloaded" });
    await page.locator(".tonight").waitFor();
    await page.locator(".guide-close").click();
    const toggle = page.getByRole("button", { name: "显示英文" });
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-pressed"), "false");
    const { load, click } = await page.evaluate(() =>
      ({ load: Math.round(window.readyAt), click: Math.round(performance.now() - window.readyAt) }));
    console.log(`${role} · 1000 场 5000 句 30000 次复习 · 本地首页 ${load}ms · 首次切换完成 +${click}ms`);
    assert.ok(load > 0 && load <= 3000 && click < 500);
    await page.close();
  }
} finally {
  await browser.close();
}
