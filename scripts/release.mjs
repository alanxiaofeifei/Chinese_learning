import { REVIEW_MODEL } from "../shared/reviewTip.ts";
import { setTimeout as pause } from "node:timers/promises";

const ORIGIN = "https://chinese.alanzhu.dev";
const WORKER = "/workers/scripts/chinese-learning/deployments";
const BUCKET = "chinese-learning-backups";

export function cloudflare(account, token, request = fetch) {
  return async (path, method = "GET", data, download = false) => {
    const binary = data instanceof Uint8Array;
    const res = await request(`https://api.cloudflare.com/client/v4/accounts/${account}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": binary ? "application/octet-stream" : "application/json" },
      body: binary ? data : JSON.stringify(data),
      signal: AbortSignal.timeout(60_000),
      redirect: "error",
    });
    // 公开日志禁止拼接响应正文、下载链接和原始异常。
    if (!res.ok) throw new Error("Cloudflare 请求失败", { cause: res.status });
    if (download) return Buffer.from(await res.arrayBuffer());
    if (method === "DELETE" && res.status === 204) return;
    const result = await res.json();
    if (!result.success) throw new Error("Cloudflare 操作失败");
    return result.result;
  };
}

export async function privateBucket(api, name = BUCKET) {
  const path = `/r2/buckets/${name}`;
  try {
    await api(path);
  } catch (e) {
    if (e.cause !== 404) throw e;
    await api("/r2/buckets", "POST", { name, locationHint: "apac" });
  }
  const managed = await api(path + "/domains/managed");
  const custom = await api(path + "/domains/custom");
  if (managed.enabled !== false || !Array.isArray(custom.domains) || custom.domains.some((d) => d.enabled !== false)) {
    throw new Error("存储桶未确认私有");
  }
  return path;
}

export async function exportSql(api, db, request = fetch, wait = pause) {
  let bookmark;
  for (let i = 0; i < 60; i++) {
    const task = await api(db + "/export", "POST", { output_format: "polling", current_bookmark: bookmark });
    if (task.status === "complete" && task.result?.signed_url) {
      const url = new URL(task.result.signed_url);
      if (url.protocol !== "https:") break;
      const res = await request(url, { signal: AbortSignal.timeout(60_000), redirect: "error" });
      if (!res.ok) break;
      const sql = Buffer.from(await res.arrayBuffer());
      if (!sql.length || !/CREATE TABLE/i.test(sql.toString())) break;
      return sql;
    }
    if (task.status === "error" || !task.at_bookmark) break;
    bookmark = task.at_bookmark;
    await wait(2000);
  }
  throw new Error("导出未完成");
}

export async function backup(api, db, exportDatabase = exportSql) {
  const at = new Date().toISOString();
  let bucket;
  try {
    bucket = await privateBucket(api);
    const sql = await exportDatabase(api, db);
    const path = `${bucket}/objects/before-${at.replaceAll(":", "-")}.sql`;
    await api(path, "PUT", sql);
    // 读回逐字节核对，避免将空文件或未写完的文件当成备份。
    if (!sql.equals(await api(path, "GET", undefined, true))) throw new Error("备份校验失败");
    console.log("私有 R2 备份已核对");
  } catch (e) {
    if (![401, 403].includes(e.cause)) throw e;
    const point = await api(db + "/time_travel/bookmark?timestamp=" + encodeURIComponent(at));
    if (typeof point.bookmark !== "string" || !point.bookmark.trim()) throw new Error("时间点不可用");
    // 只写本次请求的 UTC 时间。恢复可直接用 --timestamp，不打印响应或书签。
    console.log(`::warning::R2 权限不足，已核实 D1 可恢复时间点（UTC）${at}`);
  }
}

export async function migrate(api, id, files, apply, save = backup) {
  const db = `/d1/database/${id}`;
  // cf migrations list 会先创建跟踪表，这里在备份之前只读。
  async function query(sql) {
    const [result] = await api(db + "/query", "POST", { sql });
    if (!result.success || !Array.isArray(result.results)) throw new Error("无法读取迁移进度");
    return result.results;
  }
  const tracked = await query("SELECT name FROM sqlite_master WHERE type='table' AND name='d1_migrations'");
  const done = tracked.length ? (await query("SELECT name FROM d1_migrations")).map((r) => r.name) : [];
  if (files.some((file) => !done.includes(file))) {
    await save(api, db);
    await apply();
    const applied = await query("SELECT name FROM d1_migrations");
    if (files.some((file) => !applied.some((r) => r.name === file))) throw new Error("迁移没有全部完成");
  }
}

// 只读取模型是否可见，不提交学习内容，不生成回复。受限密钥可能只允许生成，不能据此回退网站。
export async function modelStatus(key, request = fetch) {
  if (!key || key === "disabled") return "未启用";
  try {
    const result = await request("https://api.openai.com/v1/models/" + REVIEW_MODEL, {
      method: "GET", redirect: "error", signal: AbortSignal.timeout(8000),
      headers: { Authorization: "Bearer " + key },
    });
    if (result.ok && (await result.json()).id === REVIEW_MODEL) return "模型可见";
    if (result.status === 401) return "密钥未获认可";
  } catch {
    // 不打印原始异常、请求头和返回正文。
  }
  return "未能核对模型访问权限";
}

export async function verify(version, passcode, request = fetch, wait = pause, expectedTips) {
  const get = (path, init) => request(ORIGIN + "/api/" + path, {
    cache: "no-store", signal: AbortSignal.timeout(8000), redirect: "error", ...init,
  });
  // 同一次发布的相邻请求可能到达不同版本。只重试落在旧版本的这一步，
  // 首次提供版本头之前的站点也可能直接对新接口返回 404。
  const current = async (path, init) => {
    const limit = path === "login" ? 3 : 6;
    for (let attempt = 1; attempt <= limit; attempt++) {
      const res = await get(path, init);
      if (res.headers.get("X-App-Version") === version) return res;
      await res.body?.cancel();
      if (!res.ok && (res.status !== 404 || path === "login")) break;
      if (attempt < limit) {
        console.log("发布检查等待边缘版本同步");
        await wait(4000);
      }
    }
    throw new Error("发布检查未到达目标版本");
  };
  for (let i = 0; i < 30; i++) {
    const res = await get("health").catch(() => null);
    const status = res?.ok && await res.json().catch(() => null);
    if (res?.headers.get("X-App-Version") === version && status?.version === version && status.database === true) {
      const login = await current("login", {
        method: "POST", headers: { "Content-Type": "application/json", Origin: ORIGIN },
        body: JSON.stringify({ passcode }),
      });
      const cookie = login.headers.get("set-cookie")?.split(";")[0];
      if (!login.ok || !cookie || (await login.json()).role !== "coach") break;
      const me = await current("me", { headers: { Cookie: cookie } });
      if (!me.ok || (await me.json()).role !== "coach") break;
      const accounts = await current("students/ready", { headers: { Cookie: cookie } });
      if (!accounts.ok || (await accounts.json()).ready !== true) break;
      if (expectedTips !== undefined) {
        const response = await current("review-tip", { headers: { Cookie: cookie } });
        if (!response.ok || (await response.json()).available !== expectedTips) break;
      }
      return;
    }
    await wait(4000);
  }
  throw new Error("版本、数据库、登录、学员账号或复习配置检查未通过");
}

export async function release(api, publish, check) {
  const current = async () => (await api(WORKER)).deployments[0];
  const previous = await current();
  if (!previous?.versions?.length) throw new Error("没有可供回退的版本");
  try {
    await publish();
    await check();
  } catch {
    // 只回退代码和配套静态文件。数据库始终向前兼容，不自动恢复历史记录。
    if ((await current()).id !== previous.id) {
      await api(WORKER, "POST", {
        strategy: "percentage", versions: previous.versions, annotations: { "workers/message": "发布检查失败，自动退回上一版" },
      });
      console.error("已退回上一版");
    }
    throw new Error("发布未通过验证");
  }
}
