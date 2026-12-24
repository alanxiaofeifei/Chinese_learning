import { Voice } from "../components/Voice.tsx";
import { ExampleAudio } from "../components/ExampleAudio.tsx";
import { homeworkSlot, phraseSlot } from "../../shared/voice.ts";
import { LearnerProgress } from "../components/LearnerProgress.tsx";
import { FlagLine } from "../components/FlagLine.tsx";
import { LessonTitle } from "../components/LessonTitle.tsx";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { topicById } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { PHRASES_FOR_STAR } from "../../shared/rewards.ts";
import type { Session, Snapshot } from "../../shared/types.ts";
import { api } from "../api.ts";
import { Celebration } from "../components/Celebration.tsx";
import { Retell } from "../components/Retell.tsx";
import { Takeaways } from "../components/Takeaways.tsx";
import { GuessField, GuessResult } from "../components/GuessField.tsx";
import { MistakeCard } from "../components/MistakeCard.tsx";
import { LessonNotes } from "../components/LessonNotes.tsx";
import { RecapEditor } from "../components/RecapEditor.tsx";
import { ReviewDeck } from "../components/ReviewDeck.tsx";
import { PhraseText, Upgrades } from "../components/TopicParts.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { useData } from "../data.tsx";
import { draftKey, readDraft, STEPS, writeDraft } from "../lessonDraft.ts";
import { usePhrases } from "../usePhrases.ts";

export function SessionPage({ snap }: { snap: Snapshot }) {
  const { id } = useParams();
  const session = snap.sessions.find((s) => s.id === id);
  const [autoPlay] = useState(() => session?.finishedAt === null);
  const topic = session && topicById.get(session.topicId);
  if (!session || !topic) {
    return (
      <p className="empty">
        找不到这一场。<Link to="/">回到今晚</Link>
      </p>
    );
  }
  return session.finishedAt ? (
    <Recap autoPlay={autoPlay} snap={snap} session={session} topic={topic} />
  ) : (
    <Live key={session.id} snap={snap} session={session} topic={topic} />
  );
}

function lessonMistakes(snap: Snapshot, id: string) {
  const repeated = new Set(snap.relapses.filter((r) => r.sessionId === id).map((r) => r.mistakeId));
  return snap.mistakes.filter((m) => m.sessionId === id || repeated.has(m.id));
}

function Live({ snap, session, topic }: { snap: Snapshot; session: Session; topic: Topic }) {
  const key = draftKey(session.id, snap.role);
  const [draft, setDraft] = useState(() => readDraft(key, topic.openers.length));
  const { step, index, feedback } = draft;
  const phrases = usePhrases(session, snap.role === "coach");

  function update(values: Partial<typeof draft>) {
    const next = { ...draft, ...values };
    setDraft(next);
    writeDraft(key, next);
  }
  const coach = snap.role === "coach";
  const mistakes = lessonMistakes(snap, session.id);

  return (
    <div className={`live${coach ? " with-notes" : ""}`}>
      <div className="live-main">
        <div className="live-head">
          <LessonTitle topic={topic} />
          <FlagLine topic={topic} lineKey="title" />
          <Elapsed since={session.startedAt} />
        </div>
        <nav className="steps" aria-label="今晚的步骤">
          {STEPS.map((s) => (
            <button key={s.key} type="button" aria-current={step === s.key ? "step" : undefined} onClick={() => update({ step: s.key })}>
              {s.name}
              <small>{s.minutes} 分钟</small>
            </button>
          ))}
        </nav>

        {!coach && <LearnerProgress count={phrases.used.length} />}
        {step === "review" && <ReviewDeck />}
        {/* 切到别的步骤再回来，问题停在原来那一个，所以只隐藏不卸载。 */}
        <div hidden={step !== "talk"}>
          <Talk topic={topic} coach={coach} index={index} setIndex={(index) => update({ index })} phrases={phrases} />
        </div>
        {step === "correct" && (
          <section>
            <p className="lead">一句一句念，念顺了再往下。只挑最要紧的三五句讲。</p>
            {mistakes.length > 0 ? (
              <ul className="mistakes">
                {mistakes.map((m) => (
                  <MistakeCard key={m.id} mistake={m} />
                ))}
              </ul>
            ) : (
              <p className="empty">今晚还没记下错句。</p>
            )}
            <Retell />
          </section>
        )}
        {step === "finish" && <Finish session={session} topic={topic} coach={coach} feedback={feedback}
          setFeedback={(feedback) => update({ feedback })} saving={phrases.saving}
          takeaways={draft.takeaways} setTakeaways={(takeaways) => update({ takeaways })}
          guess={draft.guess} setGuess={(guess) => update({ guess })} />}
      </div>

      {coach && <LessonNotes mistakes={mistakes} />}
    </div>
  );
}

function Elapsed({ since }: { since: string }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="muted">已聊 {Math.max(0, Math.floor((now - Date.parse(since)) / 60_000))} 分钟</span>;
}

function Talk({ topic, coach, index, setIndex, phrases }: {
  topic: Topic; coach: boolean; index: number; setIndex: (value: number) => void;
  phrases: ReturnType<typeof usePhrases>;
}) {
  const { used, change } = phrases;
  const earned = used.length >= PHRASES_FOR_STAR;
  const [direction, setDirection] = useState<"forward" | "back">();
  function move(delta: -1 | 1) {
    setDirection(delta > 0 ? "forward" : "back");
    setIndex(index + delta);
  }

  return (
    <>
      <section className="opener">
        <p className="muted">
          问题 {index + 1} / {topic.openers.length}
        </p>
        <div className="question-stack" aria-live="polite" aria-atomic="true">
          {topic.openers.map((line, i) => (
            <div key={line.zh} aria-hidden={i !== index} inert={i !== index}
              className={i === index ? direction : undefined}>
              <p className="opener-text"><Zh>{line.zh}</Zh></p>
              <Gloss line={line} />
              <FlagLine topic={topic} lineKey={"opener-" + i} />
            </div>
          ))}
        </div>
        <div className="row">
          <button type="button" disabled={index === 0} onClick={() => move(-1)}>
            上一个
          </button>
          <button type="button" className="primary" disabled={index === topic.openers.length - 1} onClick={() => move(1)}>
            下一个问题
          </button>
        </div>
        {coach && (
          <details>
            <summary>冷场了，追问一句</summary>
            <ul>
              {topic.followUps.map((f, i) => (
                <li key={f}>{f} <FlagLine topic={topic} lineKey={"follow-" + i} /></li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section className="target-phrases">
        <h2 className="phrase-count">今晚要用上的话 · <span key={used.length}>{used.length}</span> 句</h2>
        <div className="phrase-state" role={coach ? "status" : undefined} aria-atomic="true">
          <div aria-hidden={earned}>
            用上 {PHRASES_FOR_STAR} 句，拿到地道星
            <Gloss line={{
              en: `Use ${PHRASES_FOR_STAR} phrases for a star.`,
              vi: `Dùng ${PHRASES_FOR_STAR} câu để nhận một sao.`,
            }} />
          </div>
          <div className="star-earned" aria-hidden={!earned}>
            <strong><span aria-hidden="true">★</span> 地道星到手</strong>
            <Gloss line={{ en: "Natural phrasing star earned!", vi: "Đã nhận sao Diễn đạt tự nhiên!" }} />
          </div>
        </div>
        <ul className="phrase-checks">
          {topic.phrases.map((p, i) => (
            <li key={p.zh}>
              <label className={used.includes(p.zh) ? "used" : ""}>
                <input type="checkbox" checked={used.includes(p.zh)} disabled={!coach} onChange={(e) => void change(p.zh, e.target.checked)} />
                <span>
                  <PhraseText phrase={p} />
                </span>
              </label>
              <FlagLine topic={topic} lineKey={"phrase-" + i} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>换个更地道的说法</h2>
        <Upgrades topic={topic} />
      </section>
    </>
  );
}

function Finish({ session, topic, coach, feedback, setFeedback, saving, guess, setGuess, takeaways, setTakeaways }: {
  takeaways: string[]; setTakeaways: (phrases: string[]) => void;
  session: Session; topic: Topic; coach: boolean;
  guess: Session["guess"]; setGuess: (value: Session["guess"]) => void;
  feedback: string; setFeedback: (value: string) => void; saving: boolean;
}) {
  const { act } = useData();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function finish() {
    setBusy(true);
    await act(() => api("POST", `/sessions/${session.id}/finish`, { feedback, guess, takeaways }));
    setBusy(false);
  }

  async function abandon() {
    if (!window.confirm("放弃这一场？不计星星，已经记下的错句会保留。")) return;
    if (await act(() => api("DELETE", `/sessions/${session.id}`))) navigate("/");
  }

  return (
    <section className="finish">
      <h2>睡前 30 秒，发一条语音
        <Gloss line={{ en: "Record up to 30 seconds before bed", vi: "Thu âm tối đa 30 giây trước khi ngủ" }} />
      </h2>
      <p className="lead">
        <Zh>{topic.homework.zh}</Zh>
      </p>
      <Gloss line={topic.homework} />
      <FlagLine topic={topic} lineKey="homework" />
      {coach ? (
        <>
          <GuessField value={guess} onChange={setGuess} />
          <label htmlFor="feedback">今晚的反馈：一个进步，一个下次注意的</label>
          <textarea id="feedback" rows={3} maxLength={500} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="“总算”用得很自然。下次注意：时间放在动词前面。" />
          <Takeaways topic={topic} selected={takeaways} onChange={setTakeaways} />
          <div className="row">
            <button type="button" className="primary" disabled={busy || saving} onClick={finish}>
              收工，看星星
            </button>
            <button type="button" className="link" disabled={busy || saving} onClick={abandon}>
              放弃这一场
            </button>
          </div>
        </>
      ) : (
        <p className="muted">教练收工以后，这里会出现今晚的星星。</p>
      )}
    </section>
  );
}

function Recap({ snap, session, topic, autoPlay }: {
  snap: Snapshot; session: Session; topic: Topic; autoPlay: boolean;
}) {
  const mistakes = lessonMistakes(snap, session.id);

  return (
    <article className="recap">
      <p className="muted">
        {session.heldOn} · <Link to={`/topics/${topic.id}`}>{topic.title.zh}</Link>
      </p>
      <Celebration session={session} topic={topic} snap={snap} autoPlay={autoPlay} />
      {snap.role === "coach" && <RecapEditor key={session.id} session={session} topic={topic} snap={snap} />}
      <GuessResult value={session.guess} />
      {!!session.takeaways?.length && (
        <section className="recap-takeaways">
          <h2>今晚带走的句子<Gloss line={{ en: "Phrases to keep", vi: "Những câu để ôn lại" }} /></h2>
          <ul>
            {topic.phrases.filter((p) => session.takeaways!.includes(p.zh)).map((p) => (
              <li key={p.zh}>
                <PhraseText phrase={p} />
                <FlagLine topic={topic} lineKey={"phrase-" + topic.phrases.indexOf(p)} />
                <ExampleAudio text={p.zh} slot={phraseSlot(topic.id, p.zh)} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {session.feedback && (
        <>
          <h2>教练的反馈</h2>
          <blockquote>{session.feedback}</blockquote>
        </>
      )}
      <h2>睡前 30 秒，发一条语音
        <Gloss line={{ en: "Record up to 30 seconds before bed", vi: "Thu âm tối đa 30 giây trước khi ngủ" }} />
      </h2>
      <p>
        <Zh>{topic.homework.zh}</Zh>
      </p>
      <Gloss line={topic.homework} />
      <FlagLine topic={topic} lineKey="homework" />
      <Voice owner="learner" reference={"睡前练习题 · " + topic.homework.zh} slot={homeworkSlot(session.id)} seconds={30}
        label={{ zh: "睡前作业", en: "Bedtime assignment", vi: "Bài tập trước khi ngủ" }} />
      {mistakes.length > 0 && (
        <>
          <h2>这一场的错句</h2>
          <ul className="mistakes">
            {mistakes.map((m) => (
              <MistakeCard key={m.id} mistake={m} />
            ))}
          </ul>
        </>
      )}
      <p>
        <Link to="/topics">看看亮了哪扇窗</Link>
      </p>
    </article>
  );
}
