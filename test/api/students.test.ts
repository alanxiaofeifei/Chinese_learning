import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { beforeEach, expect, it } from "vitest";
import { topicById } from "../../content/index.ts";
import { BACKUP_TABLES, ORIGINAL } from "../../shared/backup.ts";
import type { StudentInfo } from "../../shared/students.ts";
import { CONSENT_VERSION, headerFor, monthlySlot, VOICE_RATE, WAV_HEADER } from "../../shared/voice.ts";
import type { Snapshot } from "../../shared/types.ts";
import app from "../../worker/index.ts";

const root = "https://example.com";
const account = { name: "演示新学员", username: "Student-B", password: crypto.randomUUID(), enabled: true, aiEnabled: false };
let coach: string;
let client = 0;

function call(cookie: string, path: string, body?: unknown, room?: string, origin = root) {
  return app.fetch(new Request(root + "/api" + path, {
    method: body === undefined ? "GET" : path.startsWith("/students/") ? "PUT" : "POST",
    headers: {
      Origin: origin, "Content-Type": "application/json", Cookie: cookie,
      "CF-Connecting-IP": "192.0.2." + client, ...(room && { "X-Classroom": room }),
    },
    body: JSON.stringify(body),
  }), { ...env, OPENAI_API_KEY: "local-test-value" });
}
async function login(passcode: string, username?: string) {
  const res = await call("", "/login", { username, passcode });
  expect(res.status).toBe(200);
  return res.headers.get("Set-Cookie")!.split(";")[0]!;
}
async function add() {
  const res = await call(coach, "/students", account);
  expect(res.status).toBe(201);
  const { id } = await res.json() as { id: string };
  return id;
}
async function roster() {
  return await (await call(coach, "/students")).json() as StudentInfo[];
}
async function state(cookie: string, id?: string) {
  const response = await call(cookie, "/state", undefined, id);
  expect(response.status).toBe(200);
  return await response.json() as Snapshot;
}

beforeEach(async () => {
  client++;
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  await env.DB.batch([
    ...BACKUP_TABLES.toReversed().map((table) => env.DB.prepare("DELETE FROM " + table)),
    env.DB.prepare("DELETE FROM students WHERE id != ?").bind(ORIGINAL),
    env.DB.prepare(`UPDATE students SET name = '原学员', username = NULL, password_hash = NULL,
      revision = 0, login_version = 0, enabled = 1, ai_enabled = 1 WHERE id = ?`).bind(ORIGINAL),
  ]);
  coach ??= await login("coach-test");
});

it("发布检查只给教练返回就绪状态，不创建账号，也不返回名单", async () => {
  const before = await roster();
  expect((await call("", "/students/ready")).status).toBe(401);
  const learner = await login("learner-test");
  expect((await call(learner, "/students/ready")).status).toBe(403);
  const response = await call(coach, "/students/ready");
  expect(response.status).toBe(200);
  expect(response.headers.get("X-App-Version")).toBe(env.APP_VERSION);
  expect(await response.json()).toEqual({ ready: true });
  expect(await roster()).toEqual(before);
});

it("只有本站教练可以建账号，拒绝无效资料和重名，名单不含密码和课堂内容", async () => {
  const old = await login("learner-test");
  expect((await call("", "/students")).status).toBe(401);
  expect((await call(old, "/students")).status).toBe(403);
  expect((await call(old, "/students", account)).status).toBe(403);
  expect((await call(coach, "/students", account, undefined, "https://elsewhere.example")).status).toBe(403);
  for (const change of [{ username: "" }, { username: "bad name" }, { password: "" }, { password: "短" },
    { password: account.password + " " }, { name: "  " }, { name: "a".repeat(33) }, { aiEnabled: 1 }, { enabled: null }]) {
    expect((await call(coach, "/students", { ...account, ...change })).status).toBe(400);
  }
  const id = await add();
  expect((await call(coach, "/students", { ...account, username: "student-b" })).status).toBe(409);
  expect(await roster()).toEqual([
    expect.objectContaining({ id: ORIGINAL, username: null, aiEnabled: true }),
    { id, username: "student-b", name: account.name, revision: 0, enabled: true,
      aiEnabled: false, completed: 0, topics: 0, live: false, lastDate: null, due: 0, reviews: 0 },
  ]);
  const row = await env.DB.prepare("SELECT password_hash FROM students WHERE id = ?").bind(id).first<string>("password_hash");
  expect(row).toMatch(/^pbkdf2-sha256\$/);
  expect(row).not.toContain(account.password);
  expect((await call(old, "/students/" + id, { ...account, revision: 0 })).status).toBe(403);
  expect((await call("", "/login", { username: account.username, passcode: "coach-test" })).status).toBe(401);
  expect((await call("", "/login", { passcode: account.password })).status).toBe(401);
  const student = await login(account.password, "STUDENT-B");
  const snap = await state(student);
  expect(snap.student).toEqual({ id, name: account.name, enabled: true });
  expect(snap.role).toBe("learner");
  expect(snap.tipsAllowed).toBe(false);
  expect(JSON.stringify(snap)).not.toMatch(/password|username|login_version|ai_enabled|原学员/);
  expect((await call(student, "/state", undefined, ORIGINAL)).status).toBe(401);
  expect((await call(student, "/students")).status).toBe(403);
  expect((await call(student, "/export")).status).toBe(403);
  expect(await (await call(student, "/review-tip")).json()).toEqual({ available: false });
  expect((await call(student, "/review-tip", { confirmed: true, sentence: "我在家吃饭。", question: "地点放在哪儿？" })).status).toBe(503);
  expect(await (await call(old, "/review-tip")).json()).toEqual({ available: true });
});

it("姓名和 AI 开关不影响登录，重设密码、改账号和停用使旧登录失效，恢复后保留记录", async () => {
  const id = await add();
  const first = await login(account.password, account.username);
  const url = "/students/" + id;
  const profile = { ...account, name: "演示课堂乙", password: undefined, aiEnabled: true };
  const book = await call(first, "/shadow", { title: "演示", lines: ["下午一起去喝茶吧。"] });
  expect(book.ok).toBe(true);
  expect((await call(coach, url, { ...profile, revision: 0 })).status).toBe(200);
  expect((await call(coach, url, { ...account, revision: 0 })).status).toBe(409);
  expect((await state(first)).student?.name).toBe(profile.name);
  expect((await state(first)).tipsAllowed).toBe(true);
  expect(await (await call(first, "/review-tip")).json()).toEqual({ available: true });
  const password = crypto.randomUUID();
  expect((await call(coach, url, { ...profile, password, revision: 1 })).status).toBe(200);
  expect((await call(first, "/state")).status).toBe(401);
  expect((await call("", "/login", { passcode: account.password, username: account.username })).status).toBe(401);
  const second = await login(password, profile.username);
  profile.username = "renamed.b";
  expect((await call(coach, url, { ...profile, revision: 2 })).status).toBe(200);
  expect((await call(second, "/me")).status).toBe(401);
  const third = await login(password, profile.username);
  expect((await call(coach, url, { ...profile, enabled: false, revision: 3 })).status).toBe(200);
  expect((await call(third, "/shadow")).status).toBe(401);
  expect((await call("", "/login", { username: profile.username, passcode: password })).status).toBe(401);
  expect((await state(coach, id)).student?.enabled).toBe(false);
  expect((await call(coach, url, { ...profile, revision: 4 })).status).toBe(200);
  expect((await call(third, "/shadow")).status).toBe(401);
  const current = await login(password, profile.username);
  expect(await (await call(current, "/shadow")).json()).toHaveLength(1);
});

it("原学员可继续使用旧口令，明确开设账号后旧口令和会话失效，学习历史不变", async () => {
  const old = await login("learner-test");
  const path = "/students/" + ORIGINAL;
  await call(coach, "/mistakes", { said: "演示", better: "演示句", kind: "word" });
  const previous = (await state(old)).mistakes;
  expect(previous).toHaveLength(1);
  const nameOnly = { name: "练习甲", username: "", enabled: true, revision: 0, aiEnabled: true };
  expect((await call(coach, path, nameOnly)).status).toBe(200);
  expect((await state(old)).student?.name).toBe(nameOnly.name);
  expect((await call(coach, path, { ...nameOnly, username: "first", revision: 1 })).status).toBe(400);
  await add();
  expect((await call(coach, path, { ...account, revision: 1 })).status).toBe(409);
  expect((await call(coach, path, { ...account, username: "first", revision: 1 })).status).toBe(200);
  expect((await call(old, "/state")).status).toBe(401);
  expect((await call("", "/login", { passcode: "learner-test" })).status).toBe(401);
  const converted = await login(account.password, "first");
  expect((await state(converted)).mistakes).toEqual(previous);
  expect((await call(coach, path, { ...nameOnly, revision: 2 })).status).toBe(400);
});

it("两个课堂能同时上同一课、带走同一句，统计只计自己的完成和复习", async () => {
  const id = await add();
  const cookie = await login(account.password, account.username);
  const topicId = "tea-house";
  const phrase = topicById.get(topicId)!.phrases[0]!.zh;
  for (const room of [ORIGINAL, id]) {
    expect((await call(coach, "/sessions", { topicId }, room)).ok).toBe(true);
  }
  expect((await roster()).map((s) => s.live)).toEqual([true, true]);
  for (const room of [ORIGINAL, id]) {
    const session = (await state(coach, room)).sessions[0]!;
    expect((await call(coach, "/sessions/" + session.id + "/finish", { takeaways: [phrase] }, room)).ok).toBe(true);
    expect((await state(coach, room)).takeaways).toHaveLength(1);
  }
  await env.DB.prepare("UPDATE mistakes SET due_on = '2026-01-01'").run();
  const snap = await state(cookie);
  const path = "/mistakes/" + snap.takeaways![0]!.id + "/review";
  expect((await call(cookie, path, { rating: "good" })).status).toBe(200);
  expect(await roster()).toMatchObject([
    { id: ORIGINAL, live: false, topics: 1, completed: 1, reviews: 0, due: 1, lastDate: snap.today },
    { id, live: false, topics: 1, completed: 1, reviews: 1, due: 0, lastDate: snap.today },
  ]);
  const selected = (await state(cookie)).undoReviewId;
  expect((await call(cookie, "/reviews/" + selected + "/undo", {})).status).toBe(200);
  expect((await roster())[1]).toMatchObject({ reviews: 0, due: 1 });
});

it("相同月份可以分别上传独白，教练只下载当前学员的导出与录音", async () => {
  const id = await add();
  const student = await login(account.password, account.username);
  const original = await login("learner-test");
  const { today } = await state(student);
  const slot = monthlySlot(today.slice(0, 7));
  async function record(cookie: string, seconds: number) {
    const samples = seconds * VOICE_RATE;
    const bytes = new Uint8Array(WAV_HEADER + samples * 2);
    bytes.set(headerFor(samples));
    const res = await app.fetch(new Request(root + "/api/recordings", {
      method: "POST", body: bytes, headers: {
        Origin: root, Cookie: cookie, "Content-Type": "audio/wav",
        "X-Voice-Slot": slot, "X-Voice-Consent": CONSENT_VERSION, "X-Replaces": "",
      },
    }), env);
    expect(res.status).toBe(201);
    return (await res.json() as { id: string }).id;
  }
  const a = await record(original, 1);
  const b = await record(student, 2);
  expect(a).not.toBe(b);
  expect((await state(original)).recordings).toMatchObject([{ id: a, durationMs: 1000 }]);
  expect((await state(student)).recordings).toMatchObject([{ id: b, durationMs: 2000 }]);
  expect((await call(original, "/recordings/" + b)).status).toBe(404);
  expect((await call(coach, "/recordings/" + b)).status).toBe(404);
  const recording = "/recordings/" + b + "?classroom=" + id;
  expect((await call(original, recording)).status).toBe(401);
  const response = await call(coach, recording);
  expect(response.status).toBe(200);
  expect((await response.arrayBuffer()).byteLength).toBe(WAV_HEADER + 4 * VOICE_RATE);
  const file = await (await call(coach, "/export?classroom=" + id)).text();
  expect(file).toContain(b);
  for (const excluded of [a, account.name, id, "password_hash", "username"]) expect(file).not.toContain(excluded);
});
