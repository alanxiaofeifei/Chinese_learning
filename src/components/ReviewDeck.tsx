import { Ui } from "./Ui.tsx";
import { Examples, NoteExamples } from "./Examples.tsx";
import { useDisplay } from "../display.tsx";
import { NoteAudio } from "./ExampleAudio.tsx";
import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";
import { topicById } from "../../content/index.ts";
import { DAILY_LIMIT, reviewQueue } from "../../shared/review.ts";
import { MISTAKE_KINDS, type Mistake, type Rating } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { FlagLine, FlagMistake } from "./FlagLine.tsx";
import { Gloss, Zh } from "./Zh.tsx";

const RATINGS: { rating: Rating; label: string; hint: string; en: string; vi: string }[] = [
  { rating: "again", label: "没想起来", hint: "明天再来", en: "Forgot · Tomorrow", vi: "Quên · Ôn ngày mai" },
  { rating: "hint", label: "提示后说对", hint: "过几天再来", en: "With help · In a few days", vi: "Cần gợi ý · Ôn sau vài ngày" },
  { rating: "good", label: "脱口而出", hint: "升一级", en: "Easy · Level up", vi: "Nói ngay · Lên bậc" },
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
  const stack = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const returnFrom = useRef<string | null>(null);
  const due = snap ? reviewQueue(snap) : [];
  const current = due[0];
  const next = current?.id;
  // 只接续本机键盘评分。后台刷新、另一端的操作不能把光标从笔记框抢走。
  useLayoutEffect(() => {
    if (!returnFrom.current || returnFrom.current === next) return;
    returnFrom.current = null;
    const focused = document.activeElement;
    if (focused !== document.body && !stack.current?.contains(focused)) return;
    if (next) stack.current?.querySelector<HTMLButtonElement>(".review-start")?.focus();
    else done.current?.focus();
  }, [next]);
  if (!snap) return null;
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
      <div className="review-stack" ref={stack}>
        {current && <ReviewCard key={current.id} mistake={current} left={due.length} leave={leave}
          onKeyboard={(id) => { returnFrom.current = id; }} />}
        {outgoing && (
          <div className={"outgoing " + outgoing.rating} aria-hidden="true" inert key={outgoing.mistake.id}
            onAnimationEnd={() => setOutgoing(undefined)}>
            <p className="muted">还剩 {outgoing.left} 句 · {outgoing.mistake.targetTopicId ? "目标句" : MISTAKE_KINDS[outgoing.mistake.kind]}</p>
            <p className={outgoing.mistake.targetTopicId ? "review-said review-prompt" : "review-said"}>“{outgoing.mistake.said}”</p>
            <p className="outgoing-answer"><Zh>{outgoing.mistake.better}</Zh></p>
            {outgoing.mistake.note && <p className="note">{outgoing.mistake.note}</p>}
            <p className="outcome">
              {{ good: "↑", again: "↓", hint: "←" }[outgoing.rating]} {RATINGS.find((r) => r.rating === outgoing.rating)?.hint}
            </p>
          </div>
        )}
      </div>
      {!current && (
        <p className="empty" tabIndex={-1} ref={done}>
          {snap.reviewCount > 0 ? "今天的复习完成了，温故星到手。" : "没有到期的句子，温故星到手。"}
          <Gloss line={snap.reviewCount > 0
            ? { en: "All done for today. Review star earned!", vi: "Đã ôn xong hôm nay và nhận sao ôn tập!" }
            : { en: "No reviews due. Review star earned!", vi: "Không có câu nào đến hạn ôn. Bạn đã nhận sao ôn tập!" }} />
        </p>
      )}
      {id && (
        <div className="undo">
          <button type="button" className="link" disabled={busy} onClick={undo}><Ui inline zh="撤销刚才的评分" en="Undo last rating" vi="Hoàn tác lần đánh giá vừa rồi" /></button>
        </div>
      )}
    </>
  );
}

function ReviewCard({ mistake: m, left, leave, onKeyboard }: {
  mistake: Mistake;
  left: number;
  leave: (card: Outgoing) => void;
  onKeyboard: (id: string | null) => void;
}) {
  const { act } = useData();
  const [saving, setSaving] = useState(false);
  async function rate(rating: Rating, keyboard: boolean) {
    onKeyboard(keyboard ? m.id : null);
    setSaving(true);
    const ok = await act(() => api("POST", `/mistakes/${m.id}/review`, { rating }));
    if (ok) leave({ mistake: m, left, rating });
    else onKeyboard(null);
    setSaving(false);
  }

  return (
    <RecallCard mistake={m} header={
      <p className="muted">今天还剩 {left} 句 · {m.targetTopicId ? "目标句" : MISTAKE_KINDS[m.kind]}
        <Gloss line={{
          en: (m.targetTopicId ? "Target phrase · " : "") + left + " left today, up to " + DAILY_LIMIT + " a day",
          vi: (m.targetTopicId ? "Câu mẫu · " : "") + "Hôm nay còn " + left + " câu, tối đa " + DAILY_LIMIT + " câu mỗi ngày",
        }} />
      </p>
    }>
      <div className="ratings">
        {RATINGS.map((r) => (
          <button key={r.rating} type="button" className={`rate ${r.rating}`} disabled={saving} onClick={(event) => rate(r.rating, event.detail === 0)}>
            <Ui zh={r.label} en={r.en} vi={r.vi} />
            <small>{r.hint}</small>
          </button>
        ))}
      </div>
    </RecallCard>
  );
}

/** 今日评分和按日期加练共用题面、答案和示范音。加练时不传评分按钮。 */
export function RecallCard({ mistake: m, header, children }: {
  mistake: Mistake; header: ReactNode; children?: ReactNode;
}) {
  const { snap } = useData();
  const { display } = useDisplay();
  const topic = m.targetTopicId ? topicById.get(m.targetTopicId) : undefined;
  const phrase = topic?.phrases.find((p) => p.zh === m.better);
  const [shown, setShown] = useState(false);
  const prompt = useId();
  const answer = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (shown) answer.current?.focus({ preventScroll: true });
  }, [shown]);

  return (
    <article className={shown ? "review-card revealed" : "review-card"}>
      {header}
      {phrase ? (
        <p id={prompt} className="review-said review-prompt">
          {/* 两种译文都关闭时依然需要一条外语题面，不能提前露出中文答案。 */}
          {(display.vi || !display.en) && <span lang="vi">{phrase.vi}</span>}
          {display.en && <span lang="en">{phrase.en}</span>}
        </p>
      ) : <p id={prompt} className="review-said">“{m.said}”</p>}
      <div className="card-faces">
        <div inert={shown} aria-hidden={shown}>
          {phrase ? (
            <p>用中文怎么说？先说一遍，再看答案。
              <Gloss line={{ en: "Say it in Chinese before checking.", vi: "Hãy nói bằng tiếng Trung trước khi xem đáp án." }} />
            </p>
          ) : <p><Ui zh="换成地道的说法，大声说出来，再看答案。" en="Say it more naturally out loud. Then check your answer." vi="Hãy nói to theo cách tự nhiên hơn, rồi xem đáp án." /></p>}
          <button type="button" className="primary review-start" aria-describedby={prompt} onClick={() => setShown(true)}><Ui zh="看答案" en="Show answer" vi="Xem đáp án" /></button>
        </div>
        <div inert={!shown} aria-hidden={!shown}>
          <p className="review-better" tabIndex={-1} ref={answer}><Zh>{m.better}</Zh></p>
          {m.note && <p className="note">{m.note}</p>}
          {topic && phrase
            ? <FlagLine topic={topic} lineKey={"phrase-" + topic.phrases.indexOf(phrase)} />
            : <FlagMistake mistake={m} />}
          {shown && <NoteAudio note={m} />}
          {children}
          {shown && snap?.role === "learner" && (children
            ? <Examples corrections={[m]} topicId={m.targetTopicId ?? snap.sessions.find((s) => s.id === m.sessionId)?.topicId} />
            : <NoteExamples mistake={m} topicId={m.targetTopicId ?? snap.sessions.find((s) => s.id === m.sessionId)?.topicId} />)}
        </div>
      </div>
    </article>
  );
}
