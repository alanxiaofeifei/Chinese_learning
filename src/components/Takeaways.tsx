import { Ui } from "./Ui.tsx";
import { DAILY_LIMIT, MAX_TAKEAWAYS } from "../../shared/review.ts";
import type { Topic } from "../../content/types.ts";

export function Takeaways({ topic, selected, onChange }: {
  topic: Topic; selected: string[]; onChange: (phrases: string[]) => void;
}) {
  return (
    <fieldset className="takeaways">
      <legend><Ui zh={`带走几句，明天复习（选填，已选 ${selected.length} / ${MAX_TAKEAWAYS}）`}
        en="Optional phrases for tomorrow" vi="Chọn câu để ôn ngày mai (không bắt buộc)" /></legend>
      <p className="muted">和错句一起，每天最多 {DAILY_LIMIT} 句，多的顺延。选过的句子沿用原进度。</p>
      {topic.phrases.map(({ zh, en, vi }) => {
        const checked = selected.includes(zh);
        return (
          <label key={zh}>
            <input type="checkbox" checked={checked} disabled={!checked && selected.length >= MAX_TAKEAWAYS}
              onChange={() => onChange(checked ? selected.filter((x) => x !== zh) : [...selected, zh])} />
            <Ui zh={zh} en={en} vi={vi} />
          </label>
        );
      })}
    </fieldset>
  );
}
