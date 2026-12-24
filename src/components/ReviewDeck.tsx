import { useState } from "react";
import { isDue } from "../../shared/review.ts";
import { MISTAKE_KINDS, type Mistake, type Rating } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { Zh } from "./Zh.tsx";

const RATINGS: { rating: Rating; label: string; hint: string }[] = [
  { rating: "again", label: "没想起来", hint: "明天再来" },
  { rating: "hint", label: "提示后说对", hint: "过几天再来" },
  { rating: "good", label: "脱口而出", hint: "升一级" },
];

/** 复习到期的错句：看着原话，把地道的说出来，再对答案。 */
export function ReviewDeck() {
  const { snap } = useData();
  if (!snap) return null;
  const due = snap.mistakes.filter((m) => isDue(m.dueOn, snap.today));
  const current = due[0];
  if (!current) return <p className="empty">今天没有要复习的错句，温故星到手。</p>;
  return <ReviewCard key={current.id} mistake={current} left={due.length} />;
}

function ReviewCard({ mistake: m, left }: { mistake: Mistake; left: number }) {
  const { act } = useData();
  const [shown, setShown] = useState(false);
  const [saving, setSaving] = useState(false);

  async function rate(rating: Rating) {
    setSaving(true);
    await act(() => api("POST", `/mistakes/${m.id}/review`, { rating }));
    setSaving(false);
  }

  return (
    <article className="review-card">
      <p className="muted">
        还剩 {left} 句 · {MISTAKE_KINDS[m.kind]}
      </p>
      <p className="review-said">“{m.said}”</p>
      {shown ? (
        <>
          <p className="review-better">
            <Zh>{m.better}</Zh>
          </p>
          {m.note && <p className="note">{m.note}</p>}
          <div className="ratings">
            {RATINGS.map((r) => (
              <button key={r.rating} type="button" className={`rate ${r.rating}`} disabled={saving} onClick={() => rate(r.rating)}>
                {r.label}
                <small>{r.hint}</small>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p>换成地道的说法，大声说出来，再看答案。</p>
          <button type="button" className="primary" onClick={() => setShown(true)}>
            看答案
          </button>
        </>
      )}
    </article>
  );
}
