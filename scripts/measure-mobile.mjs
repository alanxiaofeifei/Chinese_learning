import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { chromium } from "@playwright/test";
import { demoState } from "../test/demo-state.mjs";

// 本机冷启动，真实传输 gzip 构建产物。基于演示记录，不接触任何线上服务。
const root = ".cloudflare/output/v1/workers/default/assets";
let role;
const demo = demoState();
const types = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", webp: "image/webp" };
const server = createServer((request, reply) => {
  const { pathname } = new URL(request.url, "http://localhost");
  function serve(status, type, data) {
    const binary = gzipSync(data);
    reply.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store",
      "Content-Encoding": "gzip", "Content-Length": binary.length });
    reply.end(binary);
  }
  if (pathname === "/api/state") {
    const loggedIn = role !== "访客";
    return serve(loggedIn ? 200 : 401, "application/json", JSON.stringify(loggedIn ? { ...demo, role } : {}));
  }
  if (pathname === "/" || pathname === "/favicon.svg" || /^\/scenes\/(mobile\/)?[a-z-]+\.webp$/.test(pathname) || /^\/assets\/[\w.-]+\.(js|css)$/.test(pathname)) {
    const file = pathname === "/" ? "index.html" : pathname;
    try {
      return serve(200, types[file.split(".").at(-1)], readFileSync(join(root, file)));
    } catch { /* 与没找到文件一致 */ }
  }
  reply.writeHead(404).end();
});

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  for (role of ["访客", "learner", "coach"]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, colorScheme: "dark",
      isMobile: true, deviceScaleFactor: 2, hasTouch: true,
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, connectionType: "cellular3g", latency: 150,
      downloadThroughput: 1_600_000 / 8, uploadThroughput: 750_000 / 8,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.goto("http://127.0.0.1:" + server.address().port + "/", { waitUntil: "commit" });
    // 在内容和译文首次可见时就开始点按，避免定位器的退避轮询多等半秒。
    const main = role === "访客" ? "form.login button" : ".tonight .tonight-topic";
    const initial = role === "访客" ? '.welcome-languages [lang="zh-CN"][aria-pressed=true]' : 'main .gloss [lang="en"]';
    await page.waitForFunction(([selector, language]) => document.querySelector(selector)?.getClientRects().length
      && document.querySelector(language)?.getClientRects().length, [main, initial]);
    const ready = await page.evaluate(() => Math.round(performance.now()));
    await page.locator(".guide-close").tap();
    if (role === "访客") {
      await page.getByRole("button", { name: "English", exact: true }).tap();
      await page.locator('.welcome-languages [lang="en"][aria-pressed=true]').waitFor();
      await page.locator('.landing[lang="en"]').getByRole("button", { name: "Sign in", exact: true }).waitFor();
      await page.locator(initial).waitFor({ state: "hidden" });
    } else {
      await page.getByRole("button", { name: "显示英文" }).tap();
      await page.locator('.toggles button:nth-child(2)[aria-pressed="false"]').waitFor();
      await page.locator(initial).first().waitFor({ state: "hidden" });
    }
    const done = await page.evaluate(() => Math.round(performance.now()));
    console.log(role + " · 390px 冷启动 · 首页 " + ready + "ms · 语言开关响应完毕 " + done + "ms");
    assert.ok(ready > 0 && done <= 3000);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
