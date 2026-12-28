import { applyD1Migrations } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { beforeEach, expect, it } from "vitest";
import type { Snapshot } from "../../shared/types.ts";
import { BACKUP_TABLES, ORIGINAL } from "../../shared/backup.ts";

const origin = "https://example.com";
const other = "other";
let coach: string, learner: string;

function call(cookie: string, classroom: string, path: string, body?: unknown, method = body === undefined ? "GET" : "POST") {
  return exports.default.fetch(new Request(origin + "/api" + path, {
    method, headers: { "Content-Type": "application/json", Origin: origin, Cookie: cookie, "X-Classroom": classroom },
    body: body === undefined ? undefined : JSON.stringify(body),
  }));
}

async function login(passcode: string) {
  const res = await call("", ORIGINAL, "/login", { passcode });
  expect(res.status).toBe(200);
  return res.headers.get("Set-Cookie")!.split(";")[0]!;
}

async function state(classroom: string) {
  const response = await call(coach, classroom, "/state");
  expect(response.status).toBe(200);
  return response.json<Snapshot>();
}

beforeEach(async () => {
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  await env.DB.batch([
    ...BACKUP_TABLES.toReversed().map((table) => env.DB.prepare("DELETE FROM " + table)),
    env.DB.prepare("DELETE FROM students WHERE id = ?").bind(other),
  ]);
  await env.DB.prepare("INSERT INTO students (id, name, username, password_hash) VALUES (?, '演示乙', 'sample', 'placeholder')").bind(other).run();
  coach ??= await login("coach-test");
  learner ??= await login("learner-test");
});

it("原课堂保持原登录，教练切换后只有对应的黑板、错句、跟读和导出", async () => {
  const post = (path: string, data: unknown) => call(coach, other, path, data);
  const session = await (await post("/sessions", { topicId: "tea-house" })).json<{id: string}>();
  const path = "/sessions/" + session.id;
  const board = { text: "示范板书乙", revision: 0 };
  expect((await call(coach, other, path + "/board", board, "PUT")).status).toBe(200);
  const note = { said: "模拟原话乙", better: "先喝口茶吧。", kind: "word" };
  const { id } = await (await post("/mistakes", note)).json<{ id: string }>();
  const book = await (await post("/shadow", { title: "演示乙", lines: ["这杯茶真香。"] })).json<{id: string}>();
  const current = await state(other);
  expect(current.sessions[0]?.board?.text).toBe(board.text);
  expect(current.mistakes[0]?.sessionId).toBe(session.id);
  expect((await state(ORIGINAL)).sessions).toEqual([]);
  expect((await state(ORIGINAL)).mistakes).toEqual([]);
  expect((await call(learner, other, "/state")).status).toBe(401);
  expect((await call(learner, ORIGINAL, path + "/board")).status).toBe(404);
  expect((await call(coach, ORIGINAL, path + "/board", board, "PUT")).status).toBe(404);
  expect(await (await call(learner, ORIGINAL, path + "/live")).json()).toEqual({ phrasesUsed: null });
  expect((await call(coach, ORIGINAL, path + "/finish", {})).status).toBe(404);
  expect((await call(coach, ORIGINAL, "/mistakes/" + id, note, "PUT")).status).toBe(404);
  expect((await call(learner, ORIGINAL, "/mistakes/" + id + "/issues", { part: "zh" })).status).toBe(404);
  expect((await call(coach, ORIGINAL, "/shadow/" + book.id)).status).toBe(404);
  expect(await (await call(learner, ORIGINAL, "/shadow")).json()).toEqual([]);
  expect((await call(learner, ORIGINAL, "/shadow/" + book.id, undefined, "DELETE")).status).toBe(409);
  expect((await call(coach, other, "/shadow/" + book.id)).status).toBe(200);
  expect((await post(path + "/finish", { feedback: "示范反馈乙" })).status).toBe(200);
  expect((await post("/topics/tea-house/proofread", {})).status).toBe(200);
  expect((await state(other)).checkedTopics).toEqual(["tea-house"]);
  expect((await state(ORIGINAL)).checkedTopics).toEqual([]);
  const file = await (await call(coach, other, "/export")).text();
  for (const value of [note.said, board.text, book.id, "示范反馈乙"]) expect(file).toContain(value);
  expect(file).not.toMatch(/password_hash|student_id|placeholder|other:tea-house/);
  expect(await (await call(coach, ORIGINAL, "/export")).text()).not.toContain(note.said);
});

it("两边复习、撤销、校对、录音目录互不干扰", async () => {
  const note = { said: "杯子一个", better: "一个杯子", kind: "order" };
  for (const room of [ORIGINAL, other]) await call(coach, room, "/mistakes", note);
  await env.DB.prepare("UPDATE mistakes SET due_on = '2026-01-01'").run();
  for (const room of [ORIGINAL, other]) {
    const id = (await state(room)).mistakes[0]!.id;
    const path = "/mistakes/" + id + "/review";
    expect((await call(coach, room === ORIGINAL ? other : ORIGINAL, path, { rating: "good" })).status).toBe(404);
    expect((await call(coach, room, path, { rating: "good" })).status).toBe(200);
  }
  const a = await state(ORIGINAL);
  const b = await state(other);
  expect(a.reviewCount).toBe(1);
  expect(b.reviewCount).toBe(1);
  expect(a.undoReviewId).toBeTruthy();
  expect(b.undoReviewId).toBeTruthy();
  const undo = "/reviews/" + b.undoReviewId + "/undo";
  expect((await call(coach, ORIGINAL, undo, {})).status).toBe(409);
  expect((await call(coach, other, undo, {})).status).toBe(200);
  expect((await state(ORIGINAL)).reviewCount).toBe(1);
  expect((await state(other)).reviewCount).toBe(0);
  await call(coach, other, "/topics/tea-house/issues", { lineKey: "title", part: "zh" });
  const issue = (await state(other)).issues![0]!;
  expect((await state(ORIGINAL)).issues).toEqual([]);
  expect((await call(coach, ORIGINAL, "/issues/" + issue.id + "/resolve", {})).status).toBe(409);
  await env.DB.prepare(`INSERT INTO recordings (id,slot,owner,status,bytes,duration_ms,recorded_on,created_at,student_id)
    VALUES ('rec','monthly/2026-12','learner','ready',32044,1000,'2026-12-28','t1',?)`).bind(other).run();
  expect((await state(other)).recordings).toHaveLength(1);
  expect((await state(ORIGINAL)).recordings).toEqual([]);
  expect((await call(learner, ORIGINAL, "/recordings/rec")).status).toBe(404);
  expect((await call(learner, ORIGINAL, "/recordings/rec", undefined, "DELETE")).status).toBe(404);
  expect((await state(other)).recordings).toHaveLength(1);
});
