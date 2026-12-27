import type { Phrase, Topic } from "../../content/types.ts";
import { ContrastPractice } from "./ContrastPractice.tsx";
import { FlagLine } from "./FlagLine.tsx";
import { Gloss, Zh } from "./Zh.tsx";

export function PhraseText({ phrase }: { phrase: Phrase }) {
  return (
    <>
      <Zh>{phrase.zh}</Zh>
      <Gloss line={phrase} />
      {phrase.tw && (
        <span className="tw" lang="zh-TW">
          台湾同事会说：{phrase.tw}
        </span>
      )}
    </>
  );
}

/** 只在点开时读背景，教练能从当前问题直接接着聊。 */
export function TopicBackground({ topic }: { topic: Topic }) {
  const { background, source } = topic;
  if (!background) return null;
  const news = topic.floor === 10;
  const label = topic.contrast
    ? { zh: "听教练说，选一句", en: "Listen to your coach and pick a line", vi: "Nghe người hướng dẫn rồi chọn câu" }
    : news
      ? { zh: "聊新闻，换成今天的事", en: "Try today's news", vi: "Thử kể một tin hôm nay" }
      : { zh: "聊点文化背景", en: "Cultural context", vi: "Chuyện văn hóa" };
  return (
    <details className="topic-background">
      <summary>{label.zh}<Gloss line={label} /></summary>
      {topic.contrast && <ContrastPractice topic={topic} pair={topic.contrast} />}
      <div className="background-story">
        <p><Zh>{background.zh}</Zh><Gloss line={background} /></p>
        <FlagLine topic={topic} lineKey="background" />
      </div>
      {source && (
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {source.name.zh} ↗<Gloss line={source.name} />
        </a>
      )}
      {news && (
        <p>
          <Zh>换一条今天看到的消息。谁在什么时候说的？哪句能查到，哪句是你的看法？</Zh>
          <Gloss line={{
            en: "Pick a story you saw today. Who said it and when? Which part can you verify, and which is your opinion?",
            vi: "Chọn một tin bạn thấy hôm nay. Ai nói, vào lúc nào? Phần nào kiểm chứng được, phần nào là ý kiến của bạn?",
          }} />
        </p>
      )}
    </details>
  );
}

export function Upgrades({ topic }: { topic: Topic }) {
  return (
    <ul className="upgrades">
      {topic.upgrades.map((u, i) => (
        <li key={u.from}>
          <p className="said">
            <s>{u.from}</s>
          </p>
          <FlagLine topic={topic} lineKey={"from-" + i} />
          <p className="better">
            <Zh>{u.to}</Zh>
          </p>
          <Gloss line={u.why} />
          <FlagLine topic={topic} lineKey={"to-" + i} />
        </li>
      ))}
    </ul>
  );
}
