import type { Role, Snapshot } from "../shared/types.ts";
import { ORIGINAL } from "../shared/backup.ts";

// 教练选择只在当前标签页生效。每次请求带上画面对应的身份，
// 另一标签页重新登录后，旧页面不会把编辑写进另一个人的课堂。
let current: { role: Role; id: string } | undefined;
export function bindClassroom(snap: Snapshot | null) {
  current = snap?.student ? { role: snap.role, id: snap.student.id } : undefined;
  try {
    if (current?.role === "coach" && current.id !== ORIGINAL) sessionStorage.setItem("classroom", current.id);
    else sessionStorage.removeItem("classroom");
  } catch { /* 无存储权限时只保留当前页面的选择。 */ }
}

export function classroomHeaders(select?: string): Record<string, string> {
  const context = select ? { id: select, role: "coach" } : current;
  return context ? { "X-Classroom": context.id, "X-Role": context.role } : {};
}

export function classroomUrl(path: string) {
  return current?.role === "coach" && current.id !== ORIGINAL
    ? path + "?classroom=" + encodeURIComponent(current.id) : path;
}

// 原课堂沿用以前的草稿、指引和录音同意。新课堂独立记忆。
export function classroomKey(key: string) {
  return current && current.id !== ORIGINAL ? "class:" + current.id + ":" + key : key;
}
