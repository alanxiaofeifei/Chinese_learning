import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { useData } from "../data.tsx";
import { Overlay } from "./Overlay.tsx";
import type { Line } from "../../content/types.ts";
import { practicePinyin, type Readings } from "../../shared/practicePinyin.ts";
import type { Examples } from "../../shared/examples.ts";
import { Icon } from "./Icon.tsx";
import { Gloss, Zh } from "./Zh.tsx";

const TipDialog = lazy(() => import("./TipDialog.tsx")
  .then(({ TipDialog }) => ({ default: TipDialog }))
  .catch(() => ({ default: () => <p className="tip-message" role="alert">请刷新重试 · Reload to try again · Tải lại để thử lại</p> })));

const labels = {
  matched: { zh: "例句", en: "Example", vi: "Ví dụ" },
  topic: { zh: "同话题练习", en: "Same topic", vi: "Cùng chủ đề" },
  kind: { zh: "同类练习", en: "Same category", vi: "Cùng nhóm" },
};

export function PracticeSample({ examples, source, readings, expression }: {
  examples?: Examples;
  source: string;
  readings: Readings;
  expression?: { retell: Line; listener: Line };
}) {
  const { snap } = useData();
  const [open, setOpen] = useState(false);
  const [index, show] = useState(0);
  const example = examples?.lines[index % examples.lines.length];
  const retelling = expression && example === expression.retell;
  const who = retelling && expression.listener;
  const label = who ? { zh: "对" + who.zh + "说", en: "To " + who.en, vi: "Với " + who.vi }
    : expression ? { zh: "地道说法", en: "Expression", vi: "Cách nói tự nhiên" }
    : labels[examples?.basis ?? "matched"];
  const change = retelling ? { zh: "看例句", en: "See the example", vi: "Xem ví dụ" }
    : expression ? { zh: "换个听众", en: "New listener", vi: "Đổi người nghe" }
    : { zh: "换一句", en: "Another example", vi: "Ví dụ khác" };
  const actions = (
    <div className={expression ? "sample-actions change-listener" : "sample-actions"}>
      {examples && examples.lines.length > 1 && (
        <button type="button" aria-label={expression ? undefined : [change.zh, change.en, change.vi].join(" · ")}
          onClick={() => show((index + 1) % examples.lines.length)}>
          <Icon name="repeat" />{expression
            ? <span>{change.zh}<Gloss line={change} /></span>
            : change.zh}
        </button>
      )}
      {snap?.role === "learner" && (
        <button type="button" className="tip-open" aria-label="问 AI · Ask AI · Hỏi AI" aria-haspopup="dialog"
          onClick={(event) => { event.currentTarget.focus(); setOpen(true); }}>
          <Icon name="talk" />问 AI
        </button>
      )}
    </div>
  );
  return (
    <>
      <div className="sample-head">
        {example ? <strong>{label.zh}<Gloss line={label} /></strong> : (
          <span>试试另一句<Gloss line={{ en: "Pick another line", vi: "Chọn câu khác" }} /></span>
        )}
        {!expression && actions}
      </div>
      {example && (
        <div className="sample-body" aria-live="polite" aria-atomic="true">
          <p><Zh preset={practicePinyin(example.zh, readings)}>{example.zh}</Zh></p>
          <Gloss line={example} />
        </div>
      )}
      {expression && actions}
      {open && snap?.role === "learner" && createPortal(
        <Overlay className="tip-dialog" label="问 AI · Ask AI · Hỏi AI" onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="tip-message" role="status">正在打开… · Opening… · Đang mở…</p>}>
            <TipDialog source={source} example={example?.zh} close={() => setOpen(false)} />
          </Suspense>
        </Overlay>, document.body,
      )}
    </>
  );
}
