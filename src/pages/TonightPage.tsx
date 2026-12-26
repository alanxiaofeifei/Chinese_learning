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
  return <p className="panel-notice" role="alert">暂时没有加载好。请检查网络后刷新页面。</p>;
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
      {topic && (
        <section className="tonight-topic">
          <div className="topic-copy">
            <div className="cover-meta">
              <span className="kicker">{active ? "正在聊" : doneToday ? "今晚聊完了，下次聊" : "今晚聊"}</span>
              <span>{topic.floor} 楼 · {topic.kind === "work" ? "工作" : "生活"}</span>
              {needsCheck(topic, snap) && (
                <span className="home-unchecked">还没校对{!coach && <span className="sr-only"> · Not proofread · Chưa kiểm tra</span>}</span>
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
              {active ? (
                <Link className="button primary" to={`/session/${active.id}`}>
                  {coach ? "继续" : "进去看"}<Icon name="arrow" />
                </Link>
              ) : (
                <StartButton topicId={topic.id} />
              )}
              <Link className="button" to={`/topics/${topic.id}`}>
                <Icon name="book" />先预习
              </Link>
              {!active && <Link to="/topics"><Icon name="swap" />换个话题</Link>}
              {coach && <a className="prep-jump" href="#prep">备课</a>}
            </div>
            {coach && (
              <div className="coach-start">
                <Icon name="camera" />
                <p>{active ? "继续上次的步骤，已填的反馈会留在这台设备上。" : "先接通视频，共享这个页面，再点「开聊」。"}</p>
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
          <h2>这周</h2>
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
          <p>聊了 {week.done} 天，目标 {WEEKLY_GOAL} 天。{week.streak > 0 && `已经连续 ${week.streak} 周达标。`}</p>
        </section>
        {!coach && <section>
          <h2>复习</h2>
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
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button id="coach-practice" type="button" className="try-class" aria-haspopup="dialog" onClick={() => setVisible(true)}>
        <Icon name="play" />试带 1 分钟
      </button>
      {visible && (
        <Overlay className="practice-dialog" label="教练试带" onClose={() => setVisible(false)}>
          <Suspense fallback={<p className="panel-notice" role="status">正在准备示例…</p>}>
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
      <summary><Icon name="note" />工作中听到的错句，随手记</summary>
      {opened && (
        <Suspense fallback={<p role="status">正在打开错句本…</p>}>
          <MistakeForm />
        </Suspense>
      )}
    </details>
  );
}
