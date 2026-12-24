import { createContext, type ReactNode, use, useMemo, useState } from "react";

/** 辅助显示开关：拼音、英文、越南语。各自记在自己的浏览器里。 */
export interface Display {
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
