import { createContext, type ReactNode, use, useLayoutEffect, useMemo, useState } from "react";
import { useLocation } from "react-router";
import { useData } from "./data.tsx";

export const languages = { zh: "中文", en: "English", vi: "Tiếng Việt" };
export type Language = keyof typeof languages;
export const siteNames = { zh: "六点半开聊", en: "Chat at 6:30", vi: "Hẹn lúc 6 rưỡi" };

const LANGUAGE = "welcome-language";
function readLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE);
    if (stored === "zh" || stored === "vi" || stored === "en") return stored;
  } catch { /* 隐私模式仍能临时切换。 */ }
  return "zh";
}

/** 辅助显示开关：拼音、英文、越南语。各自记在自己的浏览器里。 */
interface Display {
  pinyin: boolean;
  en: boolean;
  vi: boolean;
}

const KEY = "display";
const DEFAULT: Display = { pinyin: true, en: true, vi: true };

function load(): Display {
  try {
    return { ...DEFAULT, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Display>) };
  } catch {
    return DEFAULT;
  }
}

const DisplayContext = createContext<{
  display: Display;
  toggle: (key: keyof Display) => void;
  /** 登录页只选择一种界面语言。学习时仍可独立显示拼音和译文。 */
  locale: Language | null;
  choose: (language: Language) => void;
}>({
  locale: null,
  choose: () => {},
  display: DEFAULT,
  toggle: () => {},
});

export function DisplayProvider({ children }: { children: ReactNode }) {
  const { snap } = useData();
  const { pathname } = useLocation();
  const [display, setDisplay] = useState(load);
  const [language, setLanguage] = useState(readLanguage);
  const locale = snap === null && !/^\/(?:topics|listening|shadow)(?:\/[^/]+)?\/*$/i.test(pathname) ? language : null;
  useLayoutEffect(() => {
    document.documentElement.lang = !locale || locale === "zh" ? "zh-CN" : locale;
    document.title = siteNames[locale ?? "zh"];
  }, [locale]);
  const value = useMemo(
    () => ({
      display, locale,
      choose: (next: Language) => {
        setLanguage(next);
        try { localStorage.setItem(LANGUAGE, next); } catch { /* 保留本页的选择。 */ }
      },
      toggle: (key: keyof Display) => {
        const next = { ...display, [key]: !display[key] };
        setDisplay(next);
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          // 隐私模式下存不了，不影响使用。
        }
      },
    }),
    [display, locale],
  );
  return <DisplayContext value={value}>{children}</DisplayContext>;
}

export const useDisplay = () => use(DisplayContext);

const TOGGLES: { key: keyof Display; label: string; name: string }[] = [
  { key: "pinyin", label: "拼音", name: "显示拼音 · Pinyin · Phiên âm" },
  { key: "en", label: "EN", name: "显示英文 EN · English" },
  { key: "vi", label: "VI", name: "显示越南语 VI · Tiếng Việt" },
];

// 切换拼音或译文时只更新开关和对应文字，不重新计算备课、复习队列和图表。
export function LanguageToggles() {
  const { display, toggle, locale, choose } = useDisplay();
  if (locale) return (
    <div className="toggles welcome-languages" role="group" aria-label={{ zh: "首页语言", en: "Language", vi: "Ngôn ngữ" }[locale]}>
      {(Object.keys(languages) as Language[]).map((key) => (
        <button key={key} lang={key === "zh" ? "zh-CN" : key} aria-pressed={key === locale}
          type="button" onClick={() => choose(key)}>{languages[key]}</button>
      ))}
    </div>
  );
  return (
    <div className="toggles">
      {TOGGLES.map((t) => (
        <button key={t.key} type="button" aria-pressed={display[t.key]} aria-label={t.name} title={t.name} onClick={() => toggle(t.key)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
