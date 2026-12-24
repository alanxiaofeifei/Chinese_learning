import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { backup, cloudflare, exportSql, migrate, privateBucket, release, verify } from "../../scripts/release.mjs";

// 模拟故障不应触发 GitHub Actions 的真实告警。
beforeEach((t) => {
  t.mock.method(console, "log", () => {});
  t.mock.method(console, "error", () => {});
});

const now = async () => {};
const offline = () => { throw new Error("无权限", { cause: 403 }); };
const fixture = Buffer.from("CREATE TABLE example(id TEXT);");

test("新版本没到之前不登录，到了以后只读验证教练身份", async () => {
  const hits = [];
  await verify("new", "local", async (url, options) => {
    hits.push(url.split("/").pop());
    if (url.endsWith("health")) return Response.json({ version: hits.length === 1 ? "old" : "new", database: true });
    if (url.endsWith("login")) {
      assert.equal(options.redirect, "error");
      assert.equal(options.method, "POST");
      return Response.json({ role: "coach" }, { headers: { "Set-Cookie": "session=test; HttpOnly" } });
    }
    assert.equal(options.headers.Cookie, "session=test");
    return Response.json({ role: "coach" });
  }, now);
  assert.deepEqual(hits, ["health", "health", "login", "me"]);
});

for (const problem of ["版本未更新", "数据库坏了", "登录失败", "身份不对"]) {
  test(problem + "时退回实际发布的前一版并报错", async () => {
    let live = "v1";
    const api = async (path, method, body) => {
      assert.match(path, /deployments$/);
      if (method === "POST") {
        assert.equal(body.versions[0].percentage, 100);
        live = body.versions[0].version_id;
      }
      return { deployments: [{ id: live, versions: [{ version_id: live, percentage: 100 }] }] };
    };
    const request = async (url) => {
      if (url.endsWith("health")) return Response.json({ version: problem === "版本未更新" ? "old" : "new", database: problem !== "数据库坏了" });
      if (problem === "登录失败") return new Response(null, { status: 401 });
      return Response.json({ role: url.endsWith("me") ? "learner" : "coach" }, { headers: { "Set-Cookie": "session=test" } });
    };
    await assert.rejects(release(api, () => { live = "v2"; }, () => verify("new", "local", request, now)));
    assert.equal(live, "v1");
  });
}

test("迁移前备份和时间点都拿不到时，不改数据库，不发布", async () => {
  const events = [];
  const api = async (path) => {
    if (path.endsWith("query")) return [{ success: true, results: [{ name: "0001.sql" }] }];
    if (path.includes("bookmark")) { events.push("时间点"); return {}; }
    events.push("R2");
    return offline();
  };
  await assert.rejects(async () => {
    await migrate(api, "db", ["0001.sql", "0002.sql"], () => events.push("迁移"));
    events.push("发布");
  });
  assert.deepEqual(events, ["R2", "时间点"]);
});

test("R2 缺权限时必须先验证 D1 时间点。迁移完成后再次发布不重复执行", async () => {
  const events = [];
  const files = ["0001.sql", "0002.sql"];
  const applied = [{ name: files[0] }];
  const api = async (path) => {
    if (path.endsWith("query")) return [{ success: true, results: applied }];
    if (path.includes("bookmark?timestamp=")) { events.push("时间点"); return { bookmark: "point" }; }
    return offline();
  };
  for (let i = 0; i < 2; i++) await migrate(api, "db", files, () => {
    events.push("迁移");
    applied.push({ name: files[1] });
  });
  assert.deepEqual(events, ["时间点", "迁移"]);
});

test("只上传到确认私有的桶，并核对写入的全部字节", async () => {
  const api = async (path, method, body) => {
    if (path.endsWith("managed")) return { enabled: false };
    if (path.endsWith("custom")) return { domains: [] };
    if (method === "PUT") assert.deepEqual(body, fixture);
    if (path.includes("objects/")) return fixture;
  };
  await backup(api, "db", () => fixture);
  await assert.rejects(backup(async (...args) => args[3] ? Buffer.from("损坏") : api(...args), "db", () => fixture));
  for (const publicPath of ["managed", "custom"]) {
    await assert.rejects(privateBucket(async (path) => path.endsWith(publicPath)
      ? { enabled: true, domains: [{ enabled: true }] } : api(path)));
  }
});

test("完整导出会持书签轮询，下载时不携带 Cloudflare 凭据", async () => {
  let count = 0;
  const api = cloudflare("local", "local", async (_, init) => {
    assert.equal(init.headers.Authorization, "Bearer local");
    count++;
    if (count === 1) return Response.json({ success: true, result: { status: "active", at_bookmark: "a" } });
    assert.deepEqual(JSON.parse(init.body), { output_format: "polling", current_bookmark: "a" });
    return Response.json({ success: true, result: { status: "complete", result: { signed_url: "https://example.org/file" } } });
  });
  const data = await exportSql(api, "/db", (_, init) => {
    assert.equal(init.headers, undefined);
    return new Response(fixture);
  }, now);
  assert.deepEqual(data, fixture);
});
