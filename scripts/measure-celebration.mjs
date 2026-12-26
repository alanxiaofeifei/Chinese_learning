import assert from "node:assert/strict";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { TOPICS } from "../content/index.ts";

// 只在本机重放打包产物。路由全部拦截，不读取任何数据库，也不请求线上。
const root = ".cloudflare/output/v1/workers/default/assets";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      colorScheme: width === 390 ? "dark" : "light",
      reducedMotion: "no-preference",
    });
    const topic = TOPICS[0];
    const session = {
      id: "demo", topicId: topic.id, heldOn: "2026-09-10",
      startedAt: "2026-09-10T11:00:00Z", finishedAt: null, feedback: "", guess: null,
      phrasesUsed: topic.phrases.slice(0, 3).map((p) => p.zh), reviewsCleared: true,
    };
    await page.route("**/*", (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === "/api/state") {
        return route.fulfill({ json: {
          role: "coach", today: session.heldOn, timeZone: "Asia/Ho_Chi_Minh", sessions: [session],
          mistakes: [], reviews: [], reviewCount: 0, removed: [], relapses: [], undoReviewId: null,
        } });
      }
      if (pathname === "/api/sessions/demo/finish") {
        session.finishedAt = "2026-09-10T11:54:00Z";
        return route.fulfill({ json: { ok: true } });
      }
      if (pathname.startsWith("/api/")) return route.fulfill({ status: 404, json: {} });
      const path = pathname.startsWith("/assets/") || pathname.startsWith("/scenes/") || pathname === "/favicon.svg" ? pathname : "index.html";
      return route.fulfill({ path: join(root, path) });
    });
    await page.goto("http://127.0.0.1/session/demo");
    await page.locator(".guide-close").click();
    await page.locator(".steps button").last().click();
    await page.locator(".finish ruby").first().waitFor();
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.evaluate(() => {
      const long = [];
      const shifts = [];
      new PerformanceObserver((list) => long.push(...list.getEntries())).observe({ type: "longtask" });
      new PerformanceObserver((list) => shifts.push(...list.getEntries())).observe({ type: "layout-shift" });
      // 监听实际动画事件。逐帧轮询本身会在慢速 CPU 上制造长任务。
      window.result = new Promise((resolve, reject) => {
        let start;
        const timeout = setTimeout(() => reject(new Error("没有看到完整收工动画")), 10_000);
        document.addEventListener("animationstart", (e) => {
          if (e.animationName === "star-in" && !start) start = performance.now();
        });
        document.addEventListener("animationend", (e) => {
          if (e.animationName !== "window-pulse") return;
          const end = performance.now();
          clearTimeout(timeout);
          // 观察器异步送达，等最后一帧的记录也交付。
          setTimeout(() => resolve({
            duration: Math.round(end - start),
            tasks: long.filter((t) => t.startTime < end && t.startTime + t.duration >= start).map((t) => t.duration),
            shifts: shifts.filter((t) => t.startTime >= start && t.startTime <= end + 100).length,
          }), 300);
        });
      });
    });
    await page.locator(".finish .primary").click();
    const { duration, tasks, shifts } = await page.evaluate(() => window.result);
    console.log(`${width}px · CPU 降速 4 倍 · 首星到亮窗结束 ${duration}ms · 长任务 ${tasks.length} · 布局偏移 ${shifts}`);
    assert.ok(duration > 0 && duration <= 2500);
    assert.deepEqual(tasks, []);
    assert.equal(shifts, 0);
    await page.close();
  }
} finally {
  await browser.close();
}
