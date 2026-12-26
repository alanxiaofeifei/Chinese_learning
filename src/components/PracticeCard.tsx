import { useState } from "react";
import type { Topic } from "../../content/types.ts";
import { practicePinyin, type Readings } from "../../shared/practicePinyin.ts";
import { practiceFor, sourcesFor, type Practice, type Examples } from "../../shared/examples.ts";
import { Icon } from "./Icon.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../examples.css";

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
  if (!examples && !props.board) return null;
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
      {examples ? <Sample key={examples.source.text} examples={examples} /> : (
        <p>试试另一句 · Pick another line · Chọn câu khác</p>
      )}
    </div>
  );
}

function Sample({ examples }: { examples: Examples }) {
  const [index, show] = useState(0);
  const label = labels[examples.basis];
  const example = examples.lines[index % examples.lines.length]!;
  return (
    <>
      <div className="sample-head">
        <strong>{label.zh}<Gloss line={label} /></strong>
        {examples.lines.length > 1 && (
          <button type="button" aria-label="换一句 · Another example · Ví dụ khác"
            onClick={() => show((index + 1) % examples.lines.length)}>
            <Icon name="repeat" />换一句
          </button>
        )}
      </div>
      <div className="sample-body" aria-live="polite" aria-atomic="true">
        <p><Zh preset={practicePinyin(example.zh, readings)}>{example.zh}</Zh></p>
        <Gloss line={example} />
      </div>
    </>
  );
}
