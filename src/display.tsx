import { createContext, type ReactNode, use, useMemo, useState } from "react";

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

const DisplayContext = createContext<{ display: Display; toggle: (key: keyof Display) => void }>({
  display: DEFAULT,
  toggle: () => {},
});

export function DisplayProvider({ children }: { children: ReactNode }) {
  const [display, setDisplay] = useState(load);
  const value = useMemo(
    () => ({
      display,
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
    [display],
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
  const { display, toggle } = useDisplay();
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
