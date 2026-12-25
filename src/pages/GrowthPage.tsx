import { SceneArt } from "../components/SceneArt.tsx";
import { BackupStatus } from "../components/BackupStatus.tsx";
import { MonthlyVoice } from "../components/MonthlyVoice.tsx";
import { Link } from "react-router";
import { TOPICS, topicById } from "../../content/index.ts";
import { statistics } from "../../shared/stats.ts";
import { WeeklyNote } from "../components/WeeklyNote.tsx";
import { Overview } from "../components/Overview.tsx";
import { GrowthCharts } from "../components/GrowthCharts.tsx";
import { badges, starsFor } from "../../shared/rewards.ts";
import type { Snapshot } from "../../shared/types.ts";
import { Stars } from "../components/Stars.tsx";

export function GrowthPage({ snap }: { snap: Snapshot }) {
  const stats = statistics(snap);
  const { finished } = stats;
  return (
    <>
      <div className="live-head">
        <h1>成长</h1>
        {snap.role === "coach" && (
          <a className="button" href="/api/export" download>下载全部记录（JSON）</a>
        )}
      </div>
      {snap.role === "coach" && (
        <>
          <p className="muted">下载文件含两个人的学习记录和录音目录，请存到私人设备。语音文件另存在私有存储中。</p>
          <BackupStatus today={snap.today} />
        </>
      )}
      <Overview stats={stats} />
      <WeeklyNote snap={snap} weeks={stats.weeks} />
      <MonthlyVoice snap={snap} />
      <GrowthCharts stats={stats} />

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

      <h2 id="lesson-history" tabIndex={-1}>聊过的每一晚</h2>
      {finished.length > 0 ? (
        <ul className="history">
          {finished.map((s, i) => (
            <li key={s.id}>
              {i < 3 && topicById.has(s.topicId) && <SceneArt id={s.topicId} small />}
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
