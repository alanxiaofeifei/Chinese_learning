import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { backup, cloudflare, exportSql, migrate, modelStatus, privateBucket, release, verify } from "../../scripts/release.mjs";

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
    if (url.endsWith("/students/ready")) {
      assert.equal(options.method ?? "GET", "GET");
      assert.equal(options.body, undefined);
      return Response.json({ ready: true });
    }
    return Response.json({ role: "coach" });
  }, now);
  assert.deepEqual(hits, ["health", "health", "login", "me", "ready"]);
});

for (const problem of ["版本未更新", "数据库坏了", "登录失败", "身份不对", "学员账号未就绪"]) {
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
      if (url.endsWith("/students/ready")) return Response.json({ ready: false });
      return Response.json({ role: problem === "身份不对" && url.endsWith("me") ? "learner" : "coach" }, { headers: { "Set-Cookie": "session=test" } });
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

test("发布时在已登录的会话里核对开关，配置不一致时不能报告成功", async () => {
  for (const enabled of [false, true]) {
    const request = async (url, options) => {
      if (url.endsWith("health")) return Response.json({ version: "new", database: true });
      if (url.endsWith("login")) return Response.json({ role: "coach" }, { headers: { "Set-Cookie": "session=demo" } });
      assert.equal(options.headers.Cookie, "session=demo");
      if (url.endsWith("me")) return Response.json({ role: "coach" });
      if (url.endsWith("/students/ready")) return Response.json({ ready: true });
      assert.ok(url.endsWith("/api/review-tip"));
      assert.equal(options.method ?? "GET", "GET");
      assert.equal(options.body, undefined);
      return Response.json({ available: enabled });
    };
    await verify("new", "local", request, now, enabled);
    await assert.rejects(verify("new", "local", request, now, !enabled), /复习配置/);
  }
});

test("只查询模型说明，不生成回答，停用时不请求，原始错误不输出", async () => {
  let calls = 0;
  const visible = async (url, init) => {
    calls++;
    assert.equal(init.method, "GET");
    assert.equal(init.body, undefined);
    assert.equal(init.redirect, "error");
    assert.equal(init.headers.Authorization, "Bearer demo");
    assert.match(url, /^https:\/\/api\.openai\.com\/v1\/models\//);
    return Response.json({ id: url.split("/").pop() });
  };
  assert.equal(await modelStatus("disabled", visible), "未启用");
  assert.equal(calls, 0);
  assert.equal(await modelStatus("demo", visible), "模型可见");
  assert.equal(calls, 1);
  assert.equal(await modelStatus("demo", async () => new Response("内部错误", { status: 401 })), "密钥未获认可");
  assert.equal(await modelStatus("demo", offline), "未能核对模型访问权限");
});
