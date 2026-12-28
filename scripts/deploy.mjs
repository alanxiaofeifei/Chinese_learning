// 仅在 main 的 CI 里运行。子进程和请求的原始输出都不进日志。
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cloudflare, migrate, modelStatus, privateBucket, release, verify } from "./release.mjs";

const DB_NAME = "chinese-learning";
const SECRETS = ["COACH_PASSCODE", "LEARNER_PASSCODE", "SESSION_SECRET"];
const env = process.env;
const tipKey = env.OPENAI_API_KEY?.trim() || "disabled";
// 业务密钥只经临时文件传给发布步骤，不交给前端构建环境。
const buildEnv = { ...env };
for (const name of [...SECRETS, "OPENAI_API_KEY"]) delete buildEnv[name];
const cf = (args, extra = {}) => execFileSync("npx", ["cf", ...args], {
  env: { ...buildEnv, ...extra }, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8",
});

let step = "发布配置";
async function deploy() {
  if (!env.GITHUB_SHA || !env.CLOUDFLARE_ACCOUNT_ID || !env.CLOUDFLARE_API_TOKEN ||
    !SECRETS.every((name) => env[name]) || env.COACH_PASSCODE === env.LEARNER_PASSCODE) {
    throw new Error("请核对发布配置");
  }
  const api = cloudflare(env.CLOUDFLARE_ACCOUNT_ID, env.CLOUDFLARE_API_TOKEN);
  step = "确认线上数据库";
  const db = JSON.parse(cf(["d1", "list", "--name", DB_NAME])).find((item) => item.name === DB_NAME);
  if (!db?.uuid) throw new Error("找不到原数据库");
  step = "核对私有录音桶";
  await privateBucket(api, "chinese-learning-voice");
  console.log("录音桶私有访问已核对");
  step = "迁移前备份";
  const files = readdirSync("./migrations").filter((name) => name.endsWith(".sql"));
  await migrate(api, db.uuid, files, () => {
    step = "数据库迁移";
    cf(["d1", "migrations", "apply", db.uuid]);
  });
  console.log("数据库结构已核对");
  step = "读取当前发布版本";
  await release(api, () => {
    step = "构建和发布";
    const dir = mkdtempSync(join(tmpdir(), "secrets-"));
    try {
      const file = join(dir, "secrets.json");
      const secrets = Object.fromEntries(SECRETS.map((name) => [name, env[name]]));
      secrets.OPENAI_API_KEY = tipKey;
      writeFileSync(file, JSON.stringify(secrets), { mode: 0o600 });
      cf(["deploy", "--secrets-file", file], { D1_DATABASE_ID: db.uuid });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, async () => {
    step = "线上版本、数据库、教练登录、学员账号和 AI 复习配置检查";
    await verify(env.GITHUB_SHA, env.COACH_PASSCODE, fetch, undefined, tipKey !== "disabled");
  });
  console.log("线上版本、数据库、教练只读登录全部通过");
  const status = await modelStatus(tipKey);
  console.log("学员账号只读检查通过");
  console.log("已核对 AI 复习配置，" + (tipKey === "disabled" ? "未配置" : "服务端已配置") + "，" + status);
}
deploy().catch(() => {
  console.error(`::error::${step}失败，请核对发布状态。未回退数据库。`);
  process.exitCode = 1;
});
