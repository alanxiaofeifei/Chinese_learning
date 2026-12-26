import { ExpressionButton } from "../components/ExpressionButton.tsx";
import { ExampleAudio } from "../components/ExampleAudio.tsx";
import { phraseSlot } from "../../shared/voice.ts";
import { CheckTopic, FlagLine } from "../components/FlagLine.tsx";
import { ScenePicture } from "../components/SceneArt.tsx";
import { LessonTitle } from "../components/LessonTitle.tsx";
import { Link, useParams } from "react-router";
import { TOPICS, topicById } from "../../content/index.ts";
import { bestStars, bossUnlocked, TOPICS_TO_UNLOCK_BOSS } from "../../shared/rewards.ts";
import { StartButton } from "../components/StartButton.tsx";
import { Stars } from "../components/Stars.tsx";
import { PhraseText, TopicBackground, Upgrades } from "../components/TopicParts.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { useData } from "../data.tsx";

export function TopicPage() {
  const { snap } = useData();
  const topic = topicById.get(useParams().id ?? "");
  if (!topic) {
    return (
      <p className="empty">
        没有这个话题。<Link to="/topics">看看全部话题</Link>
      </p>
    );
  }
  const best = bestStars(snap?.sessions ?? []);
  const stars = best.get(topic.id);
  const locked = Boolean(topic.boss) && !bossUnlocked(topic.floor, TOPICS, best);
  const active = snap?.sessions.find((s) => !s.finishedAt);

  return (
    <article className="topic">
      <div className="topic-banner">
        <div className="topic-copy">
          <div className="cover-meta">
            <Link to={"/topics#floor-" + topic.floor}>{topic.floor} 楼</Link>
            <span>{topic.boss ? "闯关任务" : topic.kind === "work" ? "工作" : "生活"}</span>
            {stars !== undefined && <Stars count={stars} />}
          </div>
          <div className="cover-line">
            <LessonTitle topic={topic} />
            <FlagLine topic={topic} lineKey="title" />
          </div>
          <Gloss line={topic.title} />
          <div className="cover-line">
            <p className="lead"><Zh>{topic.scene.zh}</Zh></p>
            <FlagLine topic={topic} lineKey="scene" />
          </div>
          <Gloss line={topic.scene} />
          {snap && (
            <div className="row">
              {active ? (
                <Link className="button" to={`/session/${active.id}`}>
                  有一场正在聊，回去继续
                </Link>
              ) : locked ? (
                <span className="muted">聊完本层 {TOPICS_TO_UNLOCK_BOSS} 个话题解锁</span>
              ) : (
                <StartButton topicId={topic.id} />
              )}
            </div>
          )}
        </div>
        <ScenePicture topic={topic} />
      </div>
      <CheckTopic topic={topic} />
      <TopicBackground key={topic.id} topic={topic} />
      <ExpressionButton topicId={topic.id} />

      <h2>会聊到的问题</h2>
      <ol className="lines">
        {topic.openers.map((o, i) => (
          <li key={o.zh}>
            <Zh>{o.zh}</Zh>
            <Gloss line={o} />
            <FlagLine topic={topic} lineKey={"opener-" + i} />
          </li>
        ))}
      </ol>

      <h2>今晚要用上的话</h2>
      <ul className="lines">
        {topic.phrases.map((p, i) => (
          <li key={p.zh}>
            <PhraseText phrase={p} />
            <FlagLine topic={topic} lineKey={"phrase-" + i} />
            <ExampleAudio text={p.zh} slot={phraseSlot(topic.id, p.zh)} />
          </li>
        ))}
      </ul>

      <h2>换个更地道的说法</h2>
      <Upgrades topic={topic} />

      <h2>睡前 30 秒</h2>
      <p className="lead"><Zh>{topic.homework.zh}</Zh></p>
      <Gloss line={topic.homework} />
      <FlagLine topic={topic} lineKey="homework" />
    </article>
  );
}
