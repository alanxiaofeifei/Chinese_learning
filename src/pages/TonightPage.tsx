import { MarkLine, needsCheck } from "../components/FlagLine.tsx";
import { PrepCard } from "../components/PrepCard.tsx";
import { LearnerProgress } from "../components/LearnerProgress.tsx";
import { LessonTitle } from "../components/LessonTitle.tsx";
import { Link } from "react-router";
import { TOPICS, topicById } from "../previews.ts";
import { reviewQueue } from "../../shared/review.ts";
import { recommendTopic, WEEKLY_GOAL, weekProgress } from "../../shared/rewards.ts";
import type { Snapshot } from "../../shared/types.ts";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { StartButton } from "../components/StartButton.tsx";
import { Gloss } from "../components/Zh.tsx";

const WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];

export function TonightPage({ snap }: { snap: Snapshot }) {
  const active = snap.sessions.find((s) => !s.finishedAt);
  const topic = active ? topicById.get(active.topicId) : recommendTopic(TOPICS, snap.sessions);
  const last = snap.sessions.find((s) => s.finishedAt);
  const due = snap.role === "learner" ? reviewQueue(snap).length : 0;
  const doneToday = last?.heldOn === snap.today;
  const week = weekProgress(snap.sessions, snap.today);

  return (
    <div className={snap.role === "coach" ? "tonight coach-tonight" : "tonight"}>
      {topic && (
        <section className="tonight-topic">
          <p className="muted">{active ? "正在聊" : `${doneToday ? "今晚聊完了，下次聊" : "今晚聊"} · ${topic.floor} 楼 · ${topic.kind === "work" ? "工作" : "生活"}`}</p>
          {needsCheck(topic, snap) && (
            <span className="home-unchecked">还没校对 · <span lang="en">Not proofread</span> · <span lang="vi">Chưa kiểm tra</span></span>
          )}
          <LessonTitle topic={topic} />
          <Gloss line={topic.title} />
          <MarkLine topicId={topic.id} lineKey="title" line={topic.title} />
          <p className="lead">{topic.scene.zh}</p>
          <MarkLine topicId={topic.id} lineKey="scene" line={topic.scene} />
          {snap.role === "learner" && active && <LearnerProgress count={active.phrasesUsed.length} />}
          {snap.role === "learner" && !active && last && (
            <Link className="learner-recap" to={`/session/${last.id}`}>
              {doneToday ? "今晚收工啦，看看星星" : "回看上次的课"} · 录睡前作业
              <Gloss line={doneToday
                ? { en: "See tonight’s stars and record homework", vi: "Xem sao tối nay và thu âm bài tập" }
                : { en: "Last lesson and voice homework", vi: "Buổi học trước và bài tập thu âm" }} />
            </Link>
          )}
          <div className="row">
            {active ? (
              <Link className="button primary" to={`/session/${active.id}`}>
                {snap.role === "coach" ? "继续" : "进去看"}
              </Link>
            ) : (
              <StartButton topicId={topic.id} />
            )}
            <Link className="button" to={`/topics/${topic.id}`}>
              先预习
            </Link>
            {!active && <Link to="/topics">换个话题</Link>}
            {snap.role === "coach" && <a className="prep-jump" href="#prep">备课</a>}
          </div>
        </section>
      )}

      <div className="tonight-side">
        <section>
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
          <p>
            聊了 {week.done} 天，目标 {WEEKLY_GOAL} 天。{week.streak > 0 && `已经连续 ${week.streak} 周达标。`}
          </p>
        </section>

        {snap.role === "learner" && <section>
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

        {snap.role === "learner" && last?.feedback && (
          <section>
            <h2>上次的反馈</h2>
            <blockquote>{last.feedback}</blockquote>
          </section>
        )}
      </div>

      {snap.role === "coach" && <PrepCard snap={snap} last={last} />}
      {snap.role === "coach" && !active && (
        <section className="quick-note">
          <h2>工作中听到的错句，随手记</h2>
          <MistakeForm />
        </section>
      )}
    </div>
  );
}
