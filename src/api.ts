import { classroomHeaders } from "./classroom.ts";
import type { Snapshot } from "../shared/types.ts";

declare global {
  interface Window {
    firstStateRequest?: { pending: Promise<Response | null>; snap?: Snapshot | null };
  }
}

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(method: string, path: string, body?: unknown, options?: Pick<RequestInit, "keepalive" | "signal">, select?: string): Promise<T> {
  const first = method === "GET" && path === "/state" ? window.firstStateRequest : undefined;
  if (first) delete window.firstStateRequest;
  const res = await (first?.pending ?? fetch(`/api${path}`, {
    method, ...options,
    headers: { "Content-Type": "application/json", ...classroomHeaders(select) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })).catch(() => null);
  if (!res) throw new ApiError(0, "网络断了，检查一下再试");
  const data = (first?.snap ?? await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new ApiError(res.status, data.error ?? "出错了，请重试");
  return data;
}
