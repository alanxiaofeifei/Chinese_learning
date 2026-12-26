import { Ui, useText } from "./Ui.tsx";
import { useLayoutEffect, useRef, useState } from "react";
import { EXPRESSIONS, kinds, listeners } from "../../content/expressions.ts";
import { TOPICS } from "../../content/index.ts";
import type { Line } from "../../content/types.ts";
import { LanguageToggles, useDisplay } from "../display.tsx";
import { MarkLine } from "./FlagLine.tsx";
import { Icon } from "./Icon.tsx";
import { SceneArt } from "./SceneArt.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../expressions.css";

const deck = TOPICS.flatMap((topic) => EXPRESSIONS[topic.id]!.map((card, slot) => ({ topic, slot, card })));
type Entry = typeof deck[number];
type Step = "cue" | "spoken" | "retell";

function Phrase({ entry, part }: { entry: Entry; part: "cue" | "spoken" | "usage" | "retell" }) {
  const { card, topic, slot } = entry;
  const line = card[part];
  return (
    <div className={"phrase-line expression-" + part}>
      <p><Zh>{line.zh}</Zh><Gloss line={line} /></p>
      <MarkLine topicId={topic.id} lineKey={part + "-" + slot} line={line} />
    </div>
  );
}

function Choices({ list, kind, onFilter, onPick }: {
  list: Entry[]; kind: string; onFilter: (value: string) => void; onPick: (index: number) => void;
}) {
  const { display } = useDisplay();
  function name(line: Line) {
    return [line.zh, display.en && line.en, display.vi && line.vi].filter(Boolean).join(" · ");
  }
  return (
    <div className="expression-pickers">
      <label>
        <span aria-hidden="true">{kind || "全部类别"}<Gloss line={{ en: "Type", vi: "Loại" }} /></span>
        <select aria-label={name({ zh: "按类别找", en: "Category", vi: "Chọn loại" })} value={kind} onChange={(e) => onFilter(e.target.value)}>
          <option value="">{name({ zh: "全部类别", en: "All categories", vi: "Tất cả" })}</option>
          {Object.values(kinds).map((k) => <option key={k.zh} value={k.zh}>{name(k)}</option>)}
        </select>
      </label>
      <label>
        <span aria-hidden="true">挑一句<Gloss line={{ en: "Pick", vi: "Chọn" }} /></span>
        <select aria-label={name({ zh: "挑一句", en: "Pick a phrase", vi: "Chọn một câu" })} value="" onChange={(e) => onPick(Number(e.target.value))}>
          <option value="" disabled>{name({ zh: "挑一句", en: "Pick one", vi: "Chọn câu" })}</option>
          {list.map(({ card }, i) => <option key={card.term} value={i}>{card.term}</option>)}
        </select>
      </label>
    </div>
  );
}

function Practice({ entry, step }: { entry: Entry; step: Step }) {
  const { card, topic, slot } = entry;
  const kind = kinds[card.kind];
  const listener = listeners[card.listener];
  const riddle = card.kind === "歇后语";
  const asking = step === "cue";
  return (
    <div className="expression-stage" aria-live="polite">
      <div className="expression-intro">
        <SceneArt id={topic.id} small lazy={false} />
        <div>
          <span className="expression-kind">{kind.zh} · {topic.title.zh}</span>
          <Gloss line={kind} />
          {asking ? (
            <h2>{riddle ? <><Zh>{card.term.split("——")[0]!}</Zh> —— ？</> : "先说一句"}
              <Gloss line={riddle
                ? { en: "Finish the saying", vi: "Nói tiếp vế sau" }
                : { en: "Say it your way", vi: "Thử nói theo cách của bạn" }} />
            </h2>
          ) : (
            <div className="phrase-line expression-term">
              <h2><Zh>{card.term}</Zh></h2>
              <MarkLine topicId={topic.id} lineKey={"term-" + slot} line={{ zh: card.term }} />
            </div>
          )}
        </div>
      </div>
      {asking ? <Phrase entry={entry} part="cue" /> : (
        <>
          <Phrase entry={entry} part="spoken" />
          {step === "spoken" ? <Phrase entry={entry} part="usage" /> : (
            <div className="expression-switch">
              <strong>对{listener.zh}说</strong>
              <Gloss line={{ en: "To " + listener.en, vi: "Với " + listener.vi }} />
              <Phrase entry={entry} part="retell" />
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Actions({ entry, step, onStep }: { entry: Entry; step: Step; onStep: (s: Step) => void }) {
  const listener = listeners[entry.card.listener];
  const riddle = entry.card.kind === "歇后语";
  const text = useText();
  const label = step === "spoken"
    ? { zh: "换成对" + listener.zh + "说", en: "Try it with " + listener.en, vi: "Thử nói với " + listener.vi }
    : step === "retell" ? { zh: "看用法", en: "Usage", vi: "Cách dùng" }
    : riddle ? { zh: "看下半句", en: "See the ending", vi: "Xem vế sau" }
    : { zh: "看例句", en: "See an example", vi: "Xem ví dụ" };
  return (
    <div className="expression-actions">
      {step !== "cue" && (
        <button type="button" aria-label={text("再练", "Retry", "Nói lại")} onClick={() => onStep("cue")}>
          <Icon name="repeat" /><Ui zh="再练" en="Retry" vi="Nói lại" />
        </button>
      )}
      <button type="button" className="primary" onClick={() => onStep(step === "spoken" ? "retell" : "spoken")}>
        <span>{label.zh}<Gloss line={label} /></span>
      </button>
    </div>
  );
}

export default function ExpressionDeck({ topicId }: { topicId?: string }) {
  const text = useText();
  const [kind, setKind] = useState("");
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState<Step>("cue");
  const main = useRef<HTMLDivElement>(null);
  const list = topicId ? deck.filter((item) => item.topic.id === topicId) : kind ? deck.filter((item) => item.card.kind === kind) : deck;
  const entry = list[index]!;

  function pick(i: number) {
    setIndex((i + list.length) % list.length);
    setStep("cue");
  }

  // 竖屏滚动题卡，矮横屏滚动整窗。换听众时让新例句进入视野，切换语言不改位置。
  useLayoutEffect(() => {
    const body = main.current!;
    body.scrollTop = 0;
    body.closest("dialog")!.scrollTop = 0;
    if (step === "retell") body.querySelector(".expression-switch")?.scrollIntoView({ block: "nearest" });
    if (step === "spoken") body.querySelector(".expression-intro")?.scrollIntoView({ block: "start" });
  }, [entry, step]);

  return (
    <div className="expression-deck">
      <div className="expression-top">
        <strong>地道说法</strong><span role="status">{index + 1} / {list.length}</span>
        <LanguageToggles />
      </div>
      <div className="expression-scroll" ref={main}>
        {!topicId && <Choices list={list} kind={kind} onPick={pick} onFilter={(value) => { setKind(value); pick(0); }} />}
        <Practice entry={entry} step={step} />
      </div>
      <div className="expression-nav">
        {!topicId && <button type="button" aria-label={text("上一张", "Previous", "Thẻ trước")} onClick={() => pick(index - 1)}>
          <Icon name="previous" /><Ui zh="上一张" en="Previous" vi="Thẻ trước" />
        </button>}
        <Actions entry={entry} step={step} onStep={setStep} />
        <button type="button" aria-label={text("下一张", "Next", "Thẻ tiếp")} onClick={() => pick(index + 1)}>
          <Ui zh="下一张" en="Next" vi="Thẻ tiếp" /><Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
