import { classroomKey } from "../classroom.ts";
import type { Language } from "../display.tsx";
import type { Role } from "../../shared/types.ts";
import type { Line } from "../../content/types.ts";

export type Audience = Role | "guest";

export function words(zh: string, en: string, vi: string): Line {
  return { zh, en, vi };
}

export const skipKey = (role: Audience) => role === "learner" ? classroomKey("guide:skip:" + role) : "guide:skip:" + role;

export function skipped(role: Audience) {
  try { return localStorage.getItem(skipKey(role)) === "1"; }
  catch { return false; }
}

export function preferred(role: Audience, display: { en: boolean; vi: boolean }, locale: Language | null): Language {
  if (locale) return locale;
  if (display.en && !display.vi) return "en";
  if (display.vi && !display.en) return "vi";
  if (!display.en) return "zh";
  return role === "learner" ? "vi" : "zh";
}

export const labels = {
  title: words("新手指引", "Quick tour", "Hướng dẫn"),
  close: words("关闭指引", "Close tour", "Đóng hướng dẫn"),
  language: words("指引语言", "Tour language", "Ngôn ngữ hướng dẫn"),
  ignore: words("下次不再提醒", "Don’t show again", "Không nhắc lại"),
  notSaved: words("浏览器未能记住选择，下次仍会提示。", "Browser storage unavailable. We’ll ask again next time.", "Trình duyệt không lưu được. Lần sau sẽ nhắc lại."),
  hand: words("跟着点一遍", "Show me around", "Hướng dẫn từng bước"),
  list: words("查找功能", "Find a feature", "Tìm chức năng"),
  done: words("我知道了", "Got it", "Đã hiểu"),
  progress: words("步骤", "Step", "Bước"),
  back: words("上一步", "Back", "Quay lại"),
  next: words("下一步", "Next", "Tiếp theo"),
  loading: words("正在准备指引…", "Loading tour…", "Đang tải hướng dẫn…"),
  skip: words("跳过", "Skip", "Bỏ qua"),
  unavailable: words("这部分暂时没有加载好，关闭后仍可以使用网站。", "This section didn’t load. Close the tour to keep using the site.", "Chưa tải được phần này. Đóng hướng dẫn để dùng trang như bình thường."),
};
