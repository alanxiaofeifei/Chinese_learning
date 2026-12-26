import { Ui } from "../components/Ui.tsx";
import { Gloss } from "../components/Zh.tsx";
import { badgeName, badgeRule } from "../../content/rewardCopy.ts";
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
        <h1><Ui inline zh="成长" en="Progress" vi="Tiến bộ" /></h1>
        {snap.role === "coach" && (
          <a className="button" href="/api/export" download><Ui zh="下载全部记录（JSON）" en="Export records (JSON)" vi="Tải dữ liệu (JSON)" /></a>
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

      <h2><Ui inline zh="徽章" en="Badges" vi="Huy hiệu" /></h2>
      <ul className="badges">
        {badges(snap, TOPICS).map((b) => (
          <li key={b.id} className={b.have >= b.need ? "on" : ""}>
            <strong><Ui zh={b.name} {...badgeName(b.id, topicById.get(b.id.slice(5))?.floor ?? 1)} /></strong>
            <Ui zh={b.rule} {...badgeRule(b.id)} />
            <span className="badge-progress">{b.have >= b.need ? <Ui zh="已拿到" en="Earned" vi="Đã nhận" /> : `${b.have} / ${b.need}`}</span>
          </li>
        ))}
      </ul>

      <h2 id="lesson-history" tabIndex={-1}><Ui inline zh="聊过的每一晚" en="Past lessons" vi="Các buổi đã học" /></h2>
      {finished.length > 0 ? (
        <ul className="history">
          {finished.map((s, i) => (
            <li key={s.id}>
              {i < 3 && topicById.has(s.topicId) && <SceneArt id={s.topicId} small />}
              <span className="muted">{s.heldOn}</span>
              <Link to={`/session/${s.id}`}>{topicById.get(s.topicId)?.title.zh ?? s.topicId}
                {topicById.has(s.topicId) && <Gloss line={topicById.get(s.topicId)!.title} />}
              </Link>
              <Stars count={starsFor(s).length} />
              {stats.excluded.has(s.id) && (
                <strong className="muted"><Ui inline zh="未计时长" en="Time excluded" vi="Không tính thời lượng" /></strong>
              )}
              {s.feedback && <span className="history-feedback">{s.feedback}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          <Ui zh="还没聊过。" en="No lessons yet." vi="Chưa có buổi học nào." /> <Link to="/"><Ui zh="今晚开始第一场" en="Start tonight" vi="Bắt đầu tối nay" /></Link>
        </p>
      )}
    </>
  );
}
