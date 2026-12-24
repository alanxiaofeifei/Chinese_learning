import { Link } from "react-router";
import { TOPICS, topicById } from "../../content/index.ts";
import { MASTERED } from "../../shared/review.ts";
import { badges, starsFor } from "../../shared/rewards.ts";
import { MISTAKE_KINDS, type MistakeKind, type Snapshot } from "../../shared/types.ts";
import { Stars } from "../components/Stars.tsx";

export function GrowthPage({ snap }: { snap: Snapshot }) {
  const finished = snap.sessions.filter((s) => s.finishedAt);
  const stars = finished.reduce((n, s) => n + starsFor(s).length, 0);
  const phrases = finished.reduce((n, s) => n + s.phrasesUsed.length, 0);
  const mastered = snap.mistakes.filter((m) => m.box >= MASTERED).length;
  const kinds = (Object.keys(MISTAKE_KINDS) as MistakeKind[])
    .map((kind) => {
      const all = snap.mistakes.filter((m) => m.kind === kind);
      return { kind, total: all.length, mastered: all.filter((m) => m.box >= MASTERED).length };
    })
    .filter((k) => k.total > 0)
    .toSorted((a, b) => b.total - b.mastered - (a.total - a.mastered));

  return (
    <>
      <div className="live-head">
        <h1>成长</h1>
        {snap.role === "coach" && (
          <a className="button" href="/api/export" download>下载全部记录（JSON）</a>
        )}
      </div>
      {snap.role === "coach" && <p className="muted">文件含两个人的学习记录，请保存在私人设备上。</p>}
      <dl className="totals">
        <div>
          <dt>聊了</dt>
          <dd>{finished.length} 场</dd>
        </div>
        <div>
          <dt>星星</dt>
          <dd>{stars} 颗</dd>
        </div>
        <div>
          <dt>用上地道说法</dt>
          <dd>{phrases} 句</dd>
        </div>
        <div>
          <dt>掌握错句</dt>
          <dd>
            {mastered} / {snap.mistakes.length}
          </dd>
        </div>
      </dl>

      <h2>徽章</h2>
      <ul className="badges">
        {badges(snap, TOPICS).map((b) => (
          <li key={b.id} className={b.have >= b.need ? "on" : ""}>
            <strong>{b.name}</strong>
            <span>{b.rule}</span>
            <span className="badge-progress">{b.have >= b.need ? "已拿到" : `${b.have} / ${b.need}`}</span>
          </li>
        ))}
      </ul>

      <h2>最常错在哪儿</h2>
      {kinds.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th scope="col">类型</th>
              <th scope="col">记下</th>
              <th scope="col">已掌握</th>
            </tr>
          </thead>
          <tbody>
            {kinds.map((k) => (
              <tr key={k.kind}>
                <th scope="row">{MISTAKE_KINDS[k.kind]}</th>
                <td>{k.total}</td>
                <td>{k.mastered}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">记下几个错句以后，这里会排出最该盯的类型。</p>
      )}

      <h2>聊过的每一晚</h2>
      {finished.length > 0 ? (
        <ul className="history">
          {finished.map((s) => (
            <li key={s.id}>
              <span className="muted">{s.heldOn}</span>
              <Link to={`/session/${s.id}`}>{topicById.get(s.topicId)?.title.zh ?? s.topicId}</Link>
              <Stars count={starsFor(s).length} />
              {s.feedback && <span className="history-feedback">{s.feedback}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          还没聊过。<Link to="/">今晚开始第一场</Link>
        </p>
      )}
    </>
  );
}
