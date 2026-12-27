import { CuisineButton, FoodVoices } from "../components/CuisineButton.tsx";
import { ShadowLink } from "../components/ShadowLink.tsx";
import { ListeningButton } from "../components/ListeningButton.tsx";
import { Ui } from "../components/Ui.tsx";
import { ExpressionButton } from "../components/ExpressionButton.tsx";
import { ExampleAudio } from "../components/ExampleAudio.tsx";
import { questionSlot } from "../../shared/shadow.ts";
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
        <Ui zh="没有这个话题。" en="Topic not found." vi="Không tìm thấy chủ đề." /> <Link to="/topics"><Ui zh="看看全部话题" en="All topics" vi="Tất cả chủ đề" /></Link>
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
            <Link to={"/topics#floor-" + topic.floor}><Ui inline zh={topic.floor + " 楼"} en={"Floor " + topic.floor} vi={"Tầng " + topic.floor} /></Link>
            {topic.boss ? <Ui inline zh="闯关任务" en="Challenge" vi="Thử thách" />
              : topic.kind === "work" ? <Ui inline zh="工作" en="Work" vi="Công việc" /> : <Ui inline zh="生活" en="Life" vi="Đời sống" />}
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
                  <Ui zh="有一场正在聊，回去继续" en="Back to the live lesson" vi="Quay lại buổi học" />
                </Link>
              ) : locked ? (
                <span className="muted"><Ui zh={`聊完本层 ${TOPICS_TO_UNLOCK_BOSS} 个话题解锁`}
                  en={`Finish ${TOPICS_TO_UNLOCK_BOSS} topics on this floor to unlock`} vi={`Học xong ${TOPICS_TO_UNLOCK_BOSS} chủ đề ở tầng này để mở khóa`} /></span>
              ) : (
                <StartButton topicId={topic.id} />
              )}
            </div>
          )}
        </div>
        <ScenePicture topic={topic} />
      </div>
      <CheckTopic topic={topic} />
      {topic.id === "eight-cuisines" && <CuisineButton />}
      <TopicBackground key={topic.id} topic={topic} />
      {topic.floor === 12 && <FoodVoices topicId={topic.id} />}
      <div className="lesson-extras">
        <ListeningButton key={topic.id} topicId={topic.id} />
        {snap && <ShadowLink lesson={topic.id} />}
        <ExpressionButton topicId={topic.id} />
      </div>

      <h2><Ui inline zh="会聊到的问题" en="Questions" vi="Câu hỏi" /></h2>
      <ol className="lines">
        {topic.openers.map((o, i) => (
          <li key={o.zh}>
            <Zh>{o.zh}</Zh>
            <Gloss line={o} />
            <FlagLine topic={topic} lineKey={"opener-" + i} />
            <ExampleAudio text={o.zh} slot={questionSlot(topic.id, o.zh)} />
          </li>
        ))}
      </ol>

      <h2><Ui inline zh="今晚要用上的话" en="Key phrases" vi="Câu mẫu" /></h2>
      <ul className="lines">
        {topic.phrases.map((p, i) => (
          <li key={p.zh}>
            <PhraseText phrase={p} />
            <FlagLine topic={topic} lineKey={"phrase-" + i} />
            <ExampleAudio text={p.zh} slot={phraseSlot(topic.id, p.zh)} />
          </li>
        ))}
      </ul>

      <h2><Ui inline zh="换个更地道的说法" en="More natural ways to say it" vi="Cách nói tự nhiên hơn" /></h2>
      <Upgrades topic={topic} />

      <h2><Ui inline zh="睡前 30 秒" en="30 seconds before bed" vi="30 giây trước khi ngủ" /></h2>
      <p className="lead"><Zh>{topic.homework.zh}</Zh></p>
      <Gloss line={topic.homework} />
      <FlagLine topic={topic} lineKey="homework" />
    </article>
  );
}
