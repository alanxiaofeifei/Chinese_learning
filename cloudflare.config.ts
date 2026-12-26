import { bindings, defineConfig } from "cf/config";
import { APP_TIMEZONE } from "./timezone.ts";
import * as entrypoint from "./worker/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "chinese-learning",
    compatibilityDate: "2026-12-17",
    entrypoint,
    domains: ["chinese.alanzhu.dev"],
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
    },
    env: {
      // scripts/deploy.mjs 查到线上数据库 ID 后通过环境变量传进来；本地开发用固定的假 ID。
      DB: bindings.d1({
        name: "chinese-learning",
        id: process.env.D1_DATABASE_ID ?? "00000000-0000-4000-8000-000000000000",
      }),
      VOICES: bindings.r2({ name: "chinese-learning-voice" }),
      APP_VERSION: bindings.text(process.env.GITHUB_SHA ?? "local"),
      LOGIN_LIMIT: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 10, period: 60 },
      }),
      // “今天”按这个时区算，决定复习到期日和每周进度。
      APP_TIMEZONE: bindings.text(APP_TIMEZONE),
      COACH_PASSCODE: bindings.secret(),
      LEARNER_PASSCODE: bindings.secret(),
      SESSION_SECRET: bindings.secret(),
      OPENAI_API_KEY: bindings.secret(),
    },
  },
});
