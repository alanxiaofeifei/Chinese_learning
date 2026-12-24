import { execFileSync } from "node:child_process";
import { readdirSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

const LOCAL_ID = "00000000-0000-4000-8000-000000000000";

// 不接收路径、远程 ID 或额外 CLI 参数，数据只进固定的本地模拟库。
export function localOnly(args, env = process.env) {
  if (args.length || (env.D1_DATABASE_ID && env.D1_DATABASE_ID !== LOCAL_ID) ||
      env.CLOUDFLARE_API_TOKEN || env.CLOUDFLARE_ACCOUNT_ID || env.npm_config_remote || env.DATABASE_URL) {
    throw new Error("只能操作本地模拟库，请移除远程配置和额外参数。");
  }
}

export function localDatabase(target) {
  localOnly([]);
  if (!["state", "browser", "restore"].includes(target)) throw new Error("不支持的本地目标");
  const dir = resolve(".cloudflare", target);
  execFileSync("npx", ["cf", "d1", "migrations", "apply", LOCAL_ID, "--local", "--persist-to", dir],
    { stdio: ["ignore", "pipe", "pipe"] });
  const base = resolve(dir, "v3/d1/miniflare-D1DatabaseObject");
  const files = readdirSync(base).filter((file) => /^[a-f0-9]{64}\.sqlite$/.test(file));
  if (files.length !== 1 || realpathSync(base) !== base) throw new Error("无法唯一确定本地 D1 文件");
  const path = resolve(base, files[0]);
  if (realpathSync(path) !== path) throw new Error("本地 D1 文件不能是软链接");
  return new DatabaseSync(path);
}
