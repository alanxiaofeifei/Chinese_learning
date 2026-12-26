import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { useData } from "../data.tsx";
import { Overlay } from "./Overlay.tsx";
import type { Topic } from "../../content/types.ts";
import { practicePinyin, type Readings } from "../../shared/practicePinyin.ts";
import { practiceFor, sourcesFor, type Practice, type Examples } from "../../shared/examples.ts";
import { Icon } from "./Icon.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../examples.css";

const TipDialog = lazy(() => import("./TipDialog.tsx")
  .then(({ TipDialog }) => ({ default: TipDialog }))
  .catch(() => ({ default: () => <p className="tip-message" role="alert">请刷新重试 · Reload to try again · Tải lại để thử lại</p> })));

const readings: Readings = import.meta.env.PRACTICE_READINGS;
const topics: Record<string, Pick<Topic, "phrases">> = import.meta.env.PRACTICE_TOPICS;

const labels = {
  matched: { zh: "例句", en: "Example", vi: "Ví dụ" },
  topic: { zh: "同话题练习", en: "Same topic", vi: "Cùng chủ đề" },
  kind: { zh: "同类练习", en: "Same category", vi: "Cùng nhóm" },
};

export function PracticeCard(props: Practice) {
  const [selected, select] = useState(0);
  const sources = sourcesFor(props);
  const choice = sources[selected] ?? sources[0];
  if (!choice) return null;
  const examples = practiceFor(props.board ? [choice] : sources, topics[props.topicId ?? ""]);
  return (
    <div className="practice-card">
      {props.board && sources.length > 1 && (
        <label className="practice-pick">
          <span>选一句板书 · Pick a line · Chọn một câu</span>
          <select value={selected} onChange={(e) => select(Number(e.target.value))}>
            {sources.map(({ text }, index) => <option key={text} value={index}>{index + 1}. {text}</option>)}
          </select>
        </label>
      )}
      <Sample key={examples?.source.text ?? choice.text} examples={examples} source={examples?.source.text ?? choice.text} />
    </div>
  );
}

function Sample({ examples, source }: { examples?: Examples; source: string }) {
  const { snap } = useData();
  const [open, setOpen] = useState(false);
  const [index, show] = useState(0);
  const label = labels[examples?.basis ?? "matched"];
  const example = examples?.lines[index % examples.lines.length];
  return (
    <>
      <div className="sample-head">
        {example ? <strong>{label.zh}<Gloss line={label} /></strong> : (
          <span>试试另一句<Gloss line={{ en: "Pick another line", vi: "Chọn câu khác" }} /></span>
        )}
        <div className="sample-actions">
          {examples && examples.lines.length > 1 && (
            <button type="button" aria-label="换一句 · Another example · Ví dụ khác"
              onClick={() => show((index + 1) % examples.lines.length)}>
              <Icon name="repeat" />换一句
            </button>
          )}
          {snap?.role === "learner" && (
            <button type="button" className="tip-open" aria-label="问 AI · Ask AI · Hỏi AI" aria-haspopup="dialog"
              onClick={(event) => { event.currentTarget.focus(); setOpen(true); }}>
              <Icon name="talk" />问 AI
            </button>
          )}
        </div>
      </div>
      {example && (
        <div className="sample-body" aria-live="polite" aria-atomic="true">
          <p><Zh preset={practicePinyin(example.zh, readings)}>{example.zh}</Zh></p>
          <Gloss line={example} />
        </div>
      )}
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
