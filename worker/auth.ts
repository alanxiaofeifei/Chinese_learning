import type { Context, MiddlewareHandler } from "hono";
import { deleteCookie, getSignedCookie, setSignedCookie } from "hono/cookie";
import type { Role } from "../shared/types.ts";

const COOKIE = "session";
const MAX_AGE = 60 * 60 * 24 * 90;

export type AppEnv = { Bindings: Env; Variables: { role: Role } };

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

export async function logIn(c: Context<AppEnv>, role: Role): Promise<void> {
  const expires = Date.now() + MAX_AGE * 1000;
  await setSignedCookie(c, COOKIE, `${role}.${expires}`, c.env.SESSION_SECRET, {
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
  const [role, expires] = (value || "").split(".");
  if ((role !== "coach" && role !== "learner") || !(Number(expires) > Date.now())) {
    return c.json({ error: "请先登录" }, 401);
  }
  c.set("role", role);
  await next();
};

export const requireCoach: MiddlewareHandler<AppEnv> = async (c, next) => {
  if (c.get("role") !== "coach") return c.json({ error: "只有教练可以修改" }, 403);
  await next();
};
