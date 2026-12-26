import { Ui } from "./Ui.tsx";
import { lazy, Suspense, useState, type ReactNode } from "react";
import type { Topic } from "../../content/types.ts";
import type { Readings } from "../../shared/practicePinyin.ts";
import { practiceFor, sourcesFor, type Practice } from "../../shared/examples.ts";
import { requestedExpression } from "../../shared/expressionReview.ts";
import { PracticeSample } from "./PracticeSample.tsx";
import "../examples.css";

const ExpressionReview = lazy(() => import("./ExpressionReview.tsx")
  .catch(() => ({ default: ({ children }: { children: ReactNode }) => <>{children}</> })));
const terms = new Map<string, string>(import.meta.env.EXPRESSION_TERMS);
const readings: Readings = import.meta.env.PRACTICE_READINGS;
const topics: Record<string, Pick<Topic, "phrases">> = import.meta.env.PRACTICE_TOPICS;

export function PracticeCard(props: Practice) {
  const [selected, select] = useState(0);
  const sources = sourcesFor(props);
  const choice = sources[selected] ?? sources[0];
  if (!choice) return null;
  const candidates = props.board ? [choice] : sources;
  const examples = practiceFor(candidates, topics[props.topicId ?? ""]);
  const source = examples?.source.text ?? choice.text;
  const fallback = <PracticeSample key={source} examples={examples} source={source} readings={readings} />;
  // 保留原有练习优先级。不要让后面的带走句挤掉教练已经点出的改法。
  const until = examples?.basis === "matched" ? candidates.indexOf(examples.source) + 1 : candidates.length;
  const request = requestedExpression(candidates.slice(0, until), terms);
  return (
    <div className="practice-card">
      {props.board && sources.length > 1 && (
        <label className="practice-pick">
          <span><Ui inline zh="选一句板书" en="Pick a line" vi="Chọn một câu" /></span>
          <select value={selected} onChange={(e) => select(Number(e.target.value))}>
            {sources.map(({ text }, index) => <option key={text} value={index}>{index + 1}. {text}</option>)}
          </select>
        </label>
      )}
      {request ? (
        <Suspense fallback={<p role="status"><Ui zh="正在加载例句…" en="Loading…" vi="Đang tải ví dụ…" /></p>}>
          <ExpressionReview key={request.source.text} request={request} sources={sources}>{fallback}</ExpressionReview>
        </Suspense>
      ) : fallback}
    </div>
  );
}
