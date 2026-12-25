import { useState } from "react";
import type { Mistake } from "../../shared/types.ts";
import { MistakeForm } from "./MistakeForm.tsx";

/** 回执只保存编号。错句被删除时，文字会随快照一起消失。 */
export function LessonNotes({ mistakes }: { mistakes: Mistake[] }) {
  const [receipt, setReceipt] = useState({ id: "", sequence: 0 });
  const saved = mistakes.find((m) => m.id === receipt.id);

  return (
    <aside className="notes" id="notes" tabIndex={-1}>
      <h2>记错句 · 今晚 {mistakes.length} 句</h2>
      <div className="note-slot" role="status" aria-atomic="true">
        {saved ? (
          <p key={receipt.sequence} className="note-receipt" title={saved.said + " → " + saved.better}>
            <strong>已记下</strong> {saved.said} → {saved.better}
          </p>
        ) : <p className="muted">先记下来，聊完一起看。</p>}
      </div>
      <MistakeForm onRecord={(id) => setReceipt((last) => ({ id, sequence: last.sequence + 1 }))} />
      <a href="#lesson">回到上课步骤</a>
    </aside>
  );
}
