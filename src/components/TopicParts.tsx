import type { Phrase, Topic } from "../../content/types.ts";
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

export function Upgrades({ topic }: { topic: Topic }) {
  return (
    <ul className="upgrades">
      {topic.upgrades.map((u) => (
        <li key={u.from}>
          <p className="said">
            <s>{u.from}</s>
          </p>
          <p className="better">
            <Zh>{u.to}</Zh>
          </p>
          <Gloss line={u.why} />
        </li>
      ))}
    </ul>
  );
}
