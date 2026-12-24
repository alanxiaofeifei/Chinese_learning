import { applyD1Migrations } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { addDays } from "../../shared/date.ts";
import type { Snapshot } from "../../shared/types.ts";

const ORIGIN = "https://example.com";
const topic = TOPICS[0]!;

function call(method: string, path: string, body?: unknown, cookie = "") {
  return exports.default.fetch(
    new Request(`${ORIGIN}/api${path}`, {
      method,
      headers: { "Content-Type": "application/json", Origin: ORIGIN, Cookie: cookie },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );
}

async function login(passcode: string): Promise<string> {
  const res = await call("POST", "/login", { passcode });
  expect(res.status).toBe(200);
  return res.headers.get("Set-Cookie")!.split(";")[0]!;
}

const state = async (cookie: string) => (await call("GET", "/state", undefined, cookie)).json<Snapshot>();

const mistake = { said: "我吃饭在公司。", better: "我在公司吃饭。", kind: "order", note: "" };

let coach: string;
let learner: string;

beforeEach(async () => {
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  await env.DB.batch(["reviews", "mistakes", "sessions"].map((t) => env.DB.prepare(`DELETE FROM ${t}`)));
  coach ??= await login("coach-test");
  learner ??= await login("learner-test");
});

describe("发布检查", () => {
  it("健康检查只透露版本和数据库状态，身份检查要登录", async () => {
    const response = await call("GET", "/health");
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(await response.json()).toEqual({ version: env.APP_VERSION, database: true });
    expect((await call("GET", "/me")).status).toBe(401);
    expect(await (await call("GET", "/me", undefined, coach)).json()).toEqual({ role: "coach" });
    expect(await (await call("GET", "/me", undefined, learner)).json()).toEqual({ role: "learner" });
  });
});

describe("登录和权限", () => {
  it("没登录看不到学习数据", async () => {
    expect((await call("GET", "/state")).status).toBe(401);
    expect((await call("GET", "/state", undefined, "session=coach.9999999999999.forged")).status).toBe(401);
  });

  it("口令不对进不去", async () => {
    expect((await call("POST", "/login", { passcode: "wrong" })).status).toBe(401);
  });

  it("学员能看、能复习，不能改记录", async () => {
    expect((await state(learner)).role).toBe("learner");
    expect((await call("POST", "/sessions", { topicId: topic.id }, learner)).status).toBe(403);
    expect((await call("POST", "/mistakes", mistake, learner)).status).toBe(403);
  });

  it("拒绝别的网站发来的表单请求", async () => {
    const res = await exports.default.fetch(
      new Request(`${ORIGIN}/api/logout`, {
        method: "POST",
        headers: { "Content-Type": "text/plain", Origin: "https://evil.example", Cookie: coach },
      }),
    );
    expect(res.status).toBe(403);
  });
});

describe("一晚的流程", () => {
  it("开聊 → 用上目标句 → 记错句 → 收工", async () => {
    const res = await call("POST", "/sessions", { topicId: topic.id }, coach);
    const { id } = await res.json<{ id: string }>();
    expect((await call("POST", "/sessions", { topicId: topic.id }, coach)).status).toBe(409);

    const phrasesUsed = [...topic.phrases.slice(0, 3).map((p) => p.zh), "不在话题里的句子"];
    await call("PATCH", `/sessions/${id}`, { phrasesUsed }, coach);
    await call("POST", "/mistakes", mistake, coach);
    expect((await call("POST", `/sessions/${id}/finish`, { feedback: "语序好多了" }, coach)).status).toBe(200);

    const snap = await state(coach);
    expect(snap.sessions).toHaveLength(1);
    expect(snap.sessions[0]).toMatchObject({ topicId: topic.id, feedback: "语序好多了", reviewsCleared: true });
    expect(snap.sessions[0]!.phrasesUsed).toHaveLength(3);
    expect(snap.mistakes[0]).toMatchObject({ sessionId: id, box: 0, dueOn: addDays(snap.today, 1) });
    expect((await call("POST", `/sessions/${id}/finish`, {}, coach)).status).toBe(404);
  });

  it("放弃一场，已经记下的错句还在", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    await call("POST", "/mistakes", mistake, coach);
    expect((await call("DELETE", `/sessions/${id}`, undefined, coach)).status).toBe(200);
    const snap = await state(coach);
    expect(snap.sessions).toHaveLength(0);
    expect(snap.mistakes[0]).toMatchObject({ sessionId: null, said: mistake.said });
  });
});

describe("错句和复习", () => {
  const add = async () => (await (await call("POST", "/mistakes", mistake, coach)).json<{ id: string }>()).id;
  const makeDue = (id: string) =>
    env.DB.prepare("UPDATE mistakes SET due_on = '2020-01-01' WHERE id = ?").bind(id).run();

  it("字段不全或类型不对会拒绝", async () => {
    expect((await call("POST", "/mistakes", { ...mistake, better: " " }, coach)).status).toBe(400);
    expect((await call("POST", "/mistakes", { ...mistake, kind: "constructor" }, coach)).status).toBe(400);
  });

  it("学员复习到期的错句，同一天不能刷两次", async () => {
    const id = await add();
    expect((await call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner)).status).toBe(409);
    await makeDue(id);
    expect((await call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner)).status).toBe(200);
    expect((await call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner)).status).toBe(409);
    const snap = await state(learner);
    expect(snap.reviewCount).toBe(1);
    expect(snap.mistakes[0]).toMatchObject({ box: 1, dueOn: addDays(snap.today, 3) });
  });

  it("还有到期错句没复习，就拿不到温故星", async () => {
    await makeDue(await add());
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    await call("POST", `/sessions/${id}/finish`, {}, coach);
    expect((await state(coach)).sessions[0]!.reviewsCleared).toBe(false);
  });

  it("改错句、删错句", async () => {
    const id = await add();
    await call("PUT", `/mistakes/${id}`, { ...mistake, better: "我在公司吃的饭。", kind: "aspect" }, coach);
    expect((await state(coach)).mistakes[0]).toMatchObject({ better: "我在公司吃的饭。", kind: "aspect" });
    expect((await call("DELETE", `/mistakes/${id}`, undefined, coach)).status).toBe(200);
    expect((await state(coach)).mistakes).toHaveLength(0);
  });
});
