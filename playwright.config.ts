import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:5193";

export default defineConfig({
  testDir: "./test/browser",
  workers: 1,
  reporter: "line",
  use: {
    baseURL,
    // 课堂回归使用已手动关掉提醒的回访用户。新访客、自动弹窗与重新启用见 guide.spec.ts。
    storageState: {
      cookies: [],
      origins: [{ origin: baseURL, localStorage: ["guest", "learner", "coach"].map((role) => ({
        name: "guide:skip:" + role, value: "1",
      })) }],
    },
    browserName: process.env.VOICE_WEBKIT ? "webkit" : "chromium",
    reducedMotion: process.env.REDUCED_MOTION ? "reduce" : "no-preference",
    launchOptions: { executablePath: process.env.VOICE_WEBKIT ? process.env.WEBKIT_PATH : process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run seed && vite --host 127.0.0.1 --port 5193 --strictPort --bypass-lock",
    url: baseURL,
    env: { E2E_LOCAL: "1" },
    reuseExistingServer: false,
  },
});
