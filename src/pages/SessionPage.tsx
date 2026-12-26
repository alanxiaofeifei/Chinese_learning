import { ExpressionButton } from "../components/ExpressionButton.tsx";
import { Examples } from "../components/Examples.tsx";
import { Blackboard, SavedBoard } from "../components/Blackboard.tsx";
import { useBoard } from "../useBoard.ts";
import { Voice } from "../components/Voice.tsx";
import { ExampleAudio } from "../components/ExampleAudio.tsx";
import { homeworkSlot, phraseSlot } from "../../shared/voice.ts";
import { LearnerProgress } from "../components/LearnerProgress.tsx";
import { FlagLine } from "../components/FlagLine.tsx";
import { Icon } from "../components/Icon.tsx";
import { ScenePicture } from "../components/SceneArt.tsx";
import { reviewQueue } from "../../shared/review.ts";
import { LessonTitle } from "../components/LessonTitle.tsx";
import { useEffect, useRef, useState } from "react";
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
import { PhraseText, TopicBackground, Upgrades } from "../components/TopicParts.tsx";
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
    <Live key={snap.role + session.id} snap={snap} session={session} topic={topic} />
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
  const board = useBoard(session, coach);
  const mistakes = lessonMistakes(snap, session.id);

  const steps = useRef<HTMLElement>(null);
  const ready = step === "review" && reviewQueue(snap).length === 0;

  function advance(to: typeof step) {
    update({ step: to });
    const target = steps.current;
    target?.querySelector<HTMLButtonElement>(`button[data-step="${to}"]`)?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className={`live${coach ? " with-notes" : ""}`}>
      <div className="live-main">
        <div className="live-head">
          <div className="cover-line">
            <LessonTitle topic={topic} />
            <FlagLine topic={topic} lineKey="title" />
          </div>
          <Elapsed since={session.startedAt} />
        </div>
        <nav id="lesson" ref={steps} tabIndex={-1} className="steps" aria-label="今晚的步骤">
          {STEPS.map((s, i) => (
            <button key={s.key} type="button" data-step={s.key} aria-current={step === s.key ? "step" : undefined} onClick={() => update({ step: s.key })}>
              <span aria-hidden="true">{i + 1}</span>
              <span>{s.name}<small>{s.minutes} 分钟</small></span>
            </button>
          ))}
        </nav>

        {coach ? (
          <div className="lesson-cue">
            <Icon name="talk" />
            <p>{{
              review: ready ? "先打个招呼，再用下面的问题开场。" : "她先说，你再翻答案，按她说得有多顺来评分。",
              talk: "照着问，让她多说。听到目标句就勾上，错句留到下一步再讲。",
              correct: mistakes.length ? "挑最要紧的几句，请她先改，再换个场景说一遍。" : "没有错句也没关系。请她再说一遍今天最得意的一句话。",
              finish: "留一句反馈就能收工。听感和明天要复习的句子都可以跳过。",
            }[step]}</p>
            <a href="#notes">记错句</a>
          </div>
        ) : <LearnerProgress count={phrases.used.length} />}
        {(coach || board.text) && <Blackboard text={board.text} editor={coach ? board : undefined} live />}
        {step === "review" && <ReviewDeck />}
        {ready && (
          <section className="start-talking">
            <div>
              <p className="kicker">{coach ? "你可以这样问" : "热身 · Warm-up · Khởi động"}</p>
              <p className="first-opener"><Zh>{topic.openers[index]!.zh}</Zh></p>
              {!coach && <Gloss line={topic.openers[index]!} />}
              <button type="button" className="primary" onClick={() => advance("talk")}>
                {coach ? "下一步，开聊" : "开聊 · Talk · Trò chuyện"}<Icon name="arrow" />
              </button>
            </div>
            <ScenePicture topic={topic} />
          </section>
        )}
        {step === "talk" && (
          <Talk topic={topic} coach={coach} index={index} setIndex={(index) => update({ index })} phrases={phrases}
            next={() => advance("correct")} />
        )}
        {step === "correct" && (
          <section className="correct">
            {mistakes.length > 0 ? (
              <ul className="mistakes">
                {mistakes.map((m) => (
                  <MistakeCard key={m.id} mistake={m} />
                ))}
              </ul>
            ) : (
              <p className="empty">今晚还没记下错句。
                <Gloss line={{ en: "No corrections so far tonight.", vi: "Tối nay chưa có câu nào cần sửa." }} />
              </p>
            )}
            <Retell />
            <button type="button" className="primary next-step" onClick={() => advance("finish")}>
              {coach ? "下一步，收工" : "收工 · Wrap up · Kết thúc"}<Icon name="arrow" />
            </button>
          </section>
        )}
        {step === "finish" && <Finish board={board} session={session} topic={topic} coach={coach} feedback={feedback}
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

function Talk({ topic, coach, index, setIndex, phrases, next }: {
  next: () => void;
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
        <div className="opener-grid">
          <div>
            <div className="row opener-controls">
              <p className="muted">问题 {index + 1} / {topic.openers.length}</p>
              <button type="button" disabled={index === 0} onClick={() => move(-1)}>
                <Icon name="previous" />上一个
              </button>
              <button type="button" className="primary" disabled={index === topic.openers.length - 1} onClick={() => move(1)}>
                下一个问题<Icon name="arrow" />
              </button>
            </div>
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
          </div>
          <ScenePicture topic={topic} />
        </div>
        <TopicBackground topic={topic} />
        <ExpressionButton topicId={topic.id} />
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
        <button type="button" className="next-step" onClick={next}>
          {coach ? "聊完了，去纠错" : "纠错 · Review · Sửa câu"}<Icon name="arrow" />
        </button>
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

function Finish({ board, session, topic, coach, feedback, setFeedback, saving, guess, setGuess, takeaways, setTakeaways }: {
  board: ReturnType<typeof useBoard>;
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
    board.setClosing(true);
    if (await board.flush()) {
      await act(() => api("POST", `/sessions/${session.id}/finish`, { feedback, guess, takeaways }));
    } else {
      document.querySelector<HTMLElement>(".board-warning")?.scrollIntoView({ block: "center" });
    }
    board.setClosing(false);
    setBusy(false);
  }

  async function abandon() {
    if (!window.confirm("放弃这一场？" + (board.text ? "本场板书会一起删除。" : "") + "不计星星，已经记下的错句会保留。")) return;
    if (await act(() => api("DELETE", `/sessions/${session.id}`))) {
      board.discard();
      navigate("/");
    }
  }

  return (
    <section className="finish">
      {coach ? (
        <>
          <label htmlFor="feedback">今晚的反馈 · 一个进步，一个下次要练的地方</label>
          <textarea id="feedback" rows={3} maxLength={500} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="“总算”用得很自然。下次记得把时间放在动词前面。" />
          <GuessField value={guess} onChange={setGuess} />
          <Takeaways topic={topic} selected={takeaways} onChange={setTakeaways} />
          {board.failed && <p role="alert">板书还没保存。请先回到黑板核对或重试。</p>}
          <div className="row">
            <button type="button" className="primary" disabled={busy || saving || board.failed} onClick={finish}>
              收工，看星星
            </button>
            <button type="button" className="link" disabled={busy || saving} onClick={abandon}>
              放弃这一场
            </button>
          </div>
        </>
      ) : (
        <p className="muted">教练收工以后，这里会出现今晚的星星。
          <Gloss line={{ en: "Your stars will appear when the coach ends the lesson.", vi: "Bạn sẽ thấy sao khi người hướng dẫn kết thúc buổi học." }} />
        </p>
      )}
      <h2>睡前 30 秒，发一条语音
        <Gloss line={{ en: "Record up to 30 seconds before bed", vi: "Thu âm tối đa 30 giây trước khi ngủ" }} />
      </h2>
      <p className="lead">
        <Zh>{topic.homework.zh}</Zh>
      </p>
      <Gloss line={topic.homework} />
      <FlagLine topic={topic} lineKey="homework" />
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
      {session.hasBoard && <SavedBoard key={"board:" + session.id} id={session.id} practiceTopic={snap.role === "learner" ? topic.id : undefined} />}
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
          <h2>教练的反馈<Gloss line={{ en: "Coach’s feedback", vi: "Nhận xét của người hướng dẫn" }} /></h2>
          <blockquote>{session.feedback}</blockquote>
          {snap.role === "learner" && <Examples text={session.feedback} corrections={mistakes}
            takeaways={session.takeaways} topicId={topic.id} />}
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
