// 只在主分支工作流运行。错误也只写固定的进度文字，不打印 SQL、签名地址或远程响应。
import { cloudflare } from "./release.mjs";
import { weeklyBackup, writeStatus } from "./weekly.mjs";
import { restoreDrill } from "./restore-drill.mjs";

const env = process.env;
let stage = "核对运行环境";
try {
  if (env.GITHUB_ACTIONS !== "true" || env.GITHUB_REF !== "refs/heads/main" ||
    !env.CLOUDFLARE_ACCOUNT_ID || !env.CLOUDFLARE_API_TOKEN) throw new Error();
  const api = cloudflare(env.CLOUDFLARE_ACCOUNT_ID, env.CLOUDFLARE_API_TOKEN);
  stage = "定位数据库";
  const databases = (await api("/d1/database?name=chinese-learning")).filter((db) => db.name === "chinese-learning");
  if (databases.length !== 1 || !databases[0].uuid) throw new Error();
  stage = "周备份及读回校验";
  const now = new Date();
  const result = await weeklyBackup(api, "/d1/database/" + databases[0].uuid, now);
  console.log((result.reused ? "本周已有备份，已复核" : "本周私有 R2 备份读回核对通过") + "，保留 " + result.retained + " 份周备份。");
  stage = "核对站内备份状态";
  await writeStatus(api, now, result.retained);
  console.log("教练成长页的周备份状态已核对。");
  if (env.DRILL === "true") {
    stage = "演示数据恢复";
    await restoreDrill(api);
    console.log("R2 演练文件已恢复到本地 SQLite，全部表、字段和关联核对通过，临时对象已清理。");
  }
} catch {
  console.error("::error::" + stage + "失败，请检查私有桶、导出权限和任务状态。");
  process.exitCode = 1;
}
