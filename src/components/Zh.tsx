import { useEffect, useState } from "react";
import type { Line, Syllable } from "../../content/types.ts";
import { useDisplay } from "../display.tsx";

/** 注音词典比较大，等第一次真的要显示拼音时才下载。 */
let annotator: ((text: string) => Syllable[]) | null = null;
const loading = () => import("../pinyin.ts").then((m) => (annotator = m.annotate));

function useAnnotator(enabled: boolean) {
  const [ready, setReady] = useState(annotator !== null);
  useEffect(() => {
    if (!enabled || ready) return;
    let live = true;
    // 下载失败就只显示汉字。
    loading().then(
      () => live && setReady(true),
      () => {},
    );
    return () => {
      live = false;
    };
  }, [enabled, ready]);
  return enabled && ready ? annotator : null;
}

/** 中文句子，按开关在字上方标拼音。 */
export function Zh({ children, preset }: { children: string; preset?: Syllable[] }) {
  const { display } = useDisplay();
  const annotate = useAnnotator(display.pinyin && !preset);
  const syllables = preset ?? annotate?.(children);
  if (!display.pinyin || !syllables) return <span lang="zh-CN" className={display.pinyin ? "zh-pending" : undefined}>{children}</span>;
  return (
    <span lang="zh-CN" className="zh-ruby">
      {syllables.map((s, i) =>
        s.reading ? (
          <ruby key={i}>
            {s.char}
            <rt>{s.reading}</rt>
          </ruby>
        ) : (
          s.char
        ),
      )}
    </span>
  );
}

/** 英文、越南语翻译，按开关显示。 */
export function Gloss({ line }: { line: Omit<Line, "zh"> }) {
  const { display } = useDisplay();
  if (!display.en && !display.vi) return null;
  return (
    <span className="gloss">
      {display.en && <span lang="en">{line.en}</span>}
      {display.vi && <span lang="vi">{line.vi}</span>}
    </span>
  );
}
