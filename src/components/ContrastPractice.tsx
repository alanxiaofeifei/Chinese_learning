import { useLayoutEffect, useRef, useState } from "react";
import type { Contrast, Topic } from "../../content/types.ts";
import { useDisplay } from "../display.tsx";
import { FlagLine } from "./FlagLine.tsx";
import { Ui } from "./Ui.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "./contrast-practice.css";

/** 同一块共享屏幕上，教练当场任选一句。由两人核对听到的意思，系统不判分。 */
export function ContrastPractice({ topic, pair }: { topic: Topic; pair: [Contrast, Contrast] }) {
  const { display } = useDisplay();
  const [picked, pick] = useState<number>();
  const first = useRef<HTMLButtonElement>(null);
  const turn = useRef<HTMLDivElement>(null);
  const item = picked === undefined ? undefined : pair[picked];

  // 小屏选完后让提示露出来，保留两个选项和当前键盘焦点。
  useLayoutEffect(() => {
    if (picked !== undefined) turn.current?.scrollIntoView({ block: "nearest" });
  }, [picked]);

  return (
    <div className="contrast-practice">
      <p><Ui zh="教练任选一句自然地说。先接话，再选听到的那句看提示。自己练时，两句都试试。"
        en="Coach, say either line naturally. Reply first, then pick what you heard for a tip. Practicing alone? Try both."
        vi="Người hướng dẫn chọn một câu và nói tự nhiên. Hãy đáp lại rồi chọn câu bạn nghe để xem gợi ý. Tự luyện thì thử cả hai câu." /></p>
      <div ref={turn} className="contrast-turn">
        <div className="contrast-choices">
          {pair.map(({ cue }, i) => (
            <button type="button" ref={i === 0 ? first : undefined} key={cue.zh} aria-pressed={picked === i} onClick={() => pick(i)}>
              <span>{i === 0 ? "A" : "B"}</span><Ui {...cue} />
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {item && (
            <div className="contrast-answer">
              <div>
                <strong lang="zh-CN">{item.cue.zh}</strong>
                <FlagLine topic={topic} lineKey={"hear-" + picked} />
                {display.pinyin && <p className="contrast-sound">
                  <Ui inline zh="常见听感" en="How it can sound" vi="Cách đọc thường nghe" />
                  <b lang="zh-Latn">{item.cue.sound}</b>
                </p>}
              </div>
              <div><Zh>{item.clue.zh}</Zh><Gloss line={item.clue} /><FlagLine topic={topic} lineKey={"clue-" + picked} /></div>
              <div>
                <h3><Ui inline zh="可以这样接" en="One way to reply" vi="Một cách đáp lại" /></h3>
                <Zh>{item.reply.zh}</Zh><Gloss line={item.reply} /><FlagLine topic={topic} lineKey={"reply-" + picked} />
              </div>
              <button type="button" className="link" onClick={() => { pick(undefined); first.current?.focus(); }}>
                <Ui inline zh="再来一轮" en="Try again" vi="Thử lại" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
