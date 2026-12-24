import { useLayoutEffect, useRef, useState } from "react";
import { isDue } from "../../shared/review.ts";
import { MISTAKE_KINDS, type Mistake, type Rating } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { Gloss, Zh } from "./Zh.tsx";

const RATINGS: { rating: Rating; label: string; hint: string }[] = [
  { rating: "again", label: "没想起来", hint: "明天再来" },
  { rating: "hint", label: "提示后说对", hint: "过几天再来" },
  { rating: "good", label: "脱口而出", hint: "升一级" },
];

interface Outgoing {
  mistake: Mistake;
  rating: Rating;
  left: number;
}

/** 成功后才让旧卡离开，下一张卡立即可操作。 */
export function ReviewDeck() {
  const { snap, act } = useData();
  const [busy, setBusy] = useState(false);
  const [outgoing, setOutgoing] = useState<Outgoing>();
  if (!snap) return null;
  const due = snap.mistakes.filter((m) => isDue(m.dueOn, snap.today));
  const current = due[0];
  const id = snap.undoReviewId;

  async function undo() {
    setBusy(true);
    setOutgoing(undefined);
    await act(() => api("POST", `/reviews/${id}/undo`, {}));
    setBusy(false);
  }

  function leave(last: Outgoing) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setOutgoing(last);
  }

  return (
    <>
      <div className="review-stack">
        {current && <ReviewCard key={current.id} mistake={current} left={due.length} leave={leave} />}
        {outgoing && (
          <div className={"outgoing " + outgoing.rating} aria-hidden="true" inert key={outgoing.mistake.id}
            onAnimationEnd={() => setOutgoing(undefined)}>
            <p className="muted">还剩 {outgoing.left} 句 · {MISTAKE_KINDS[outgoing.mistake.kind]}</p>
            <p className="review-said">“{outgoing.mistake.said}”</p>
            <p className="outgoing-answer"><Zh>{outgoing.mistake.better}</Zh></p>
            {outgoing.mistake.note && <p className="note">{outgoing.mistake.note}</p>}
            <p className="outcome">
              {{ good: "↑", again: "↓", hint: "←" }[outgoing.rating]} {RATINGS.find((r) => r.rating === outgoing.rating)?.hint}
            </p>
          </div>
        )}
      </div>
      {!current && <p className="empty">今天没有要复习的错句，温故星到手。</p>}
      {id && (
        <div className="undo">
          <button type="button" className="link" disabled={busy} onClick={undo}>撤销刚才的评分</button>
          <Gloss line={{ en: "Undo last rating", vi: "Hoàn tác lần đánh giá vừa rồi" }} />
        </div>
      )}
    </>
  );
}

function ReviewCard({ mistake: m, left, leave }: {
  mistake: Mistake;
  left: number;
  leave: (card: Outgoing) => void;
}) {
  const { act } = useData();
  const [shown, setShown] = useState(false);
  const [saving, setSaving] = useState(false);
  const answer = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (shown) answer.current?.focus({ preventScroll: true });
  }, [shown]);

  async function rate(rating: Rating) {
    setSaving(true);
    const ok = await act(() => api("POST", `/mistakes/${m.id}/review`, { rating }));
    if (ok) leave({ mistake: m, left, rating });
    setSaving(false);
  }

  return (
    <article className={shown ? "review-card revealed" : "review-card"}>
      <p className="muted">还剩 {left} 句 · {MISTAKE_KINDS[m.kind]}</p>
      <p className="review-said">“{m.said}”</p>
      <div className="card-faces">
        <div inert={shown} aria-hidden={shown}>
          <p>换成地道的说法，大声说出来，再看答案。</p>
          <button type="button" className="primary" onClick={() => setShown(true)}>看答案</button>
        </div>
        <div inert={!shown} aria-hidden={!shown}>
          <p className="review-better" tabIndex={-1} ref={answer}><Zh>{m.better}</Zh></p>
          {m.note && <p className="note">{m.note}</p>}
          <div className="ratings">
            {RATINGS.map((r) => (
              <button key={r.rating} type="button" className={`rate ${r.rating}`} disabled={saving} onClick={() => rate(r.rating)}>
                {r.label}
                <small>{r.hint}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
