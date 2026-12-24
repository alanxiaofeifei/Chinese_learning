import { addDays, weekStart } from "./date.ts";

export const RETAIN = 12;
export const WEEKLY_STATUS = "weekly-status.json";
export interface WeeklyStatus {
  monday: string;
  retained: number;
}

export function readStatus(data: unknown, today: string): WeeklyStatus | null {
  if (!data || typeof data !== "object") return null;
  const { monday, retained } = data as Partial<WeeklyStatus>;
  if (typeof monday !== "string" || !/^\d{4}-\d\d-\d\d$/.test(monday) || monday > today ||
      typeof retained !== "number" || !Number.isInteger(retained) || retained < 1 || retained > RETAIN) return null;
  try {
    if (weekStart(monday) !== monday) return null;
  } catch { return null; }
  // 只返回日期和份数，绝不透传额外的存储信息。
  return { monday, retained };
}

// 周一凌晨排队，留足一天给任务延迟、重试。
export function overdue(last: WeeklyStatus, today: string) {
  return addDays(last.monday, 8) <= today;
}
