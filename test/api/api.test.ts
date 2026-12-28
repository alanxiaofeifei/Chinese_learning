import { CONSENT_VERSION, correctionRevision, headerFor, homeworkSlot, mistakeSlot, monthlySlot, phraseSlot, VOICE_RATE, WAV_HEADER } from "../../shared/voice.ts";
import { questionSlot, textSlot, type PrivateText } from "../../shared/shadow.ts";
import { WEEKLY_STATUS } from "../../shared/weekly.ts";
import { applyD1Migrations } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { badges, starsFor } from "../../shared/rewards.ts";
import { addDays } from "../../shared/date.ts";
import { reviewDays } from "../../shared/reviewDays.ts";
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
  expect(res.headers.get("X-App-Version")).toBe(env.APP_VERSION);
  return res.headers.get("Set-Cookie")!.split(";")[0]!;
}

const state = async (cookie: string) => (await call("GET", "/state", undefined, cookie)).json<Snapshot>();

const mistake = { said: "我吃饭在公司。", better: "我在公司吃饭。", kind: "order", note: "" };

let coach: string;
let learner: string;

beforeEach(async () => {
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  await env.DB.batch(["shadow_texts", "recordings", "content_issues", "topic_checks", "reviews", "mistakes", "sessions"].map((t) => env.DB.prepare(`DELETE FROM ${t}`)));
  coach ??= await login("coach-test");
  learner ??= await login("learner-test");
});

describe("发布检查", () => {
  it("健康检查只透露版本和数据库状态，身份检查要登录", async () => {
    const response = await call("GET", "/health");
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(response.headers.get("X-App-Version")).toBe(env.APP_VERSION);
    expect(await response.json()).toEqual({ version: env.APP_VERSION, database: true });
    expect((await call("GET", "/me")).status).toBe(401);
    const me = await call("GET", "/me", undefined, coach);
    expect(me.headers.get("X-App-Version")).toBe(env.APP_VERSION);
    expect(await me.json()).toEqual({ role: "coach" });
    const tips = await call("GET", "/review-tip", undefined, coach);
    expect(tips.headers.get("X-App-Version")).toBe(env.APP_VERSION);
    const missing = await call("GET", "/missing", undefined, coach);
    expect(missing.status).toBe(404);
    expect(missing.headers.get("X-App-Version")).toBe(env.APP_VERSION);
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
  it("学员只取正在上课的目标句，收工后提示更新回顾", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    const base = "/sessions/" + id;
    const path = base + "/live";
    expect((await call("GET", path)).status).toBe(401);
    expect(await (await call("GET", path, undefined, learner)).json()).toEqual({ phrasesUsed: [] });
    const phrasesUsed = topic.phrases.slice(0, 3).map(({ zh }) => zh);
    await call("PATCH", base, { phrasesUsed }, coach);
    const response = await call("GET", path, undefined, learner);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(await response.json()).toEqual({ phrasesUsed });
    await call("POST", base + "/finish", { feedback: "收工" }, coach);
    expect(await (await call("GET", path, undefined, learner)).json()).toEqual({ phrasesUsed: null });
  });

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

  it("带走最多三句真目标句，保存失败不收工，隔天可评分和撤销且不算错句", async () => {
    const path = "/sessions/" + (await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>()).id;
    const phrases = topic.phrases.map((p) => p.zh);
    for (const takeaways of [phrases.slice(0, 4), [phrases[0], phrases[0]], ["其他话题的句子"], 3, [null]]) {
      expect((await call("POST", path + "/finish", { takeaways }, coach)).status).toBe(400);
    }
    expect((await state(coach)).sessions[0]?.finishedAt).toBeNull();
    expect((await state(coach)).takeaways).toHaveLength(0);
    const selected = phrases.slice(0, 3);
    expect((await call("POST", path + "/finish", { takeaways: selected }, learner)).status).toBe(403);
    expect((await call("POST", path + "/finish", { takeaways: selected }, coach)).status).toBe(200);
    expect((await call("POST", path + "/finish", { takeaways: [phrases[3]] }, coach)).status).toBe(404);
    const snap = await state(learner);
    expect(snap.sessions[0]?.takeaways).toEqual(selected);
    expect(snap.mistakes).toEqual([]);
    expect(snap.takeaways).toHaveLength(3);
    const card = snap.takeaways![0]!;
    expect(selected).toContain(card.better);
    expect(card).toMatchObject({ targetTopicId: topic.id, dueOn: addDays(snap.today, 1), box: 0 });
    const url = "/mistakes/" + card.id;
    expect((await call("PUT", url, mistake, coach)).status).toBe(404);
    expect((await call("POST", url + "/relapse", {}, coach)).status).toBe(404);
    expect((await call("DELETE", url, undefined, coach)).status).toBe(404);
    expect((await call("POST", url + "/review", { rating: "good" }, learner)).status).toBe(409);
    await env.DB.prepare("UPDATE mistakes SET due_on = '2020-01-01' WHERE id = ?").bind(card.id).run();
    const rate = () => call("POST", url + "/review", { rating: "good" }, learner);
    const { id } = await (await rate()).json<{ id: string }>();
    expect((await state(coach)).takeaways?.find((m) => m.id === card.id)?.box).toBe(1);
    expect((await call("POST", "/reviews/" + id + "/undo", {}, learner)).status).toBe(200);
    expect((await state(coach)).takeaways?.find((m) => m.id === card.id)?.box).toBe(0);
    await rate();
    const next = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    expect((await call("POST", "/sessions/" + next.id + "/finish", { takeaways: selected }, coach)).status).toBe(200);
    const after = await state(coach);
    expect(after.takeaways).toHaveLength(3);
    expect(after.takeaways?.find((m) => m.id === card.id)?.box).toBe(1);
  });

  it("两端合计每天最多 15 句，第十六次被拒绝，撤销能重评，完成当日份额就有温故星", async () => {
    const path = "/sessions/" + (await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>()).id;
    const day = (await state(coach)).today;
    await env.DB.batch(Array.from({ length: 16 }, (_, i) => env.DB.prepare(
      "INSERT INTO mistakes (id,said,better,kind,created_at,created_on,due_on,target_topic_id) VALUES (?,?,?,'natural',?,?,?,?)",
    ).bind("c" + i, "演示", i ? "示例" + i : topic.phrases[0]!.zh, day + "T01:00:00Z", day, day, i ? null : topic.id)));
    const rate = (i: number) => call("POST", "/mistakes/c" + i + "/review", { rating: "good" }, i % 2 ? coach : learner);
    for (let i = 0; i < 14; i++) expect((await rate(i)).status).toBe(200);
    const results = await Promise.all([rate(14), rate(15)]);
    expect(results.map((r) => r.status).sort()).toEqual([200, 409]);
    const full = await state(coach);
    expect(full.reviewCount).toBe(15);
    const last = full.reviews[0]!;
    const who = last.ratedBy === "coach" ? coach : learner;
    expect((await call("POST", "/reviews/" + last.id + "/undo", {}, who)).status).toBe(200);
    expect((await state(learner)).reviewCount).toBe(14);
    const undone = last.mistakeId === "c15" ? 15 : 14;
    expect((await rate(undone)).status).toBe(200);
    expect((await rate(29 - undone)).status).toBe(409);
    expect((await call("POST", path + "/finish", {}, coach)).status).toBe(200);
    expect((await state(learner)).sessions[0]?.reviewsCleared).toBe(true);
  });

  it("P6 教练可修订收工反馈、听感和目标句，删除前需要确认并保留错句", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    await call("POST", "/mistakes", mistake, coach);
    const base = `/sessions/${id}`;
    const path = base + "/recap";
    const changes = { feedback: "地点说得很清楚。", guess: "rare", phrasesUsed: topic.phrases.slice(0, 3).map((p) => p.zh) };
    expect((await call("POST", base + "/finish", { feedback: "旧的演示反馈" }, coach)).status).toBe(200);
    const before = (await state(learner)).sessions[0]!;
    expect((await call("PUT", path, changes, coach)).status).toBe(200);
    const after = (await state(learner)).sessions[0]!;
    expect(after).toMatchObject({ ...before, ...changes });
    expect(starsFor(after)).toHaveLength(3);
    expect((await call("PUT", path, changes, learner)).status).toBe(403);
    expect((await call("PUT", path, { ...changes, guess: "x" }, coach)).status).toBe(400);
    expect((await call("PUT", path, { ...changes, phrasesUsed: ["未收录"] }, coach)).status).toBe(400);
    expect((await call("DELETE", path, { confirm: id }, learner)).status).toBe(403);
    expect((await call("DELETE", path, { confirm: "other" }, coach)).status).toBe(400);
    expect((await call("DELETE", base, undefined, coach)).status).toBe(404);
    expect((await state(coach)).sessions).toEqual([after]);
    expect((await call("DELETE", path, { confirm: id }, coach)).status).toBe(200);
    const result = await state(coach);
    expect(result.sessions).toHaveLength(0);
    expect(result.mistakes[0]).toMatchObject({ said: mistake.said, sessionId: null });
    expect((await call("DELETE", path, { confirm: id }, coach)).status).toBe(404);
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

  it("P5 删错句清空文字，保留已得徽章和复习记录", async () => {
    const id = await add();
    await makeDue(id);
    await env.DB.prepare("UPDATE mistakes SET box = 4, note = '演示说明' WHERE id = ?").bind(id).run();
    await call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner);
    const before = await state(coach);
    const earned = (snap: Snapshot) => badges(snap, TOPICS).filter((b) => b.have >= b.need).map((b) => b.id);
    expect(earned(before)).toContain("mastered-1");
    expect((await call("DELETE", `/mistakes/${id}`, undefined, coach)).status).toBe(200);
    const after = await state(coach);
    expect(after.reviewCount).toBe(1);
    expect(earned(after)).toEqual(earned(before));
    expect(after.mistakes).toHaveLength(0);
    const row = await env.DB.prepare("SELECT * FROM mistakes WHERE id = ?").bind(id).first();
    expect(row).toMatchObject({ said: "", better: "", note: "", box: 5, kind: "order", due_on: null });
    for (const original of [mistake.said, mistake.better, "演示说明"]) {
      expect(JSON.stringify([after, row])).not.toContain(original);
    }
    expect((await call("PUT", `/mistakes/${id}`, mistake, coach)).status).toBe(404);
    expect((await call("POST", `/mistakes/${id}/review`, { rating: "again" }, coach)).status).toBe(404);
  });

  it("复习保留评分人、时刻和之前的等级，复发时回到第一级", async () => {
    const id = await add();
    await makeDue(id);
    await env.DB.prepare("UPDATE mistakes SET box = 4 WHERE id = ?").bind(id).run();
    const review = () => call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner);
    const responses = await Promise.all([review(), review()]);
    expect(responses.map((res) => res.status).sort()).toEqual([200, 409]);
    const before = await state(coach);
    expect(before.reviews).toHaveLength(1);
    expect(before.reviews[0]).toMatchObject({ mistakeId: id, previousBox: 4, previousDueOn: "2020-01-01", ratedBy: "learner", reviewedOn: before.today });
    expect(Date.parse(before.reviews[0]!.reviewedAt!)).toBeGreaterThan(0);
    const { id: sessionId } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    const path = `/mistakes/${id}/relapse`;
    expect((await call("POST", path, {}, learner)).status).toBe(403);
    expect((await call("POST", path, {}, coach)).status).toBe(201);
    const snap = await state(learner);
    expect(snap.relapses[0]).toMatchObject({ mistakeId: id, sessionId, occurredOn: snap.today, previousBox: 5 });
    expect(snap.mistakes[0]).toMatchObject({ box: 0, dueOn: addDays(snap.today, 1) });
    expect(badges(snap, TOPICS).find((b) => b.id === "mastered-1")?.have).toBe(1);
    expect((await review()).status).toBe(409);
  });

  it("听者的感受可选，学员看得到，不影响星星", async () => {
    for (const guess of [null, "rare", "sometimes", "often"]) {
      const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
      const finish = (value: unknown) => call("POST", `/sessions/${id}/finish`, { guess: value }, coach);
      expect((await finish("bad")).status).toBe(400);
      expect((await finish(guess)).status).toBe(200);
      const s = (await state(learner)).sessions.find((s) => s.id === id)!;
      expect(s.guess).toBe(guess);
      expect(starsFor(s)).toEqual(["talk", "review"]);
    }
  });

  it("只有教练能导出完整 JSON，已删文本不会进入文件", async () => {
    const id = await add();
    await makeDue(id);
    await call("POST", `/mistakes/${id}/review`, { rating: "hint" }, learner);
    expect((await call("GET", "/export")).status).toBe(401);
    expect((await call("GET", "/export", undefined, learner)).status).toBe(403);
    const data = await call("GET", "/export", undefined, coach);
    expect(data.status).toBe(200);
    expect(data.headers.get("content-disposition")).toContain("attachment");
    expect(data.headers.get("cache-control")).toContain("no-store");
    const file = await data.json<{ tables: { mistakes: typeof mistake[]; reviews: unknown[] } }>();
    expect(file.tables.mistakes[0]).toMatchObject(mistake);
    expect(file.tables.reviews).toHaveLength(1);
    await call("DELETE", `/mistakes/${id}`, undefined, coach);
    const after = await (await call("GET", "/export", undefined, coach)).text();
    expect(after).not.toContain(mistake.said);
    expect(after).not.toContain(mistake.better);
  });

  it("只能撤销自己今天最后一次评分一次，恢复原等级和原到期日", async () => {
    const first = await add();
    const second = await add();
    await makeDue(first);
    await makeDue(second);
    await env.DB.prepare("UPDATE mistakes SET box = 3 WHERE id = ?").bind(second).run();
    const rate = async (id: string) => (await (await call("POST", `/mistakes/${id}/review`, { rating: "again" }, learner)).json<{ id: string }>()).id;
    const undo = (id: string, cookie = learner) => call("POST", `/reviews/${id}/undo`, {}, cookie);
    const a = await rate(first);
    const b = await rate(second);
    expect((await undo(a)).status).toBe(409);
    expect((await undo(b, coach)).status).toBe(409);
    expect((await undo(b)).status).toBe(200);
    expect((await undo(b)).status).toBe(409);
    expect((await undo(a)).status).toBe(409);
    const snap = await state(learner);
    expect(snap.reviewCount).toBe(1);
    expect(snap.mistakes.find((m) => m.id === second)).toMatchObject({ box: 3, dueOn: "2020-01-01" });
    expect(await rate(second)).toBeTruthy();
  });

  it("复发或删除后不允许用撤销覆盖后来的记录", async () => {
    for (const action of ["relapse", "delete"]) {
      const id = await add();
      await makeDue(id);
      const { id: r } = await (await call("POST", `/mistakes/${id}/review`, { rating: "good" }, learner)).json<{ id: string }>();
      if (action === "relapse") await call("POST", `/mistakes/${id}/relapse`, {}, coach);
      else await call("DELETE", `/mistakes/${id}`, undefined, coach);
      expect((await call("POST", `/reviews/${r}/undo`, {}, learner)).status).toBe(409);
    }
  });

  it("改错句、删错句", async () => {
    const id = await add();
    await call("PUT", `/mistakes/${id}`, { ...mistake, better: "我在公司吃的饭。", kind: "aspect" }, coach);
    expect((await state(coach)).mistakes[0]).toMatchObject({ better: "我在公司吃的饭。", kind: "aspect" });
    expect((await call("DELETE", `/mistakes/${id}`, undefined, coach)).status).toBe(200);
    expect((await state(coach)).mistakes).toHaveLength(0);
  });
});

describe("话题校对", () => {
  it("听辨三处都能报错。课堂结束后当天可以加练新句和看板书，明天仍能正常复习", async () => {
    const topicId = "broken-call";
    const path = "/topics/" + topicId + "/issues";
    const correction = { lineKey: "hear-1", part: "pinyin" };
    expect((await call("POST", "/topics/how-was-today/issues", correction, learner)).status).toBe(400);
    expect((await call("POST", path, { ...correction, lineKey: "hear-2" }, learner)).status).toBe(400);
    expect((await call("POST", path, correction, learner)).status).toBe(200);
    expect((await call("POST", path, { lineKey: "clue-0", part: "vi" }, coach)).status).toBe(200);
    expect((await call("POST", path, { lineKey: "reply-1", part: "en" }, learner)).status).toBe(200);
    const before = await state(coach);
    expect(before.issues).toHaveLength(3);
    expect(before.issues).toContainEqual(expect.objectContaining({ ...correction, topicId, markedBy: "learner" }));
    expect(before.sessions).toHaveLength(0);
    const { id } = await (await call("POST", "/sessions", { topicId }, coach)).json<{ id: string }>();
    const base = "/sessions/" + id;
    expect((await call("PUT", base + "/board", { text: "断断续续", revision: 0 }, coach)).status).toBe(200);
    const phrase = "我这边看得到画面，听不到声音。";
    expect((await call("POST", base + "/finish", { takeaways: [phrase] }, coach)).status).toBe(200);
    const snap = await state(learner);
    const day = reviewDays(snap).days.get(snap.sessions[0]!.heldOn)!;
    expect(day.lessons).toMatchObject([{ id, topicId, hasBoard: true }]);
    expect([...day.cards.values()]).toMatchObject([{
      reason: "phrase", note: { better: phrase, dueOn: addDays(snap.takeaways![0]!.createdOn, 1), box: 0 },
    }]);
    expect(await (await call("GET", base + "/board", undefined, learner)).json()).toMatchObject({ text: "断断续续" });
    expect(snap.mistakes).toEqual(before.mistakes);
    expect(snap.reviewCount).toBe(before.reviewCount);
  });

  it("八大菜系图菜单能独立标记和复查，不接受错课、错行或不存在的译文", async () => {
    const before = await state(coach);
    const path = "/topics/eight-cuisines/issues";
    for (const [lineKey, part] of [["ask-8", "zh"], ["dish-01", "en"], ["answer-1", "tw"], ["id-3", "vi"]]) {
      expect((await call("POST", path, { lineKey, part }, learner)).status).toBe(400);
    }
    const issue = { lineKey: "dish-3", part: "pinyin" };
    expect((await call("POST", "/topics/steamed-buns/issues", issue, learner)).status).toBe(400);
    expect((await call("POST", path, issue, learner)).status).toBe(200);
    expect((await call("POST", path, { lineKey: "answer-7", part: "vi" }, coach)).status).toBe(200);
    const after = await state(coach);
    expect(after.issues).toHaveLength(2);
    expect(after.issues).toContainEqual(expect.objectContaining({ ...issue, topicId: "eight-cuisines", markedBy: "learner" }));
    expect(after.sessions).toEqual(before.sessions);
    expect(after.mistakes).toEqual(before.mistakes);
    expect(after.reviewCount).toBe(before.reviewCount);
  });

  it("两人都能标记口语卡，词目只标汉字和读音，练习不进入课堂成绩", async () => {
    const path = "/topics/pin-trade/issues";
    const before = await state(learner);
    for (const [lineKey, part] of [["term-0", "vi"], ["cue-2", "zh"], ["retell-1", "tw"], ["usage-01", "en"]]) {
      expect((await call("POST", path, { lineKey, part }, learner)).status).toBe(400);
    }
    for (const [lineKey, part] of [["term-0", "pinyin"], ["cue-1", "zh"], ["usage-0", "vi"], ["spoken-1", "en"], ["retell-1", "vi"]]) {
      expect((await call("POST", path, { lineKey, part }, learner)).status).toBe(200);
      expect((await call("POST", path, { lineKey, part }, coach)).status).toBe(200);
    }
    const after = await state(learner);
    expect(after.issues).toHaveLength(5);
    expect(after.issues).toContainEqual(expect.objectContaining({ topicId: "pin-trade", lineKey: "usage-0", part: "vi", markedBy: "learner" }));
    expect(after.sessions).toEqual(before.sessions);
    expect(after.mistakes).toEqual(before.mistakes);
    expect(after.reviewCount).toEqual(before.reviewCount);
  });

  it("学员能标记新课背景，教练能带走含网络用语的目标句，原课保持原样", async () => {
    const old = (await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>()).id;
    await call("POST", "/sessions/" + old + "/finish", { feedback: "昨天的课" }, coach);
    const before = (await state(learner)).sessions[0]!;
    const topicId = "pin-trade";
    const issue = { lineKey: "background", part: "vi" };
    expect((await call("POST", "/topics/" + topic.id + "/issues", issue, learner)).status).toBe(400);
    expect((await call("POST", "/topics/" + topicId + "/issues", issue, learner)).status).toBe(200);
    const { id } = await (await call("POST", "/sessions", { topicId }, coach)).json<{ id: string }>();
    const phrasesUsed = TOPICS.find((t) => t.id === topicId)!.phrases.slice(0, 3).map((p) => p.zh);
    expect((await call("PATCH", "/sessions/" + id, { phrasesUsed }, coach)).status).toBe(200);
    expect((await call("POST", "/sessions/" + id + "/finish", { takeaways: phrasesUsed }, coach)).status).toBe(200);
    const after = await state(learner);
    expect(after.sessions.find((s) => s.id === old)).toEqual(before);
    expect(after.issues).toContainEqual(expect.objectContaining({ ...issue, topicId, markedBy: "learner" }));
    expect(starsFor(after.sessions.find((s) => s.id === id)!)).toContain("natural");
    expect(after.takeaways?.map((t) => t.better).sort()).toEqual([...phrasesUsed].sort());
    for (const t of after.takeaways!) expect(t).toMatchObject({ targetTopicId: topicId, dueOn: addDays(after.today, 1) });
  });

  it("私人改法也能报错，待改表只记位置，删句后清单和导出都找不到文本", async () => {
    const { id } = await (await call("POST", "/mistakes", mistake, coach)).json<{ id: string }>();
    const path = "/mistakes/" + id;
    expect((await call("POST", path + "/issues", { part: "vi" }, learner)).status).toBe(400);
    expect((await call("POST", path + "/issues", { part: "pinyin" }, learner)).status).toBe(200);
    expect((await call("POST", path + "/issues", { part: "pinyin" }, coach)).status).toBe(200);
    const issues = (await state(coach)).issues!;
    expect(issues).toHaveLength(1);
    expect(issues[0]).toMatchObject({ topicId: "@note", lineKey: id, part: "pinyin" });
    expect(JSON.stringify(issues)).not.toContain(mistake.better);
    await call("DELETE", path, undefined, coach);
    expect((await state(learner)).issues).toEqual([]);
    expect((await call("POST", path + "/issues", { part: "zh" }, learner)).status).toBe(404);
    const file = await (await call("GET", "/export", undefined, coach)).text();
    expect(file).not.toContain(mistake.said);
    expect(file).not.toContain(mistake.better);
  });

  it("只接受登录者对真实内容的标记，同一位置同一语言去重，只有教练能确认", async () => {
    const path = "/topics/" + topic.id;
    const issue = { lineKey: "phrase-0", part: "vi" };
    expect((await call("POST", path + "/issues", issue)).status).toBe(401);
    for (const invalid of [{ part: "bad" }, { lineKey: "phrase-50" }, { lineKey: "constructor" }, { lineKey: "from-0" }]) {
      expect((await call("POST", path + "/issues", { ...issue, ...invalid }, learner)).status).toBe(400);
    }
    expect((await call("POST", path + "/issues", { lineKey: "follow-0", part: "zh" }, learner)).status).toBe(400);
    expect((await call("POST", path + "/proofread", {}, coach)).status).toBe(409);
    expect((await call("POST", path + "/issues", issue, learner)).status).toBe(200);
    expect((await call("POST", path + "/issues", issue, coach)).status).toBe(200);
    expect((await call("POST", path + "/issues", { ...issue, part: "pinyin" }, coach)).status).toBe(200);
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    expect((await call("POST", "/sessions/" + id + "/finish", {}, coach)).status).toBe(200);
    expect((await call("POST", path + "/proofread", {}, coach)).status).toBe(409);
    const issues = (await state(coach)).issues!;
    expect(issues).toHaveLength(2);
    expect(issues).toContainEqual(expect.objectContaining({ ...issue, topicId: topic.id, markedBy: "learner" }));
    for (const row of issues) {
      const url = "/issues/" + row.id + "/resolve";
      expect((await call("POST", url, {}, learner)).status).toBe(403);
      expect((await call("POST", url, {}, coach)).status).toBe(200);
      expect((await call("POST", url, {}, coach)).status).toBe(409);
    }
    expect((await state(coach)).issues).toEqual([]);
    expect((await call("POST", path + "/proofread", {}, learner)).status).toBe(403);
    expect((await call("POST", path + "/proofread", {}, coach)).status).toBe(200);
    expect((await state(learner)).checkedTopics).toEqual([topic.id]);
    await call("POST", path + "/issues", issue, learner);
    expect((await state(learner)).checkedTopics).toEqual([]);
    expect((await state(coach)).issues).toHaveLength(1);
  });
});

// 使用全零样本，只测存取录音的行为，不在测试里放真人音频。
function silence(seconds = 1) {
  const samples = seconds * VOICE_RATE;
  const bytes = new Uint8Array(WAV_HEADER + samples * 2);
  bytes.set(headerFor(samples));
  return bytes;
}

function sendVoice(slot: string, who: string, previous = "", bytes = silence(), consent = CONSENT_VERSION, revision = "") {
  return exports.default.fetch(new Request(ORIGIN + "/api/recordings", {
    method: "POST", body: bytes,
    headers: {
      Origin: ORIGIN, Cookie: who, "Content-Type": "audio/wav", "X-Voice-Slot": slot,
      "X-Voice-Consent": consent, "X-Replaces": previous, "X-Voice-Revision": revision,
    },
  }));
}

describe("睡前录音的同意、私有访问和删除", () => {
  it("只允许同意后的学员为已收工的课堂上传，拒绝超时和错误格式", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    const slot = homeworkSlot(id);
    expect((await sendVoice(slot, "")).status).toBe(401);
    expect((await sendVoice(slot, learner)).status).toBe(409);
    await call("POST", "/sessions/" + id + "/finish", { feedback: "" }, coach);
    expect((await sendVoice(slot, coach)).status).toBe(403);
    expect((await sendVoice(slot, learner, "", silence(), "")).status).toBe(403);
    expect((await sendVoice(slot, learner, "", silence(31))).status).toBe(400);
    expect((await sendVoice(slot, learner, "", silence(181))).status).toBe(413);
    const invalid = silence();
    invalid[0] = 0;
    expect((await sendVoice(slot, learner, "", invalid)).status).toBe(400);
    expect((await state(coach)).recordings).toEqual([]);
    expect((await sendVoice(slot, learner, "", silence(30))).status).toBe(201);
    expect((await state(coach)).recordings?.[0]?.durationMs).toBe(30000);
  });

  it("双方才能听，支持按范围播放。重录替换原件，只有本人能删除，R2 确实无文件", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    const slot = homeworkSlot(id);
    await call("POST", "/sessions/" + id + "/finish", { feedback: "说完了" }, coach);
    const response = await sendVoice(slot, learner);
    expect(response.status).toBe(201);
    const old = (await response.json<{ id: string }>()).id;
    const path = "/recordings/" + old;
    const meta = (await state(coach)).recordings!;
    expect(meta).toMatchObject([{ slot, id: old, owner: "learner", durationMs: 1000 }]);
    expect((await state(learner)).recordings).toEqual(meta);
    expect((await call("GET", path)).status).toBe(401);
    const file = await call("GET", path, undefined, coach);
    expect(file.headers.get("cache-control")).toContain("no-store");
    expect(file.headers.get("content-type")).toBe("audio/wav");
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(silence());
    async function range(value: string) {
      return exports.default.fetch(new Request(ORIGIN + "/api" + path, {
        headers: { Origin: ORIGIN, Cookie: learner, Range: value },
      }));
    }
    const probe = await range("bytes=0-1");
    expect(probe.status).toBe(206);
    expect(probe.headers.get("Content-Range")).toBe("bytes 0-1/32044");
    expect(new Uint8Array(await probe.arrayBuffer())).toEqual(new Uint8Array([82, 73]));
    expect((await (await range("bytes=-42")).arrayBuffer()).byteLength).toBe(42);
    expect((await (await range("bytes=44-")).arrayBuffer()).byteLength).toBe(32000);
    expect((await range("bytes=99999-")).status).toBe(416);
    const removeSession = () => call("DELETE", "/sessions/" + id + "/recap", { confirm: id }, coach);
    expect((await removeSession()).status).toBe(409);
    expect((await call("DELETE", path, undefined, coach)).status).toBe(403);
    expect((await sendVoice(slot, learner)).status).toBe(409);
    expect(await env.VOICES.head("private/" + old + ".wav")).not.toBeNull();
    const redo = await sendVoice(slot, learner, old, silence(2));
    expect(redo.status).toBe(201);
    const current = (await redo.json<{ id: string }>()).id;
    expect((await sendVoice(slot, learner, old)).status).toBe(409);
    expect(await env.VOICES.head("private/" + old + ".wav")).toBeNull();
    expect((await call("GET", path, undefined, coach)).status).toBe(404);
    expect((await state(coach)).recordings).toMatchObject([{ id: current, durationMs: 2000 }]);
    expect((await call("DELETE", "/recordings/" + current, undefined, learner)).status).toBe(200);
    expect(await env.VOICES.head("private/" + current + ".wav")).toBeNull();
    expect((await state(learner)).recordings).toEqual([]);
    expect((await removeSession()).status).toBe(200);
  });

  it("并发提交只保留一份，旧页面不能删除另一台刚保存的版本", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    await call("POST", "/sessions/" + id + "/finish", { feedback: "" }, coach);
    const slot = homeworkSlot(id);
    const first = await sendVoice(slot, learner);
    const old = (await first.json<{ id: string }>()).id;
    const replies = await Promise.all([sendVoice(slot, learner, old), sendVoice(slot, learner, old)]);
    expect(replies.map((r) => r.status).sort()).toEqual([201, 409]);
    const current = (await replies.find((r) => r.ok)!.json<{ id: string }>()).id;
    expect((await call("DELETE", "/recordings/" + old, undefined, learner)).status).toBe(404);
    expect((await state(learner)).recordings).toMatchObject([{ id: current }]);
    expect(await env.VOICES.head("private/" + current + ".wav")).not.toBeNull();
  });

  it("未传完的文件不公开，超过配额拒绝新录音，保留已保存的原件", async () => {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    await call("POST", "/sessions/" + id + "/finish", { feedback: "" }, coach);
    const slot = homeworkSlot(id);
    const old = (await (await sendVoice(slot, learner)).json<{ id: string }>()).id;
    await env.DB.prepare("INSERT INTO recordings(id,slot,owner,status,bytes,duration_ms,recorded_on,created_at) VALUES ('pending', ?, 'learner', 'saving', 32044, 1000, ?, ?)")
      .bind(slot, (await state(learner)).today, new Date().toISOString()).run();
    expect((await call("GET", "/recordings/pending", undefined, coach)).status).toBe(404);
    expect((await call("DELETE", "/recordings/" + old, undefined, learner)).status).toBe(409);
    expect((await sendVoice(slot, learner, old)).status).toBe(409);
    expect((await state(coach)).recordings).toMatchObject([{ id: old }]);
    await env.DB.prepare("UPDATE recordings SET slot = 'homework/other', bytes = 3999967956 WHERE id = 'pending'").run();
    expect((await sendVoice(slot, learner, old)).status).toBe(409);
    expect(await env.VOICES.head("private/" + old + ".wav")).not.toBeNull();
    await env.DB.prepare("UPDATE recordings SET created_at = '2001-01-01T00:00:00.000Z' WHERE id = 'pending'").run();
    expect((await sendVoice(slot, learner, old)).status).toBe(201);
    expect(await env.DB.prepare("SELECT 1 FROM recordings WHERE id = 'pending'").first()).toBeNull();
  });
});

describe("教练的真人示范", () => {
  it("只有教练可以录公开课文里的目标句，重复使用仍按原文找到同一条", async () => {
    const text = topic.phrases[0]!.zh;
    const slot = phraseSlot(topic.id, text);
    expect((await sendVoice(phraseSlot(topic.id, "不是原来的目标句"), coach)).status).toBe(400);
    expect((await sendVoice(slot, learner)).status).toBe(403);
    const response = await sendVoice(slot, coach);
    expect(response.status).toBe(201);
    const { id } = await response.json<{ id: string }>();
    expect((await state(learner)).recordings).toMatchObject([{ slot, owner: "coach" }]);
    const path = "/recordings/" + id;
    expect((await call("GET", path)).status).toBe(401);
    expect((await call("GET", path, undefined, learner)).status).toBe(200);
    expect((await call("DELETE", path, undefined, learner)).status).toBe(403);
    expect((await call("DELETE", path, undefined, coach)).status).toBe(200);
    expect(await env.VOICES.head("private/" + id + ".wav")).toBeNull();
  });

  it("改法不能和示范错配，允许修改备注，必须先移除示范才可删除或换改法", async () => {
    const { id } = await (await call("POST", "/mistakes", mistake, coach)).json<{ id: string }>();
    const path = "/mistakes/" + id;
    const revision = await correctionRevision(mistake.better);
    const send = (who: string, version = revision) =>
      sendVoice(mistakeSlot(id), who, "", silence(), CONSENT_VERSION, version);
    expect((await send(learner)).status).toBe(403);
    expect((await send(coach, "changed")).status).toBe(409);
    const upload = await send(coach);
    expect(upload.status).toBe(201);
    const voice = (await upload.json<{ id: string }>()).id;
    expect((await call("PUT", path, { ...mistake, note: "再说一次" }, coach)).status).toBe(200);
    const edit = () => call("PUT", path, { ...mistake, better: "我在家里吃饭。" }, coach);
    expect((await edit()).status).toBe(409);
    expect((await call("DELETE", path, undefined, coach)).status).toBe(409);
    expect((await state(learner)).mistakes[0]?.better).toBe(mistake.better);
    expect((await call("DELETE", "/recordings/" + voice, undefined, coach)).status).toBe(200);
    expect((await edit()).status).toBe(200);
    expect((await send(coach)).status).toBe(409);
    expect((await call("DELETE", path, undefined, coach)).status).toBe(200);
    expect((await send(coach)).status).toBe(400);
    expect((await state(learner)).recordings).toEqual([]);
  });
});

describe("每月同题独白", () => {
  it("只允许学员记录课堂时区的本月，最长两分钟，重录不影响上月", async () => {
    const month = (await state(learner)).today.slice(0, 7);
    const previous = addDays(month + "-01", -1).slice(0, 7);
    const earlier = monthlySlot(previous);
    const current = monthlySlot(month);
    expect((await sendVoice(earlier, learner)).status).toBe(400);
    expect((await sendVoice(monthlySlot("2099-12"), learner)).status).toBe(400);
    expect((await sendVoice(current, coach)).status).toBe(403);
    expect((await sendVoice(current, learner, "", silence(121))).status).toBe(400);
    const old = crypto.randomUUID();
    await env.DB.prepare("INSERT INTO recordings(id,slot,owner,status,bytes,duration_ms,recorded_on,created_at) VALUES (?, ?, 'learner', 'ready', 32044, 1000, ?, ?)")
      .bind(old, earlier, previous + "-01", previous + "-01T05:00:00Z").run();
    await env.VOICES.put("private/" + old + ".wav", silence());
    const fresh = await sendVoice(current, learner, "", silence(120));
    expect(fresh.status).toBe(201);
    const id = (await fresh.json<{ id: string }>()).id;
    const records = (await state(coach)).recordings!;
    expect(records).toMatchObject([{ slot: current, durationMs: 120000 }, { slot: earlier }]);
    expect((await sendVoice(earlier, learner, old)).status).toBe(400);
    expect((await sendVoice(current, learner, id)).status).toBe(201);
    expect((await call("GET", "/recordings/" + old, undefined, coach)).status).toBe(200);
    expect((await call("DELETE", "/recordings/" + old, undefined, learner)).status).toBe(200);
    expect((await state(coach)).recordings).toHaveLength(1);
  });
});

describe("教练的周备份状态", () => {
  it("未登录、学员不能查，教练只能查到通过校验的两项状态", async () => {
    const path = "/backup-status";
    expect((await call("GET", path)).status).toBe(401);
    expect((await call("GET", path, undefined, learner)).status).toBe(403);
    const status = async () => (await call("GET", path, undefined, coach)).json();
    expect(await status()).toBeNull();
    await env.VOICES.put(WEEKLY_STATUS, JSON.stringify({ monday: "2024-01-01", retained: 9, extra: "忽略" }));
    expect(await status()).toEqual({ monday: "2024-01-01", retained: 9 });
    await env.VOICES.put(WEEKLY_STATUS, JSON.stringify({ monday: "2024-01-02", retained: 42 }));
    expect(await status()).toBeNull();
    await env.VOICES.put(WEEKLY_STATUS, "{");
    expect(await status()).toBeNull();
    await env.VOICES.delete(WEEKLY_STATUS);
  });
});

describe("课堂黑板", () => {
  async function start() {
    const { id } = await (await call("POST", "/sessions", { topicId: topic.id }, coach)).json<{ id: string }>();
    return "/sessions/" + id;
  }

  it("只有教练可写，访客不可读。保留换行和缩进，收工后按需回看", async () => {
    const base = await start();
    const path = base + "/board";
    const input = { text: "下班了！\r\n  我总算到家了。", revision: 0 };
    const saved = { text: "下班了！\n  我总算到家了。", revision: 1 };
    expect((await call("GET", path)).status).toBe(401);
    expect((await call("PUT", path, input)).status).toBe(401);
    expect((await call("PUT", path, input, learner)).status).toBe(403);
    expect(await (await call("GET", path, undefined, learner)).json()).toEqual({ text: "", revision: 0 });
    expect(await (await call("PUT", path, input, coach)).json()).toEqual(saved);
    expect((await state(coach)).sessions[0]?.board).toEqual(saved);
    expect((await state(learner)).sessions[0]?.board).toEqual(saved);
    expect(await (await call("GET", base + "/live", undefined, learner)).json()).toEqual({ phrasesUsed: [], board: saved });
    expect((await call("POST", base + "/finish", { feedback: "换个场景说一遍。" }, coach)).status).toBe(200);
    const done = (await state(learner)).sessions[0]!;
    expect(done.hasBoard).toBe(true);
    expect(done.board).toBeUndefined();
    expect((await call("PUT", path, { ...saved, text: "迟到的内容" }, coach)).status).toBe(409);
    const recap = await call("GET", path, undefined, learner);
    expect(recap.headers.get("cache-control")).toContain("no-store");
    expect(await recap.json()).toEqual(saved);
    expect((await call("PUT", base + "/recap", { feedback: "换个词。", phrasesUsed: [], guess: null }, coach)).status).toBe(200);
    expect(await (await call("GET", path, undefined, coach)).json()).toEqual(saved);
    const backup = await (await call("GET", "/export", undefined, coach)).json<{ tables: { sessions: unknown[] } }>();
    expect(backup.tables.sessions[0]).toMatchObject({ board_text: saved.text, board_revision: 1 });
    expect(await (await call("GET", await start() + "/board", undefined, coach)).json()).toEqual({ text: "", revision: 0 });
  });

  it("两页同时编辑仅接受一个版本，断线重试幂等，清空能同步", async () => {
    const base = await start();
    const path = base + "/board";
    const both = await Promise.all(["一杯茶", "两杯水"].map((text) => call("PUT", path, { text, revision: 0 }, coach)));
    expect(both.map((r) => r.status).sort()).toEqual([200, 409]);
    const saved = await both.find((r) => r.ok)!.json<{ text: string; revision: number }>();
    expect(saved.revision).toBe(1);
    expect(await (await call("PUT", path, { text: saved.text, revision: 0 }, coach)).json()).toEqual(saved);
    const blank = { text: "", revision: 2 };
    expect(await (await call("PUT", path, { text: "\n  ", revision: 1 }, coach)).json()).toEqual(blank);
    expect(await (await call("GET", base + "/live", undefined, learner)).json()).toEqual({ phrasesUsed: [], board: blank });
    await call("POST", base + "/finish", { feedback: "收工" }, coach);
    expect((await state(learner)).sessions[0]?.hasBoard).toBeFalsy();
  });

  it("板书校验长度、版本和类型，错误请求不改变其他字段", async () => {
    const path = await start() + "/board";
    const before = await state(learner);
    for (const data of [
      { revision: 0 }, { text: null, revision: 0 }, { text: "a\0b", revision: 0 }, { text: "字".repeat(4001), revision: 0 },
      { text: "饭" }, { text: "饭", revision: "0" }, { text: "饭", revision: -1 }, { text: "饭", revision: 0.5 },
    ]) expect((await call("PUT", path, data, coach)).status).toBe(400);
    expect((await call("GET", "/sessions/missing/board", undefined, learner)).status).toBe(404);
    expect((await call("PUT", "/sessions/missing/board", { text: "饭", revision: 0 }, coach)).status).toBe(404);
    expect(await state(learner)).toEqual(before);
    expect((await call("PUT", path, { text: "字".repeat(4000), revision: 0 }, coach)).status).toBe(200);
  });
});

describe("影子跟读的课文和示范", () => {
  const book = { title: "街口的小店", lines: ["来一碗馄饨。", "好嘞！"] };

  it("只有登录后才能访问共享课文，按篇取正文，支持旧备份之外的新表", async () => {
    expect((await call("GET", "/shadow")).status).toBe(401);
    expect((await call("POST", "/shadow", book)).status).toBe(401);
    for (const lines of [[], ["啊", " "], ["，，"], ["一\n二"], [42], Array(301).fill("好"), ["好".repeat(12001)]]) {
      expect((await call("POST", "/shadow", { ...book, lines }, learner)).status).toBe(400);
    }
    const added = await call("POST", "/shadow", book, learner);
    expect(added.status).toBe(201);
    const { id } = await added.json<{ id: string }>();
    const link = "/shadow/" + id;
    expect((await call("GET", link)).status).toBe(401);
    expect(await (await call("GET", "/shadow", undefined, coach)).json()).toMatchObject([{ id, owner: "learner", count: 2 }]);
    const read = await call("GET", link, undefined, coach);
    expect(read.headers.get("Cache-Control")).toContain("no-store");
    expect(await read.json()).toEqual({ ...book, owner: "learner", id, count: 2, recordings: [] });
    expect(JSON.stringify(await state(coach))).not.toContain(book.title);
    expect(await (await call("GET", "/export", undefined, coach)).text()).toContain(book.title);
    expect((await call("DELETE", link, undefined, coach)).status).toBe(409);
    expect((await call("DELETE", link, undefined, learner)).status).toBe(200);
    expect((await call("GET", link, undefined, learner)).status).toBe(404);
  });

  it("两端都可配音，只能替换和删除自己的原声，课文和别人的录音不能一起删除", async () => {
    const { id } = await (await call("POST", "/shadow", book, learner)).json<{ id: string }>();
    const slot = textSlot(id, 0);
    const read = async () => (await call("GET", "/shadow/" + id, undefined, learner)).json<PrivateText>();
    expect((await sendVoice(slot, coach, "", silence(), "")).status).toBe(403);
    expect((await sendVoice(textSlot(id, 2), coach)).status).toBe(409);
    expect((await sendVoice(textSlot(id, -1), coach)).status).toBe(400);
    expect((await sendVoice(slot, coach)).status).toBe(201);
    const first = (await read()).recordings[0]!;
    expect(first).toMatchObject({ owner: "coach", slot });
    expect((await state(learner)).recordings).toEqual([]);
    expect((await sendVoice(slot, learner, first.id)).status).toBe(409);
    expect((await sendVoice(slot, coach, first.id)).status).toBe(201);
    expect((await sendVoice(slot, coach, first.id)).status).toBe(409);
    expect((await sendVoice(textSlot(id, 1), learner)).status).toBe(201);
    expect((await call("DELETE", "/shadow/" + id, undefined, learner)).status).toBe(409);
    expect((await read()).recordings).toHaveLength(2);
    for (const r of (await read()).recordings) {
      const audio = "/recordings/" + r.id;
      expect((await call("GET", audio)).status).toBe(401);
      expect((await call("GET", audio, undefined, learner)).status).toBe(200);
      expect((await call("DELETE", audio, undefined, r.owner === "learner" ? coach : learner)).status).toBe(403);
      expect((await call("DELETE", audio, undefined, r.owner === "learner" ? learner : coach)).status).toBe(200);
    }
    expect((await call("DELETE", "/shadow/" + id, undefined, learner)).status).toBe(200);
    expect((await sendVoice(slot, coach)).status).toBe(409);
  });

  it("开场问句只接受对应教练示范，不与同课目标句串音", async () => {
    const q = questionSlot(topic.id, topic.openers[0]!.zh);
    expect((await sendVoice(q, learner)).status).toBe(403);
    expect((await sendVoice(questionSlot(topic.id, "课外的一句话"), coach)).status).toBe(400);
    expect((await sendVoice(q, coach)).status).toBe(201);
    expect((await state(learner)).recordings).toMatchObject([{ owner: "coach", slot: q }]);
  });
});
