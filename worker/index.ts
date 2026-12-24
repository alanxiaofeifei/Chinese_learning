import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { topicById } from "../content/index.ts";
import { localDate } from "../shared/date.ts";
import { firstReview, isDue, nextReview } from "../shared/review.ts";
import { MISTAKE_KINDS, type MistakeKind, type Rating, type Snapshot } from "../shared/types.ts";
import { type AppEnv, logIn, logOut, requireCoach, requireLogin, roleForPasscode } from "./auth.ts";
import { findMistake, loadAll } from "./db.ts";

const app = new Hono<AppEnv>().basePath("/api");

app.use(csrf());
app.use(async (c, next) => {
  c.header("Cache-Control", "private, no-store");
  await next();
});

app.get("/health", async (c) => {
  const version = c.env.APP_VERSION;
  try {
    // 同时检查绑定和核心表，绝不取回学习内容。
    await c.env.DB.prepare("SELECT sessions.id, mistakes.id, reviews.id FROM sessions, mistakes, reviews LIMIT 0").all();
    return c.json({ version, database: true });
  } catch {
    return c.json({ version, database: false }, 503);
  }
});

app.onError((err, c) => {
  if (err instanceof HTTPException) return c.json({ error: err.message }, err.status);
  console.error(JSON.stringify({ message: "unhandled error", path: c.req.path, error: String(err) }));
  return c.json({ error: "服务器出错了，请重试" }, 500);
});
app.notFound((c) => c.json({ error: "没有这个接口" }, 404));

type Body = Record<string, unknown>;

function bad(message: string): never {
  throw new HTTPException(400, { message });
}

async function readBody(req: { json: () => Promise<unknown> }): Promise<Body> {
  const body = await req.json().catch(() => null);
  return body !== null && typeof body === "object" ? (body as Body) : bad("请求格式不对");
}

function text(body: Body, key: string, label: string, max: number, required = true): string {
  const raw = body[key] ?? "";
  if (typeof raw !== "string") bad(`${label}格式不对`);
  const value = (raw as string).trim();
  if (required && !value) bad(`${label}不能为空`);
  if (value.length > max) bad(`${label}最多 ${max} 个字`);
  return value;
}

function mistakeFields(body: Body) {
  const kind = body.kind;
  if (typeof kind !== "string" || !Object.hasOwn(MISTAKE_KINDS, kind)) bad("请选择错误类型");
  return {
    said: text(body, "said", "原话", 200),
    better: text(body, "better", "地道说法", 200),
    note: text(body, "note", "说明", 500, false),
    kind: kind as MistakeKind,
  };
}

app.post("/login", async (c) => {
  const { success } = await c.env.LOGIN_LIMIT.limit({ key: c.req.header("CF-Connecting-IP") ?? "local" });
  if (!success) return c.json({ error: "试太多次了，一分钟后再试" }, 429);
  const passcode = text(await readBody(c.req), "passcode", "口令", 200);
  const role = await roleForPasscode(c.env, passcode);
  if (!role) return c.json({ error: "口令不对" }, 401);
  await logIn(c, role);
  return c.json({ role });
});

app.post("/logout", (c) => {
  logOut(c);
  return c.json({ ok: true });
});

app.use(requireLogin);
app.get("/me", (c) => c.json({ role: c.get("role") }));

app.get("/state", async (c) => {
  const snapshot: Snapshot = {
    role: c.get("role"),
    today: localDate(new Date(), c.env.APP_TIMEZONE),
    ...(await loadAll(c.env.DB)),
  };
  return c.json(snapshot);
});

app.post("/sessions", requireCoach, async (c) => {
  const topicId = text(await readBody(c.req), "topicId", "话题", 100);
  if (!topicById.has(topicId)) bad("没有这个话题");
  const now = new Date();
  const id = crypto.randomUUID();
  // sessions_one_active 唯一索引保证同一时间只有一场。
  const { meta } = await c.env.DB.prepare(
    "INSERT INTO sessions (id, topic_id, held_on, started_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING",
  )
    .bind(id, topicId, localDate(now, c.env.APP_TIMEZONE), now.toISOString())
    .run();
  if (meta.changes === 0) return c.json({ error: "还有一场没收工，先把它结束" }, 409);
  return c.json({ id }, 201);
});

app.patch("/sessions/:id", requireCoach, async (c) => {
  const { phrasesUsed } = await readBody(c.req);
  if (!Array.isArray(phrasesUsed) || phrasesUsed.some((p) => typeof p !== "string")) bad("目标句格式不对");
  const session = await c.env.DB.prepare("SELECT topic_id FROM sessions WHERE id = ? AND finished_at IS NULL")
    .bind(c.req.param("id"))
    .first<{ topic_id: string }>();
  if (!session) return c.json({ error: "这场已经收工了" }, 404);
  // 只认这个话题里真有的句子，顺便去重。
  const known = topicById.get(session.topic_id)?.phrases.map((p) => p.zh) ?? [];
  const used = known.filter((zh) => (phrasesUsed as string[]).includes(zh));
  await c.env.DB.prepare("UPDATE sessions SET phrases_used = ? WHERE id = ?")
    .bind(JSON.stringify(used), c.req.param("id"))
    .run();
  return c.json({ ok: true });
});

app.post("/sessions/:id/finish", requireCoach, async (c) => {
  const feedback = text(await readBody(c.req), "feedback", "反馈", 500, false);
  const now = new Date();
  const { meta } = await c.env.DB.prepare(
    `UPDATE sessions SET finished_at = ?1, feedback = ?2,
       reviews_cleared = NOT EXISTS (SELECT 1 FROM mistakes WHERE due_on <= ?3)
     WHERE id = ?4 AND finished_at IS NULL`,
  )
    .bind(now.toISOString(), feedback, localDate(now, c.env.APP_TIMEZONE), c.req.param("id"))
    .run();
  return meta.changes === 0 ? c.json({ error: "这场已经收工了" }, 404) : c.json({ ok: true });
});

/** 放弃没收工的一场。已经记下的错句保留。 */
app.delete("/sessions/:id", requireCoach, async (c) => {
  const { meta } = await c.env.DB.prepare("DELETE FROM sessions WHERE id = ? AND finished_at IS NULL")
    .bind(c.req.param("id"))
    .run();
  return meta.changes === 0 ? c.json({ error: "这场已经收工了" }, 404) : c.json({ ok: true });
});

app.post("/mistakes", requireCoach, async (c) => {
  const m = mistakeFields(await readBody(c.req));
  const now = new Date();
  const today = localDate(now, c.env.APP_TIMEZONE);
  const { box, dueOn } = firstReview(today);
  const id = crypto.randomUUID();
  // 有进行中的聊天就自动归到那一场，没有就算工作中随手记的。
  await c.env.DB.prepare(
    `INSERT INTO mistakes (id, session_id, said, better, kind, note, box, due_on, created_on, created_at)
     VALUES (?, (SELECT id FROM sessions WHERE finished_at IS NULL), ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(id, m.said, m.better, m.kind, m.note, box, dueOn, today, now.toISOString())
    .run();
  return c.json({ id }, 201);
});

app.put("/mistakes/:id", requireCoach, async (c) => {
  const m = mistakeFields(await readBody(c.req));
  const { meta } = await c.env.DB.prepare(
    "UPDATE mistakes SET said = ?, better = ?, kind = ?, note = ? WHERE id = ?",
  )
    .bind(m.said, m.better, m.kind, m.note, c.req.param("id"))
    .run();
  return meta.changes === 0 ? c.json({ error: "找不到这个错句" }, 404) : c.json({ ok: true });
});

app.delete("/mistakes/:id", requireCoach, async (c) => {
  const { meta } = await c.env.DB.prepare("DELETE FROM mistakes WHERE id = ?").bind(c.req.param("id")).run();
  return meta.changes === 0 ? c.json({ error: "找不到这个错句" }, 404) : c.json({ ok: true });
});

/** 复习两个人都可以记：她自己在家复习也算。 */
app.post("/mistakes/:id/review", async (c) => {
  const { rating } = await readBody(c.req);
  if (rating !== "again" && rating !== "hint" && rating !== "good") bad("评分格式不对");
  const mistake = await findMistake(c.env.DB, c.req.param("id"));
  if (!mistake) return c.json({ error: "找不到这个错句" }, 404);
  const today = localDate(new Date(), c.env.APP_TIMEZONE);
  if (!isDue(mistake.dueOn, today)) return c.json({ error: "这句今天已经复习过了" }, 409);

  const next = nextReview(mistake.box, rating as Rating, today);
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE mistakes SET box = ?, due_on = ? WHERE id = ?").bind(next.box, next.dueOn, mistake.id),
    c.env.DB.prepare("INSERT INTO reviews (id, mistake_id, rating, reviewed_on) VALUES (?, ?, ?, ?)").bind(
      crypto.randomUUID(),
      mistake.id,
      rating as Rating,
      today,
    ),
  ]);
  return c.json({ ok: true });
});

export default app;
