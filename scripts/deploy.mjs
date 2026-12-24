// 部署到 Cloudflare：找到（没有就新建）数据库 → 跑迁移 → 构建并发布。
// 需要环境变量 CLOUDFLARE_API_TOKEN、CLOUDFLARE_ACCOUNT_ID（本机也可以先 npx cf auth login）。
// 环境里有 COACH_PASSCODE、LEARNER_PASSCODE、SESSION_SECRET 时一并上传；首次部署必须有。
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DB_NAME = "chinese-learning";
const SECRETS = ["COACH_PASSCODE", "LEARNER_PASSCODE", "SESSION_SECRET"];

const cf = (args, env = {}) =>
  execFileSync("npx", ["cf", ...args], {
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "inherit"],
    encoding: "utf8",
  });

const given = SECRETS.filter((name) => process.env[name]);
if (given.length > 0 && given.length < SECRETS.length) {
  console.error(`口令要么都给，要么都不给。缺：${SECRETS.filter((n) => !given.includes(n)).join("、")}`);
  process.exit(1);
}
if (given.length > 0 && process.env.COACH_PASSCODE === process.env.LEARNER_PASSCODE) {
  console.error("教练口令和学员口令不能一样，否则学员登录会变成教练。");
  process.exit(1);
}

// --name 是模糊搜索，要再比一次全名。
const found = JSON.parse(cf(["d1", "list", "--name", DB_NAME])).find((db) => db.name === DB_NAME);
// 默认建在离“执行这条命令的机器”最近的地方，CI 在美国，所以写死亚太。
const database = found ?? JSON.parse(cf(["d1", "create", "--name", DB_NAME, "--primary-location-hint", "apac"]));
console.log(found ? "数据库已存在" : "已新建数据库");

cf(["d1", "migrations", "apply", database.uuid]);
console.log("数据库结构已是最新");

const args = ["deploy"];
const dir = mkdtempSync(join(tmpdir(), "secrets-"));
try {
  if (given.length > 0) {
    const file = join(dir, "secrets.json");
    writeFileSync(file, JSON.stringify(Object.fromEntries(SECRETS.map((n) => [n, process.env[n]]))), { mode: 0o600 });
    args.push("--secrets-file", file);
  }
  console.log(cf(args, { D1_DATABASE_ID: database.uuid }));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
