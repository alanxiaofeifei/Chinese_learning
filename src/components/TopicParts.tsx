import type { Phrase, Topic } from "../../content/types.ts";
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
