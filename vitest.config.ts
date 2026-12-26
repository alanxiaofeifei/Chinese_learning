import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      { test: { name: "unit", include: ["test/unit/**/*.test.ts"] } },
      {
        plugins: [
          cloudflareTest(async () => ({
            config: true,
            miniflare: {
              bindings: {
                COACH_PASSCODE: "coach-test",
                LEARNER_PASSCODE: "learner-test",
                SESSION_SECRET: "test-secret",
                OPENAI_API_KEY: "disabled",
                TEST_MIGRATIONS: await readD1Migrations("./migrations"),
              },
            },
          })),
        ],
        test: { name: "api", include: ["test/api/**/*.test.ts"] },
      },
    ],
  },
});
