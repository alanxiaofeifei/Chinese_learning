import { Link } from "react-router";
import { topicById } from "../previews.ts";
import { preparation } from "../../shared/stats.ts";
import { MISTAKE_KINDS, type Session, type Snapshot } from "../../shared/types.ts";

export function PrepCard({ snap, last }: { snap: Snapshot; last?: Session }) {
  if (snap.role !== "coach") return null;
  const topic = last && topicById.get(last.topicId);
  const plan = preparation(snap, last, topic?.phrases.map((p) => p.zh) ?? []);
  if (!last && !plan.count && !plan.dueCount) {
    return (
      <section id="prep" tabIndex={-1} className="prep first-class" aria-labelledby="prep-heading">
        <h2 id="prep-heading">第一堂课怎么带</h2>
        <ol>
          <li><strong>热身复习</strong>今天没有到期的句子，直接开聊。</li>
          <li><strong>开聊</strong>照着问，听到目标句就勾上。</li>
          <li><strong>纠错</strong>先记原话，聊完一起改。</li>
          <li><strong>收工</strong>写一句反馈，点「收工，看星星」。</li>
        </ol>
      </section>
    );
  }
  return (
    <section id="prep" tabIndex={-1} className="prep" aria-labelledby="prep-heading">
      <div className="live-head">
        <h2 id="prep-heading">今晚备课</h2>
        {plan.dueCount ? (
          <Link to="/mistakes">{plan.dueCount} 句到期了，去复习 →</Link>
        ) : <span className="muted">今天没有要复习的句子了</span>}
      </div>
      <div className="prep-grid">
        <div>
          <h3>又犯过，今晚复习</h3>
          {plan.repeats.length ? (
            <>
              <p>{plan.repeats[0]!.better}</p>
              {plan.repeats.length > 1 && (
                <details>
                  <summary>看其余 {plan.repeats.length - 1} 句</summary>
                  <ul>{plan.repeats.slice(1).map((m) => <li key={m.id}>{m.better}</li>)}</ul>
                </details>
              )}
            </>
          ) : <p className="muted">没有，可以直接热身。</p>}
        </div>
        <div>
          <h3>今晚留意</h3>
          {plan.focus.length ? (
            <ul>
              {plan.focus.map(({ kind, example }) => (
                <li key={kind}>
                  <strong>{MISTAKE_KINDS[kind]}</strong>{" "}
                  {example ? <><s>{example.said}</s> → {example.better}</> : "这类原句已删除"}
                </li>
              ))}
            </ul>
          ) : <p className="muted">还看不出来，先随意聊。</p>}
          <small>近四周聊了 {plan.minutes} 分钟，新增和复发共 {plan.count} 次。</small>
        </div>
        <div>
          <h3>上次的提醒</h3>
          {last?.feedback ? (
            <>
              <p className="prep-feedback">{plan.tip ?? last.feedback}</p>
              <Link to={`/session/${last.id}`}>{plan.tip ? "看完整反馈" : "回顾上一场"}</Link>
            </>
          ) : <p className="muted">还没留下反馈。</p>}
        </div>
        <div>
          <h3>上次没用上的话</h3>
          {!topic ? <p className="muted">聊完一场后，这里会给你提个醒。</p>
            : !plan.unused.length ? <p>上次的目标句都用上了。</p>
            : (
              <>
                <ul>{plan.unused.slice(0, 3).map((text) => <li key={text}>{text}</li>)}</ul>
                {plan.unused.length > 3 && (
                  <details>
                    <summary>再看 {plan.unused.length - 3} 句</summary>
                    <ul>{plan.unused.slice(3).map((text) => <li key={text}>{text}</li>)}</ul>
                  </details>
                )}
                <Link to={`/topics/${topic.id}`}>回看“{topic.title.zh}”</Link>
              </>
            )}
        </div>
      </div>
    </section>
  );
}
