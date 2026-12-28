import type { Context, MiddlewareHandler } from "hono";
import { deleteCookie, getSignedCookie, setSignedCookie } from "hono/cookie";
import { usernamePattern } from "../shared/students.ts";
import { matches } from "./password.ts";
import { ORIGINAL } from "../shared/backup.ts";
import type { Role } from "../shared/types.ts";

const COOKIE = "session";
const MAX_AGE = 60 * 60 * 24 * 90;

interface Student {
  id: string;
  name: string;
  enabled: number;
  login_version: number;
  ai_enabled: number;
}

export type AppEnv = { Bindings: Env; Variables: { role: Role; student: Student } };

/** 先哈希再比较，长度一致、耗时固定，不会从响应时间泄露口令。 */
async function sameSecret(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(x, y);
}

export async function roleForPasscode(env: Env, passcode: string): Promise<Role | null> {
  const [coach, learner] = await Promise.all([
    sameSecret(passcode, env.COACH_PASSCODE),
    sameSecret(passcode, env.LEARNER_PASSCODE),
  ]);
  return coach ? "coach" : learner ? "learner" : null;
}

// 填了账号只匹配学员，绝不回退到教练口令。原学员设定账号后旧口令失效。
export async function authenticate(env: Env, username: unknown, passcode: string) {
  if (username !== undefined && typeof username !== "string") return null;
  const login = username?.trim().toLowerCase();
  if (login && !usernamePattern.test(login)) return null;
  if (!login) {
    const role = await roleForPasscode(env, passcode.trim());
    if (role !== "learner") return role ? { role } : null;
  }
  const account = await env.DB.prepare(
    "SELECT id, enabled, login_version, password_hash FROM students WHERE " +
    (login ? "username = ?" : "id = ? AND username IS NULL"),
  ).bind(login || ORIGINAL).first<{ id: string; enabled: number; login_version: number; password_hash: string }>();
  if (login && !await matches(passcode, account?.password_hash)) return null;
  if (!account?.enabled) return null;
  return { role: "learner" as const, account };
}

export async function logIn(c: Context<AppEnv>, role: Role, account?: { id: string; login_version: number }): Promise<void> {
  const expires = Date.now() + MAX_AGE * 1000;
  const value = account ? `learner.${expires}.${account.id}.${account.login_version}` : `${role}.${expires}`;
  await setSignedCookie(c, COOKIE, value, c.env.SESSION_SECRET, {
    path: "/",
    httpOnly: true,
    secure: new URL(c.req.url).protocol === "https:",
    sameSite: "Lax",
    maxAge: MAX_AGE,
  });
}

export function logOut(c: Context<AppEnv>): void {
  deleteCookie(c, COOKIE, { path: "/" });
}

export const requireLogin: MiddlewareHandler<AppEnv> = async (c, next) => {
  const value = await getSignedCookie(c, c.env.SESSION_SECRET, COOKIE);
  const [role, expires, account, version] = (value || "").split(".");
  if ((role !== "coach" && role !== "learner") || !(Number(expires) > Date.now())) {
    return c.json({ error: "请先登录" }, 401);
  }
  // 教练可以指定当前标签页的课堂。学员一律以签名登录信息为准。
  // audio 和下载不能带自定义请求头，仅这两个 GET 接口允许用查询参数选择。
  const media = c.req.method === "GET" && (c.req.path.startsWith("/api/recordings/") || c.req.path === "/api/export");
  const selected = c.req.header("X-Classroom") ?? (media ? c.req.query("classroom") : undefined);
  const id = role === "coach" ? selected ?? ORIGINAL : account ?? ORIGINAL;
  if ((selected && selected !== id) || (c.req.header("X-Role") && c.req.header("X-Role") !== role)) {
    return c.json({ error: "登录已切换，请刷新" }, 401);
  }
  const student = await c.env.DB.prepare("SELECT id, name, enabled, login_version, ai_enabled FROM students WHERE id = ?")
    .bind(id).first<Student>();
  // 旧签名只属于原学员，重设密码或停用后不可恢复使用旧会话。
  if (!student || (role === "learner" && (!student.enabled || String(student.login_version) !== (version ?? "0")))) {
    return c.json({ error: "请重新登录" }, 401);
  }
  c.set("student", student);
  c.set("role", role);
  await next();
};

export const requireCoach: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (c.get("role") !== "coach") return c.json({ error: "只有教练可以修改" }, 403);
  await next();
};
