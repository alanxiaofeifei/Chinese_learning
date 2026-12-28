import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { localDate } from "../shared/date.ts";
import { usernamePattern, validName, validPassword, type StudentInfo } from "../shared/students.ts";
import { requireCoach, roleForPasscode, type AppEnv } from "./auth.ts";
import { passwordHash } from "./password.ts";

export const students = new Hono<AppEnv>();
students.use(requireCoach);

// 发布时在实际运行环境检查所需字段和密码派生。不读名单，不持久化测试账号。
students.get("/ready", async (c) => {
  await c.env.DB.prepare(
    "SELECT id, name, username, password_hash, revision, login_version, enabled, ai_enabled FROM students LIMIT 0",
  ).all();
  await passwordHash(crypto.randomUUID());
  return c.json({ ready: true });
});

// 只查汇总。完整课堂在教练明确选择该学员后再加载。
students.get("/", async (c) => {
  const today = localDate(new Date(), c.env.APP_TIMEZONE);
  const { results } = await c.env.DB.prepare(`
    SELECT a.id, a.name, a.username, a.enabled, a.ai_enabled AS aiEnabled, a.revision,
      coalesce(s.completed, 0) AS completed, coalesce(s.topics, 0) AS topics,
      s.lastDate, coalesce(s.live, 0) AS live,
      coalesce(r.reviews, 0) AS reviews, coalesce(m.due, 0) AS due
    FROM students a
    LEFT JOIN (
      SELECT student_id, count(finished_at) AS completed,
        count(DISTINCT CASE WHEN finished_at IS NOT NULL THEN topic_id END) AS topics,
        max(CASE WHEN finished_at IS NOT NULL THEN held_on END) AS lastDate,
        max(finished_at IS NULL) AS live
      FROM sessions GROUP BY student_id
    ) s ON s.student_id = a.id
    LEFT JOIN (SELECT student_id, count(*) AS reviews FROM reviews
      WHERE undone_at IS NULL GROUP BY student_id) r ON r.student_id = a.id
    LEFT JOIN (SELECT student_id, count(*) AS due FROM mistakes
      WHERE deleted_at IS NULL AND due_on <= ? GROUP BY student_id) m ON m.student_id = a.id
    ORDER BY a.rowid`).bind(today).all<StudentInfo>();
  return c.json(results.map((row) => ({
    ...row, enabled: !!row.enabled, aiEnabled: !!row.aiEnabled, live: !!row.live,
  })));
});

students.use(bodyLimit({ maxSize: 4096 }));

// 编辑只改账户字段。重设密码、修改登录名、停用和恢复均使旧登录失效。
students.on(["POST", "PUT"], ["/", "/:id"], async (c) => {
  const create = c.req.method === "POST";
  const id = c.req.param("id");
  if (create === !!id) return c.json({ error: "没有这个操作" }, 404);
  if (!/^application\/json(?:;|$)/i.test(c.req.header("Content-Type") ?? "") ||
      c.req.header("Origin") !== new URL(c.req.url).origin) return c.json({ error: "请从本站操作" }, 403);
  const data = await c.req.json<Record<string, unknown>>().catch(() => null);
  const name = typeof data?.name === "string" ? data.name.trim() : "";
  const username = typeof data?.username === "string" ? data.username.trim().toLowerCase() : "";
  const password = data?.password ?? "";
  const enabled = data?.enabled;
  const ai = data?.aiEnabled;
  if (!data || !validName(name) || typeof data.username !== "string" ||
      (username && !usernamePattern.test(username)) || typeof password !== "string" ||
      typeof enabled !== "boolean" || typeof ai !== "boolean") return c.json({ error: "请核对学员资料" }, 400);
  const db = c.env.DB;
  const old = create ? null : await db.prepare(
    "SELECT username, revision, enabled FROM students WHERE id = ?",
  ).bind(id).first<{ username: string | null; revision: number; enabled: number }>();
  if (!create && (!old || old.revision !== data.revision)) return c.json({ error: "学员资料已更新，请重新打开" }, 409);
  if ((!username && (create || old?.username || password)) ||
      ((create || (!old?.username && username) || password) && !validPassword(password))) {
    return c.json({ error: "请核对账号和密码" }, 400);
  }
  if (password && await roleForPasscode(c.env, password)) return c.json({ error: "请换一个独立密码" }, 400);
  const hash = password ? await passwordHash(password) : null;
  const studentId = id ?? crypto.randomUUID();
  const saved = create
    ? await db.prepare(`INSERT INTO students (id, name, username, password_hash, enabled, ai_enabled, login_version)
        VALUES (?, ?, ?, ?, ?, ?, 1) ON CONFLICT(username) DO NOTHING`)
      .bind(studentId, name, username, hash, Number(enabled), Number(ai)).run()
    : await db.prepare(`UPDATE students SET name = ?1, username = ?2, password_hash = coalesce(?3, password_hash),
        enabled = ?4, ai_enabled = ?5, revision = revision + 1,
        login_version = login_version + CASE WHEN username IS NOT ?2 OR ?3 IS NOT NULL OR enabled != ?4 THEN 1 ELSE 0 END
        WHERE id = ?6 AND revision = ?7 AND NOT EXISTS (SELECT 1 FROM students WHERE username = ?2 AND id != ?6)`)
      .bind(name, username || null, hash, Number(enabled), Number(ai), studentId, old!.revision).run();
  if (!saved.meta.changes) return c.json({ error: "账号已使用或资料已变更，请核对" }, 409);
  return c.json({ id: studentId }, create ? 201 : 200);
});
