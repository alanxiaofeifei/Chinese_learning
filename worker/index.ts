import { readStatus, WEEKLY_STATUS } from "../shared/weekly.ts";
import { reviewTips } from "./reviewTips.ts";
import { shadow } from "./shadow.ts";
import { recordings } from "./recordings.ts";
import { homeworkSlot, mistakeSlot } from "../shared/voice.ts";
import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { lineParts, PRIVATE_NOTE, sourceLine } from "../shared/proofread.ts";
import { menuLine } from "../content/cuisines.ts";
import { expressionLine } from "../content/expressions.ts";
import { topicById } from "../content/index.ts";
import { BACKUP_TABLES, createBackup } from "../shared/backup.ts";
import { undoReview } from "./reviews.ts";
import { isGuess } from "../shared/observations.ts";
import { localDate } from "../shared/date.ts";
import { DAILY_LIMIT, firstReview, isDue, MAX_TAKEAWAYS, nextReview } from "../shared/review.ts";
import { BOARD_LIMIT, type Board, MISTAKE_KINDS, type MistakeKind, type Rating, type Snapshot } from "../shared/types.ts";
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
    await c.env.DB.prepare("SELECT sessions.id, sessions.board_text, sessions.board_revision, mistakes.id, reviews.id, recordings.id, shadow_texts.lines FROM sessions, mistakes, reviews, recordings, shadow_texts LIMIT 0").all();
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
app.route("/recordings", recordings);
app.route("/shadow", shadow);
app.route("/review-tip", reviewTips);
app.get("/me", (c) => c.json({ role: c.get("role") }));

app.get("/backup-status", requireCoach, async (c) => {
  const marker = await c.env.VOICES.get(WEEKLY_STATUS);
  if (!marker || marker.size > 256) return c.json(null);
  const saved = await marker.json().catch(() => null);
  return c.json(readStatus(saved, localDate(new Date(), c.env.APP_TIMEZONE)));
});

app.get("/export", requireCoach, async (c) => {
  const day = localDate(new Date(), c.env.APP_TIMEZONE);
  const groups = await c.env.DB.batch(BACKUP_TABLES.map((t) => c.env.DB.prepare(`SELECT * FROM ${t} ORDER BY id`)));
  c.header("Content-Disposition", `attachment; filename="chinese-learning-${day}.json"`);
  return c.json(createBackup(groups.map((g) => g.results)));
});

app.post("/reviews/:id/undo", async (c) => {
  const now = new Date();
  const ok = await undoReview(c.env.DB, c.get("role"), localDate(now, c.env.APP_TIMEZONE), now.toISOString(), c.req.param("id"));
  return ok ? c.json({ ok }) : c.json({ error: "这次评分不能再撤销了，请刷新查看" }, 409);
});

app.post("/mistakes/:id/issues", async (c) => {
  const { part } = await readBody(c.req);
  if (part !== "zh" && part !== "pinyin") bad("请标记中文或拼音");
  const id = c.req.param("id");
  const found = await findMistake(c.env.DB, id);
  if (!found || found.targetTopicId) return c.json({ error: "找不到这个错句" }, 404);
  await c.env.DB.prepare(`INSERT INTO content_issues (id, topic_id, line_key, part, marked_by, marked_at)
    SELECT ?, ?, id, ?, ?, ? FROM mistakes WHERE id = ? AND deleted_at IS NULL AND target_topic_id IS NULL
    ON CONFLICT DO NOTHING`)
    .bind(crypto.randomUUID(), PRIVATE_NOTE, part, c.get("role"), new Date().toISOString(), id).run();
  return c.json({ ok: true });
});

app.post("/topics/:id/issues", async (c) => {
  const topic = topicById.get(c.req.param("id"));
  if (!topic) bad("没有这个话题");
  const body = await readBody(c.req);
  const key = text(body, "lineKey", "句子位置", 30);
  const part = text(body, "part", "需要校对的部分", 10);
  const line = sourceLine(topic, key) ?? expressionLine(topic.id, key) ?? menuLine(topic.id, key);
  if (!line || !lineParts(line).some((choice) => choice === part) ||
      (key.startsWith("follow-") && c.get("role") !== "coach")) bad("没有这一项");
  const at = new Date().toISOString();
  // 两端可以同时标记，清单上同一部分只出现一次。新问题重开已校对的话题。
  await c.env.DB.batch([
    c.env.DB.prepare(`INSERT INTO content_issues (id, topic_id, line_key, part, marked_by, marked_at)
      VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`)
      .bind(crypto.randomUUID(), topic.id, key, part, c.get("role"), at),
    c.env.DB.prepare("UPDATE topic_checks SET reopened_at = ? WHERE id = ? AND reopened_at IS NULL")
      .bind(at, topic.id),
  ]);
  return c.json({ ok: true });
});

app.post("/issues/:id/resolve", requireCoach, async (c) => {
  const { meta } = await c.env.DB.prepare("UPDATE content_issues SET resolved_at = ? WHERE id = ? AND resolved_at IS NULL")
    .bind(new Date().toISOString(), c.req.param("id")).run();
  return meta.changes ? c.json({ ok: true }) : c.json({ error: "这条已处理，请刷新" }, 409);
});

app.post("/topics/:id/proofread", requireCoach, async (c) => {
  const topic = topicById.get(c.req.param("id"));
  if (!topic) bad("没有这个话题");
  // 把检查和确认放进同一条语句。刚被另一端标记的句子不能被忽略。
  const { meta } = await c.env.DB.prepare(`INSERT INTO topic_checks (id, checked_at)
    SELECT ?1, ?2
      WHERE EXISTS (SELECT 1 FROM sessions WHERE topic_id = ?1 AND finished_at IS NOT NULL)
        AND NOT EXISTS (SELECT 1 FROM content_issues WHERE topic_id = ?1 AND resolved_at IS NULL)
    ON CONFLICT(id) DO UPDATE SET checked_at = excluded.checked_at, reopened_at = NULL`)
    .bind(topic.id, new Date().toISOString()).run();
  return meta.changes ? c.json({ ok: true }) : c.json({ error: "请先聊完这个话题，并处理全部待改项" }, 409);
});

app.get("/state", async (c) => {
  const today = localDate(new Date(), c.env.APP_TIMEZONE);
  const snapshot: Snapshot = {
    role: c.get("role"),
    timeZone: c.env.APP_TIMEZONE,
    today,
    ...(await loadAll(c.env.DB, c.get("role"), today)),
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

// 课堂轻量同步。未登录不能看，结束后客户端重新拉取完整回顾。
app.get("/sessions/:id/live", async (c) => {
  const row = await c.env.DB.prepare("SELECT phrases_used, board_text, board_revision FROM sessions WHERE id = ? AND finished_at IS NULL")
    .bind(c.req.param("id")).first<{ phrases_used: string; board_text: string | null; board_revision: number | null }>();
  return c.json({
    phrasesUsed: row ? JSON.parse(row.phrases_used) as string[] : null,
    ...(row?.board_revision ? { board: { text: row.board_text ?? "", revision: row.board_revision } } : {}),
  });
});

const boardColumns = "coalesce(board_text, '') AS text, coalesce(board_revision, 0) AS revision";
function readBoard(db: D1Database, id: string) {
  return db.prepare("SELECT " + boardColumns + " FROM sessions WHERE id = ?").bind(id).first<Board>();
}

app.get("/sessions/:id/board", async (c) => {
  const board = await readBoard(c.env.DB, c.req.param("id"));
  return board ? c.json(board) : c.json({ error: "找不到这场课" }, 404);
});

app.put("/sessions/:id/board", requireCoach, async (c) => {
  const { text, revision } = await readBody(c.req);
  if (typeof text !== "string" || text.length > BOARD_LIMIT || text.includes("\0")) bad("板书格式或长度不对");
  if (typeof revision !== "number" || !Number.isSafeInteger(revision) || revision < 0) bad("板书版本不对");
  const value = text.trim() ? text.replace(/\r\n?/g, "\n") : "";
  const id = c.req.param("id");
  // 只在当前版本上写。跨标签页乱序不能把新板书覆盖成旧稿。
  const saved = await c.env.DB.prepare(
    "UPDATE sessions SET board_text = ?, board_revision = coalesce(board_revision, 0) + 1 " +
    "WHERE id = ? AND finished_at IS NULL AND coalesce(board_revision, 0) = ? RETURNING " + boardColumns,
  ).bind(value || null, id, revision).first<Board>();
  if (saved) return c.json(saved);
  const latest = await readBoard(c.env.DB, id);
  if (!latest) return c.json({ error: "找不到这场课" }, 404);
  // 网络中断后重发已写入的内容，直接回执，不再增加版本。
  if (latest.text === value && latest.revision > revision) return c.json(latest);
  return c.json({ error: "板书已变更或课堂已经结束，请核对" }, 409);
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
  const body = await readBody(c.req);
  const feedback = text(body, "feedback", "反馈", 500, false);
  const guess = body.guess ?? null;
  if (guess !== null && !isGuess(guess)) bad("请选择需要猜的程度");
  const { takeaways = [] } = body;
  if (!Array.isArray(takeaways) || takeaways.length > MAX_TAKEAWAYS || new Set(takeaways).size !== takeaways.length) {
    bad("最多带走三句不同的目标句");
  }
  const id = c.req.param("id");
  const db = c.env.DB;
  const now = new Date();
  const today = localDate(now, c.env.APP_TIMEZONE);
  const commands: D1PreparedStatement[] = [];
  if (takeaways.length) {
    const row = await db.prepare("SELECT topic_id FROM sessions WHERE id = ? AND finished_at IS NULL")
      .bind(id).first<{ topic_id: string }>();
    if (!row) return c.json({ error: "这场已经收工了" }, 404);
    const topic = topicById.get(row.topic_id);
    for (const selected of takeaways) {
      const phrase = topic?.phrases.find((p) => p.zh === selected);
      if (!phrase) bad("只能带走本场的目标句");
      // 整批事务只在仍未收工时插卡。重复选择不覆盖之前的复习进度。
      commands.push(db.prepare(`INSERT INTO mistakes
        (id, session_id, said, better, kind, due_on, created_on, created_at, target_topic_id)
        SELECT ?, id, ?, ?, 'natural', ?, ?, ?, topic_id FROM sessions WHERE id = ? AND finished_at IS NULL
        ON CONFLICT(target_topic_id, better) WHERE target_topic_id IS NOT NULL DO NOTHING`)
        .bind(crypto.randomUUID(), phrase.vi, phrase.zh, firstReview(today).dueOn, today, now.toISOString(), id));
    }
  }
  commands.push(db.prepare(
    `UPDATE sessions SET finished_at = ?1, feedback = ?2, guess = ?5, takeaways = ?6,
       reviews_cleared = (SELECT count(*) FROM reviews WHERE reviewed_on = ?3 AND undone_at IS NULL) >= ?7
         OR NOT EXISTS (SELECT 1 FROM mistakes WHERE deleted_at IS NULL AND due_on <= ?3)
     WHERE id = ?4 AND finished_at IS NULL`,
  ).bind(now.toISOString(), feedback, today, id, guess, JSON.stringify(takeaways), DAILY_LIMIT));
  const { meta } = (await db.batch(commands)).at(-1)!;
  return meta.changes === 0 ? c.json({ error: "这场已经收工了" }, 404) : c.json({ ok: true });
});

app.put("/sessions/:id/recap", requireCoach, async (c) => {
  const id = c.req.param("id");
  const body = await readBody(c.req);
  const { guess, phrasesUsed } = body;
  if (guess !== null && !isGuess(guess)) bad("请选择需要猜的程度");
  if (typeof body.feedback !== "string" || !Array.isArray(phrasesUsed)) bad("请提交完整的反馈和目标句");
  const feedback = text(body, "feedback", "反馈", 500, false);
  const row = await c.env.DB.prepare("SELECT topic_id FROM sessions WHERE id = ? AND finished_at IS NOT NULL")
    .bind(id).first<{ topic_id: string }>();
  if (!row) return c.json({ error: "找不到已收工的场次" }, 404);
  const known = topicById.get(row.topic_id)?.phrases.map((p) => p.zh) ?? [];
  if (phrasesUsed.some((p) => typeof p !== "string" || !known.includes(p))) bad("这句话不在本场目标句里");
  const used = known.filter((p) => phrasesUsed.includes(p));
  const { meta } = await c.env.DB.prepare(
    "UPDATE sessions SET feedback = ?, guess = ?, phrases_used = ? WHERE id = ? AND finished_at IS NOT NULL",
  ).bind(feedback, guess, JSON.stringify(used), id).run();
  return meta.changes === 1 ? c.json({ ok: true }) : c.json({ error: "这场已经不存在了" }, 404);
});

app.delete("/sessions/:id/recap", requireCoach, async (c) => {
  const id = c.req.param("id");
  if ((await readBody(c.req)).confirm !== id) bad("请确认要删除的场次");
  const slot = homeworkSlot(id);
  const { meta } = await c.env.DB.prepare("DELETE FROM sessions WHERE id = ? AND finished_at IS NOT NULL AND NOT EXISTS (SELECT 1 FROM recordings WHERE slot = ?)")
    .bind(id, slot).run();
  if (!meta.changes && await c.env.DB.prepare("SELECT 1 FROM recordings WHERE slot = ?").bind(slot).first()) {
    return c.json({ error: "这场有录音，请先由学员删除睡前作业" }, 409);
  }
  // 外键会同时清空错句和复发记录的场次引用，变更行数可能大于一。
  return meta.changes > 0 ? c.json({ ok: true }) : c.json({ error: "找不到已收工的场次" }, 404);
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
  const slot = mistakeSlot(c.req.param("id"));
  const { meta } = await c.env.DB.prepare(
    "UPDATE mistakes SET said = ?, better = ?, kind = ?, note = ? WHERE id = ? AND deleted_at IS NULL AND target_topic_id IS NULL AND (better = ? OR NOT EXISTS (SELECT 1 FROM recordings WHERE slot = ?))",
  )
    .bind(m.said, m.better, m.kind, m.note, c.req.param("id"), m.better, slot)
    .run();
  if (!meta.changes && await c.env.DB.prepare("SELECT 1 FROM recordings WHERE slot = ?").bind(slot).first()) {
    return c.json({ error: "先删除原示范音，再改地道说法" }, 409);
  }
  return meta.changes === 0 ? c.json({ error: "找不到这个错句" }, 404) : c.json({ ok: true });
});

app.delete("/mistakes/:id", requireCoach, async (c) => {
  const slot = mistakeSlot(c.req.param("id"));
  // 留下非文字的统计信息，不触发清除复习历史的级联删除。
  const { meta } = await c.env.DB.prepare(
    "UPDATE mistakes SET said = '', better = '', note = '', due_on = NULL, deleted_at = ? WHERE id = ? AND deleted_at IS NULL AND target_topic_id IS NULL AND NOT EXISTS (SELECT 1 FROM recordings WHERE slot = ?)",
  ).bind(new Date().toISOString(), c.req.param("id"), slot).run();
  if (!meta.changes && await c.env.DB.prepare("SELECT 1 FROM recordings WHERE slot = ?").bind(slot).first()) {
    return c.json({ error: "这句有示范音，请先删除示范音" }, 409);
  }
  return meta.changes === 0 ? c.json({ error: "找不到这个错句" }, 404) : c.json({ ok: true });
});

app.post("/mistakes/:id/relapse", requireCoach, async (c) => {
  const id = c.req.param("id");
  const now = new Date();
  const today = localDate(now, c.env.APP_TIMEZONE);
  const event = crypto.randomUUID();
  const [insert] = await c.env.DB.batch([
    c.env.DB.prepare(`INSERT INTO relapses (id, mistake_id, session_id, occurred_on, occurred_at, previous_box)
      SELECT ?, id, (SELECT id FROM sessions WHERE finished_at IS NULL), ?, ?, box
      FROM mistakes WHERE id = ? AND deleted_at IS NULL AND target_topic_id IS NULL`).bind(event, today, now.toISOString(), id),
    c.env.DB.prepare(`UPDATE mistakes SET box = 0, due_on = ?
      WHERE id = ? AND EXISTS (SELECT 1 FROM relapses WHERE id = ?)`).bind(firstReview(today).dueOn, id, event),
  ]);
  return insert!.meta.changes === 1 ? c.json({ id: event }, 201) : c.json({ error: "找不到这个错句" }, 404);
});

/** 复习两个人都可以记：她自己在家复习也算。 */
app.post("/mistakes/:id/review", async (c) => {
  const { rating } = await readBody(c.req);
  if (rating !== "again" && rating !== "hint" && rating !== "good") bad("评分格式不对");
  const mistake = await findMistake(c.env.DB, c.req.param("id"));
  if (!mistake) return c.json({ error: "找不到这个错句" }, 404);
  const now = new Date();
  const today = localDate(now, c.env.APP_TIMEZONE);
  if (!isDue(mistake.dueOn, today)) return c.json({ error: "这句今天已经复习过了" }, 409);

  const next = nextReview(mistake.box, rating as Rating, today);
  const id = crypto.randomUUID();
  // 在同一批事务中重新判断是否到期，两端同时点也只写入一次。
  const [insert] = await c.env.DB.batch([
    c.env.DB.prepare(`INSERT INTO reviews
      (id, mistake_id, rating, reviewed_on, rated_by, reviewed_at, previous_box, previous_due_on)
      SELECT ?, id, ?, ?, ?, ?, box, due_on FROM mistakes
      WHERE id = ? AND deleted_at IS NULL AND due_on <= ? AND box = ?
        AND (SELECT count(*) FROM reviews WHERE reviewed_on = ? AND undone_at IS NULL) < ?`)
      .bind(id, rating, today, c.get("role"), now.toISOString(), mistake.id, today, mistake.box, today, DAILY_LIMIT),
    c.env.DB.prepare(`UPDATE mistakes SET box = ?, due_on = ?
      WHERE id = ? AND EXISTS (SELECT 1 FROM reviews WHERE id = ?)`).bind(next.box, next.dueOn, mistake.id, id),
  ]);
  return insert!.meta.changes === 1 ? c.json({ ok: true, id }) : c.json({ error: "这句已复习，或今天的份已经完成。请刷新查看。" }, 409);
});

export default app;
