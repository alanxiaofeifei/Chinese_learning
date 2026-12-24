import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { TOPICS, topicById } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { badges, PHRASES_FOR_STAR, STARS, starsFor, type StarKind } from "../../shared/rewards.ts";
import type { Session, Snapshot } from "../../shared/types.ts";
import { api } from "../api.ts";
import { MistakeCard } from "../components/MistakeCard.tsx";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { ReviewDeck } from "../components/ReviewDeck.tsx";
import { PhraseText, Upgrades } from "../components/TopicParts.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { useData } from "../data.tsx";

const STEPS = [
  { key: "review", name: "热身复习", minutes: 10 },
  { key: "talk", name: "开聊", minutes: 35 },
  { key: "correct", name: "纠错", minutes: 10 },
  { key: "finish", name: "收工", minutes: 5 },
] as const;
type Step = (typeof STEPS)[number]["key"];

export function SessionPage({ snap }: { snap: Snapshot }) {
  const { id } = useParams();
  const session = snap.sessions.find((s) => s.id === id);
  const topic = session && topicById.get(session.topicId);
  if (!session || !topic) {
    return (
      <p className="empty">
        找不到这一场。<Link to="/">回到今晚</Link>
      </p>
    );
  }
  return session.finishedAt ? (
    <Recap snap={snap} session={session} topic={topic} />
  ) : (
    <Live key={session.id} snap={snap} session={session} topic={topic} />
  );
}

function Live({ snap, session, topic }: { snap: Snapshot; session: Session; topic: Topic }) {
  const [step, setStep] = useState<Step>("review");
  const coach = snap.role === "coach";
  const mistakes = snap.mistakes.filter((m) => m.sessionId === session.id);

  return (
    <div className={`live${coach ? " with-notes" : ""}`}>
      <div className="live-main">
        <div className="live-head">
          <h1>{topic.title.zh}</h1>
          <Elapsed since={session.startedAt} />
        </div>
        <nav className="steps" aria-label="今晚的步骤">
          {STEPS.map((s) => (
            <button key={s.key} type="button" aria-current={step === s.key ? "step" : undefined} onClick={() => setStep(s.key)}>
              {s.name}
              <small>{s.minutes} 分钟</small>
            </button>
          ))}
        </nav>

        {step === "review" && <ReviewDeck />}
        {/* 切到别的步骤再回来，问题停在原来那一个，所以只隐藏不卸载。 */}
        <div hidden={step !== "talk"}>
          <Talk session={session} topic={topic} coach={coach} />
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
          </section>
        )}
        {step === "finish" && <Finish session={session} topic={topic} coach={coach} />}
      </div>

      {coach && (
        <aside className="notes">
          <h2>记错句{mistakes.length > 0 && ` · 今晚 ${mistakes.length} 句`}</h2>
          <MistakeForm />
        </aside>
      )}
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

function Talk({ session, topic, coach }: { session: Session; topic: Topic; coach: boolean }) {
  const { act } = useData();
  const [index, setIndex] = useState(0);
  const [mine, setMine] = useState(session.phrasesUsed);
  // 教练这边以本地勾选为准，连点几句不会互相覆盖；学员看同步过来的。
  const used = coach ? mine : session.phrasesUsed;
  const opener = topic.openers[index]!;

  function toggle(zh: string) {
    const phrasesUsed = mine.includes(zh) ? mine.filter((p) => p !== zh) : [...mine, zh];
    setMine(phrasesUsed);
    void act(() => api("PATCH", `/sessions/${session.id}`, { phrasesUsed }));
  }

  return (
    <>
      <section className="opener">
        <p className="muted">
          问题 {index + 1} / {topic.openers.length}
        </p>
        <p className="opener-text">
          <Zh>{opener.zh}</Zh>
        </p>
        <Gloss line={opener} />
        <div className="row">
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            上一个
          </button>
          <button type="button" className="primary" disabled={index === topic.openers.length - 1} onClick={() => setIndex(index + 1)}>
            下一个问题
          </button>
        </div>
        {coach && (
          <details>
            <summary>冷场了，追问一句</summary>
            <ul>
              {topic.followUps.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section>
        <h2>
          今晚要用上的话 · {used.length} / {PHRASES_FOR_STAR}
        </h2>
        <ul className="phrase-checks">
          {topic.phrases.map((p) => (
            <li key={p.zh}>
              <label className={used.includes(p.zh) ? "used" : ""}>
                <input type="checkbox" checked={used.includes(p.zh)} disabled={!coach} onChange={() => toggle(p.zh)} />
                <span>
                  <PhraseText phrase={p} />
                </span>
              </label>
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

function Finish({ session, topic, coach }: { session: Session; topic: Topic; coach: boolean }) {
  const { act } = useData();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  async function finish() {
    setBusy(true);
    await act(() => api("POST", `/sessions/${session.id}/finish`, { feedback }));
    setBusy(false);
  }

  async function abandon() {
    if (!window.confirm("放弃这一场？不计星星，已经记下的错句会保留。")) return;
    if (await act(() => api("DELETE", `/sessions/${session.id}`))) navigate("/");
  }

  return (
    <section className="finish">
      <h2>睡前 30 秒，发一条语音</h2>
      <p className="lead">
        <Zh>{topic.homework.zh}</Zh>
      </p>
      <Gloss line={topic.homework} />
      {coach ? (
        <>
          <label htmlFor="feedback">今晚的反馈：一个进步，一个下次注意的</label>
          <textarea id="feedback" rows={3} maxLength={500} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="“总算”用得很自然。下次注意：时间放在动词前面。" />
          <div className="row">
            <button type="button" className="primary" disabled={busy} onClick={finish}>
              收工，看星星
            </button>
            <button type="button" className="link" onClick={abandon}>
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

function Recap({ snap, session, topic }: { snap: Snapshot; session: Session; topic: Topic }) {
  const stars = starsFor(session);
  const mistakes = snap.mistakes.filter((m) => m.sessionId === session.id);
  const newBadges = badgesFrom(snap, session);

  return (
    <article className="recap">
      <p className="muted">
        {session.heldOn} · <Link to={`/topics/${topic.id}`}>{topic.title.zh}</Link>
      </p>
      <h1>{stars.length === 3 ? "三颗星，满分！" : `今晚拿了 ${stars.length} 颗星`}</h1>
      <ul className="star-list">
        {(Object.keys(STARS) as StarKind[]).map((k, i) => (
          <li key={k} className={stars.includes(k) ? "on" : ""} style={{ animationDelay: `${i * 180}ms` }}>
            <span aria-hidden="true">★</span>
            <strong>{STARS[k].name}</strong>
            <span>
              {STARS[k].rule}
              {!stars.includes(k) && "（这次没拿到）"}
            </span>
          </li>
        ))}
      </ul>
      {newBadges.length > 0 && (
        <p className="new-badges">
          新徽章：
          {newBadges.map((b) => (
            <strong key={b.id}>{b.name}</strong>
          ))}
        </p>
      )}
      {session.feedback && (
        <>
          <h2>教练的反馈</h2>
          <blockquote>{session.feedback}</blockquote>
        </>
      )}
      <h2>睡前 30 秒，发一条语音</h2>
      <p>
        <Zh>{topic.homework.zh}</Zh>
      </p>
      <Gloss line={topic.homework} />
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

/** 去掉这一场再算一遍，多出来的就是这一场带来的徽章。 */
function badgesFrom(snap: Snapshot, session: Session) {
  const without = badges(
    {
      sessions: snap.sessions.filter((s) => s.id !== session.id),
      mistakes: snap.mistakes.filter((m) => m.sessionId !== session.id),
      reviewCount: snap.reviewCount,
    },
    TOPICS,
  );
  const had = new Set(without.filter((b) => b.have >= b.need).map((b) => b.id));
  return badges(snap, TOPICS).filter((b) => b.have >= b.need && !had.has(b.id));
}
