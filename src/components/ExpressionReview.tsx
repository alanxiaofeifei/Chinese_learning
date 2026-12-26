import type { ReactNode } from "react";
import { EXPRESSIONS, listeners } from "../../content/expressions.ts";
import type { Source } from "../../shared/examples.ts";
import { newExamples, type RequestedExpression } from "../../shared/expressionReview.ts";
import type { Readings } from "../../shared/practicePinyin.ts";
import { PracticeSample } from "./PracticeSample.tsx";

const cards = new Map(Object.values(EXPRESSIONS).flat().map((card) => [card.term, card]));
const readings: Readings = import.meta.env.EXPRESSION_READINGS;

/** 只显示一条。换听众沿用本课口语卡，不把板书或反馈交给外部服务。 */
export default function ExpressionReview({ request, sources, children }: {
  request: RequestedExpression; sources: Source[]; children: ReactNode;
}) {
  const card = cards.get(request.term);
  if (!card) return children;
  const lines = newExamples(card, sources);
  if (!lines.length) return children;
  return <PracticeSample examples={{ source: request.source, basis: "matched", lines }}
    source={request.source.text} readings={readings} expression={{ retell: card.retell, listener: listeners[card.listener] }} />;
}
