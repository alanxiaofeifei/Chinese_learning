import { Ui } from "./Ui.tsx";
import { useLayoutEffect, useRef, useState } from "react";
import { SCENES } from "../../content/scenes.ts";
import type { Topic } from "../../content/types.ts";
import { LanguageToggles, useDisplay } from "../display.tsx";
import { Icon } from "./Icon.tsx";
import { SceneArt, SimpleScene } from "./SceneArt.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../picture.css";

export default function PictureTalk({ topic }: { topic: Pick<Topic, "id" | "title" | "scene"> }) {
  const [plain, setPlain] = useState(false);
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const example = useRef<HTMLParagraphElement>(null);
  const { display } = useDisplay();
  useLayoutEffect(() => {
    if (show && !plain) example.current?.scrollIntoView({ block: "nearest" });
  }, [show, plain]);

  const picture = SCENES[topic.id];
  if (!picture) return <SimpleScene topic={topic} />;
  const { caption, spots } = picture;
  const current = spots[index]!;
  function choose(next: number) {
    if (index === next) return;
    setIndex(next);
    setShow(false);
  }

  return (
    <div className={"picture-talk" + (plain ? " plain" : "")}>
      <div className="picture-tools">
        <button type="button" className="plain-switch" onClick={() => setPlain(!plain)}>
          <Icon name={plain ? "previous" : "expand"} />{plain ? <Ui zh="回到问题" en="Questions" vi="Câu hỏi" /> : <Ui zh="只看图" en="Picture only" vi="Chỉ xem tranh" />}
        </button>
        {!plain && <LanguageToggles />}
      </div>
      <div className="picture-body">
        <div className="picture-stage">
          <SceneArt id={topic.id} full
            alt={[caption.zh, display.en && caption.en, display.vi && caption.vi].filter(Boolean).join(" · ")}
            fallback={<p className="picture-caption"><Zh>{caption.zh}</Zh><Gloss line={caption} /></p>} />
          {!plain && spots.map(({ x, y, question }, i) => (
            <button type="button" className="spot" key={i} style={{ left: x + "%", top: y + "%" }}
              aria-label={[i + 1, question.zh, display.en && question.en, display.vi && question.vi].filter(Boolean).join(" · ")}
              aria-pressed={i === index} onClick={() => choose(i)}>
              <span>{i + 1}</span>
            </button>
          ))}
        </div>
        {!plain && (
          <div className="picture-prompt">
            <div className="picture-hint">
              <b>{index + 1} / {spots.length}</b>
              <span>点数字换题<Gloss line={{ en: "Tap a number", vi: "Chọn số" }} /></span>
            </div>
            <p className="picture-question" aria-live="polite" aria-atomic="true">
              <Zh>{current.question.zh}</Zh><Gloss line={current.question} />
            </p>
            <div className="picture-actions">
              <button type="button" aria-expanded={show} onClick={() => setShow(!show)}>
                {show ? "收起示例" : "看个示例"}
                <Gloss line={show ? { en: "Hide", vi: "Ẩn" } : { en: "Example", vi: "Ví dụ" }} />
              </button>
              <button type="button" className="primary" onClick={() => choose((index + 1) % spots.length)}>
                <span>换一题 <Icon name="arrow" /></span>
                <Gloss line={{ en: "Next", vi: "Tiếp" }} />
              </button>
            </div>
            {show && (
              <p className="picture-example" ref={example} role="status">
                <Zh>{current.example.zh}</Zh><Gloss line={current.example} />
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
