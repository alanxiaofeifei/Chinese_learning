import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { MAX_TITLE, textProblem, type TextInfo } from "../shared/shadow.ts";
import type { Recording } from "../shared/voice.ts";
import type { AppEnv } from "./auth.ts";

export const shadow = new Hono<AppEnv>();

const summary = "SELECT id, title, owner, json_array_length(lines) AS count";
shadow.get("/", async (c) => {
  const books = await c.env.DB.prepare(summary + " FROM shadow_texts WHERE student_id = ? ORDER BY created_at DESC, id").bind(c.get("student").id).all<TextInfo>();
  return c.json(books.results);
});

shadow.get("/:id", async (c) => {
  const id = c.req.param("id");
  if (!/^[a-f0-9-]{36}$/.test(id)) return c.json({ error: "课文不存在" }, 404);
  const [texts, audio] = await c.env.DB.batch([
    c.env.DB.prepare(summary + ", lines FROM shadow_texts WHERE id = ? AND student_id = ?").bind(id, c.get("student").id),
    c.env.DB.prepare(`SELECT id, slot, owner, duration_ms AS durationMs, recorded_on AS recordedOn
      FROM recordings WHERE status = 'ready' AND slot GLOB 'shadow/' || ? || '/*' AND student_id = ?`).bind(id, c.get("student").id),
  ]);
  const book = texts!.results[0] as (TextInfo & { lines: string }) | undefined;
  if (!book) return c.json({ error: "课文不存在" }, 404);
  return c.json({ ...book, lines: JSON.parse(book.lines) as string[], recordings: audio!.results as Recording[] });
});

shadow.post("/", bodyLimit({ maxSize: 80_000 }), async (c) => {
  const body = await c.req.json<{ title?: unknown; lines?: unknown }>().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (!title || title.length > MAX_TITLE || !Array.isArray(body?.lines) ||
    !body.lines.every((line) => typeof line === "string")) return c.json({ error: "请检查标题和正文" }, 400);
  const lines: string[] = body.lines.map((s: string) => s.trim());
  if (textProblem(lines)) return c.json({ error: "请检查分句和篇幅" }, 400);
  const id = crypto.randomUUID();
  await c.env.DB.prepare("INSERT INTO shadow_texts (id, owner, title, lines, created_at, student_id) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(id, c.get("role"), title, JSON.stringify(lines), new Date().toISOString(), c.get("student").id).run();
  return c.json({ id }, 201);
});

// 不级联删除声音。录音本人先删除全部示范；写入还在进行时也不能撤下对应课文。
shadow.delete("/:id", async (c) => {
  const id = c.req.param("id");
  const result = await c.env.DB.prepare(`DELETE FROM shadow_texts WHERE id = ? AND owner = ? AND student_id = ?
    AND NOT EXISTS (SELECT 1 FROM recordings WHERE student_id = shadow_texts.student_id AND slot GLOB 'shadow/' || shadow_texts.id || '/*')`)
    .bind(id, c.get("role"), c.get("student").id).run();
  return result.meta.changes ? c.json({ ok: true }) : c.json({ error: "请由导入者在所有录音移除后删除课文" }, 409);
});
