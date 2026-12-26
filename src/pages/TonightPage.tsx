import { Ui, useText } from "../components/Ui.tsx";
import { Examples } from "../components/Examples.tsx";
import { Link } from "react-router";
import { lazy, Suspense, useState } from "react";
import { Overlay } from "../components/Overlay.tsx";
import { MarkLine, needsCheck } from "../components/FlagLine.tsx";
import { PrepCard } from "../components/PrepCard.tsx";
import { LearnerProgress } from "../components/LearnerProgress.tsx";
import { LessonTitle } from "../components/LessonTitle.tsx";
import { Icon } from "../components/Icon.tsx";
import { ScenePicture } from "../components/SceneArt.tsx";
import { TOPICS, topicById } from "../previews.ts";
import { isDue, reviewQueue } from "../../shared/review.ts";
import { recommendTopic, WEEKLY_GOAL, weekProgress } from "../../shared/rewards.ts";
import type { Snapshot } from "../../shared/types.ts";
import { StartButton } from "../components/StartButton.tsx";
import { Gloss } from "../components/Zh.tsx";

const Walkthrough = lazy(() => import("../components/CoachPractice.tsx")
  .then(({ Walkthrough }) => ({ default: Walkthrough }))
  .catch(() => ({ default: PanelError })));
const MistakeForm = lazy(() => import("../components/MistakeForm.tsx")
  .then(({ MistakeForm }) => ({ default: MistakeForm }))
  .catch(() => ({ default: PanelError })));

function PanelError() {
  return <p className="panel-notice" role="alert"><Ui zh="暂时没有加载好。请检查网络后刷新页面。" en="Check your connection and reload." vi="Kiểm tra kết nối mạng rồi tải lại." /></p>;
}

const WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];

export function TonightPage({ snap }: { snap: Snapshot }) {
  const coach = snap.role === "coach";
  const active = snap.sessions.find((s) => !s.finishedAt);
  const topic = active ? topicById.get(active.topicId) : recommendTopic(TOPICS, snap.sessions);
  const last = snap.sessions.find((s) => s.finishedAt);
  const due = coach ? 0 : reviewQueue(snap).length;
  const corrections = !coach && last ? snap.mistakes.filter((m) => m.sessionId === last.id && !isDue(m.dueOn, snap.today)) : [];
  const doneToday = last?.heldOn === snap.today;
  const week = weekProgress(snap.sessions, snap.today);

  return (
    <div className={coach ? "tonight coach-tonight" : "tonight"}>
      {!coach && active && (
        <Link className="button primary join-lesson" to={`/session/${active.id}`}>
          <Icon name="camera" /><Ui inline zh="进入课堂" en="Join lesson" vi="Vào lớp" /><Icon name="arrow" />
        </Link>
      )}
      {!coach && (
        <div className="study-paths">
          <Link to="/topics"><Icon name="book" /><Ui zh="学习 · 看图选话题" en="Learn with pictures" vi="Học theo tranh" /></Link>
          <Link to="/mistakes"><Icon name="note" /><Ui zh="复习 · 错句本" en="Review notebook" vi="Sổ ôn tập" />
            {due > 0 && <strong>{due}</strong>}
          </Link>
        </div>
      )}
      {topic && (
        <section className="tonight-topic">
          <div className="topic-copy">
            <div className="cover-meta">
              <span className="kicker">{active ? <Ui inline zh="正在聊" en="Live" vi="Đang học" />
                : doneToday ? <Ui inline zh="今晚聊完了，下次聊" en="Next time" vi="Buổi tới" />
                : <Ui inline zh="今晚聊" en="Tonight" vi="Tối nay" />}</span>
              <Ui inline zh={topic.floor + " 楼 · " + (topic.kind === "work" ? "工作" : "生活")}
                en={"Floor " + topic.floor + (topic.kind === "work" ? " · Work" : " · Life")}
                vi={"Tầng " + topic.floor + (topic.kind === "work" ? " · Công việc" : " · Đời sống")} />
              {needsCheck(topic, snap) && (
                <span className="home-unchecked"><Ui inline zh="还没校对" en="Not proofread" vi="Chưa kiểm tra" /></span>
              )}
            </div>
            <div className="cover-line">
              <LessonTitle topic={topic} />
              <MarkLine topicId={topic.id} lineKey="title" line={topic.title} />
            </div>
            <Gloss line={topic.title} />
            <div className="cover-line">
              <p className="lead">{topic.scene.zh}</p>
              <MarkLine topicId={topic.id} lineKey="scene" line={topic.scene} />
            </div>
            {!coach && <Gloss line={topic.scene} />}
            {!coach && active && <LearnerProgress count={active.phrasesUsed.length} />}
            <div className="row cover-actions">
              {active ? coach && (
                <Link className="button primary" to={`/session/${active.id}`}>
                  <Ui zh="继续" en="Resume" vi="Tiếp tục" /><Icon name="arrow" />
                </Link>
              ) : (
                <StartButton topicId={topic.id} />
              )}
              <Link className="button" to={`/topics/${topic.id}`}>
                <Icon name="book" /><Ui zh="先预习" en="Preview" vi="Xem trước" />
              </Link>
              {coach && !active && <Link to="/topics"><Icon name="swap" /><Ui zh="换个话题" en="All topics" vi="Đổi chủ đề" /></Link>}
              {coach && <a className="prep-jump" href="#prep"><Ui zh="备课" en="Prepare" vi="Soạn bài" /></a>}
            </div>
            {coach && (
              <div className="coach-start">
                <Icon name="camera" />
                <p>{active ? <Ui zh="继续上次的步骤，已填的反馈会留在这台设备上。" en="Resume with your local draft." vi="Tiếp tục với bản nháp trên máy này." />
                  : <Ui zh="先接通视频，共享这个页面，再点「开聊」。" en="Share this tab on your call, then start." vi="Chia sẻ thẻ này khi gọi video rồi bắt đầu." />}</p>
                <CoachPractice />
              </div>
            )}
            {!coach && !active && last && (
              <Link className="learner-recap" to={`/session/${last.id}`}>
                {doneToday ? "今晚收工啦，看看星星" : "回看上次的课"} · 录睡前作业
                <Gloss line={doneToday
                  ? { en: "See tonight’s stars and record homework", vi: "Xem sao tối nay và thu âm bài tập" }
                  : { en: "Last lesson and voice homework", vi: "Buổi học trước và bài tập thu âm" }} />
              </Link>
            )}
          </div>
          <ScenePicture topic={topic} />
        </section>
      )}

      {coach && <PrepCard snap={snap} last={last} />}

      <div className="tonight-side">
        {!coach && last && (last.feedback || last.hasBoard || corrections.length > 0) && (
          <section className="recent-feedback">
            <div className="feedback-head">
              <h2>上次的反馈<Gloss line={{ en: "Last lesson", vi: "Buổi học trước" }} /></h2>
              {last.hasBoard && (
                <Link className="board-link" to={`/session/${last.id}#board`}>
                  <Icon name="note" /> 回看课堂黑板
                  <Gloss line={{ en: "Blackboard", vi: "Xem lại bảng" }} />
                </Link>
              )}
            </div>
            {last.feedback && <blockquote>{last.feedback}</blockquote>}
            {(last.feedback || corrections.length > 0) && (
              <Examples defer text={last.feedback} topicId={last.topicId} corrections={corrections} />
            )}
          </section>
        )}
        <section className="week-panel">
          <h2><Ui inline zh="这周" en="This week" vi="Tuần này" /></h2>
          <ol className="week">
            {week.days.map((d, i) => (
              <li key={d.date} className={`${d.done ? "on" : ""}${d.date === snap.today ? " today" : ""}`}>
                <span aria-hidden="true">{WEEKDAYS[i]}</span>
                <span className="sr-only">
                  星期{WEEKDAYS[i]}，{d.done ? "聊了" : "没聊"}
                </span>
              </li>
            ))}
          </ol>
          <p>聊了 {week.done} 天，目标 {WEEKLY_GOAL} 天。{week.streak > 0 && `已经连续 ${week.streak} 周达标。`}
            <Gloss line={{
              en: `${week.done} / ${WEEKLY_GOAL} days` + (week.streak ? ` · ${week.streak} week streak` : ""),
              vi: `${week.done} / ${WEEKLY_GOAL} ngày` + (week.streak ? ` · Đạt mục tiêu ${week.streak} tuần liên tiếp` : ""),
            }} />
          </p>
        </section>
        {!coach && <section>
          <h2><Ui inline zh="复习" en="Review" vi="Ôn tập" /></h2>
          {due > 0 ? (
            <p>
              <Link to="/mistakes">{due} 句到期了，现在复习
                <Gloss line={{ en: due + " to review", vi: "Ôn " + due + " câu" }} />
              </Link>
            </p>
          ) : (
            <p>今天没有要复习的句子了。<Gloss line={{ en: "All done for today.", vi: "Hôm nay không còn câu nào cần ôn." }} /></p>
          )}
        </section>}
        {coach && !active && (
          <QuickNote />
        )}
      </div>
    </div>
  );
}

function CoachPractice() {
  const text = useText();
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button id="coach-practice" type="button" className="try-class" aria-haspopup="dialog" onClick={() => setVisible(true)}>
        <Icon name="play" /><Ui zh="试带 1 分钟" en="1-min practice" vi="Dạy thử 1 phút" />
      </button>
      {visible && (
        <Overlay className="practice-dialog" label={text("教练试带", "Coach practice", "Dạy thử")} onClose={() => setVisible(false)}>
          <Suspense fallback={<p className="panel-notice" role="status"><Ui zh="正在准备示例…" en="Loading demo…" vi="Đang tải ví dụ…" /></p>}>
            <Walkthrough onClose={() => setVisible(false)} />
          </Suspense>
        </Overlay>
      )}
    </>
  );
}

// 收起时保留已经输入的字。第一次展开才需要下载表单。
function QuickNote() {
  const [opened, setOpened] = useState(false);
  return (
    <details className="quick-note" onToggle={(e) => { if (e.currentTarget.open) setOpened(true); }}>
      <summary><Icon name="note" /><Ui inline zh="工作中听到的错句，随手记" en="Add a correction" vi="Ghi câu cần sửa" /></summary>
      {opened && (
        <Suspense fallback={<p role="status">正在打开错句本…</p>}>
          <MistakeForm />
        </Suspense>
      )}
    </details>
  );
}
