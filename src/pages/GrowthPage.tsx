import { Link } from "react-router";
import { TOPICS, topicById } from "../../content/index.ts";
import { statistics } from "../../shared/stats.ts";
import { Overview } from "../components/Overview.tsx";
import { Gloss } from "../components/Zh.tsx";
import { kindNames, totalsCopy } from "../../content/statsCopy.ts";
import { badges, starsFor } from "../../shared/rewards.ts";
import type { Snapshot } from "../../shared/types.ts";
import { Stars } from "../components/Stars.tsx";

export function GrowthPage({ snap }: { snap: Snapshot }) {
  const stats = statistics(snap);
  const { finished, byKind: kinds } = stats;
  return (
    <>
      <div className="live-head">
        <h1>成长</h1>
        {snap.role === "coach" && (
          <a className="button" href="/api/export" download>下载全部记录（JSON）</a>
        )}
      </div>
      {snap.role === "coach" && <p className="muted">文件含两个人的学习记录，请保存在私人设备上。</p>}
      <Overview stats={stats} />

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

      <h2>不同类型的记录<Gloss line={{ en: "Notes by type", vi: "Ghi chép theo loại lỗi" }} /></h2>
      <p className="muted">共聊了 {stats.minutes} 分钟。聊得多或记得勤，错句也会多。
        <Gloss line={{
          en: `In ${stats.minutes} minutes. More talking or more notes can mean more entries.`,
          vi: `Tổng cộng ${stats.minutes} phút. Nói nhiều hơn hoặc ghi kỹ hơn có thể làm số câu tăng lên.`,
        }} />
      </p>
      {kinds.length > 0 ? (
        <table className="by-type">
          <thead>
            <tr>
              <th scope="col">类型<Gloss line={{ en: "Type", vi: "Loại" }} /></th>
              <th scope="col">记下<Gloss line={totalsCopy.total} /></th>
              <th scope="col">已掌握<Gloss line={totalsCopy.mastered} /></th>
              <th scope="col">真改了<Gloss line={totalsCopy.fixed} /></th>
            </tr>
          </thead>
          <tbody>
            {kinds.map((k) => (
              <tr key={k.kind}>
                <th scope="row">{kindNames[k.kind].zh}<Gloss line={kindNames[k.kind]} /></th>
                <td>{k.total}</td>
                <td>{k.mastered}</td>
                <td>{k.fixed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">还没有错句记录。<Gloss line={{ en: "No notes yet.", vi: "Chưa có câu nào được ghi." }} /></p>
      )}

      <h2>聊过的每一晚</h2>
      {finished.length > 0 ? (
        <ul className="history">
          {finished.map((s) => (
            <li key={s.id}>
              <span className="muted">{s.heldOn}</span>
              <Link to={`/session/${s.id}`}>{topicById.get(s.topicId)?.title.zh ?? s.topicId}</Link>
              <Stars count={starsFor(s).length} />
              {stats.excluded.has(s.id) && (
                <strong className="muted">未计时长 · Time excluded · Không tính thời lượng</strong>
              )}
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
