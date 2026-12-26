import { Ui, useText } from "./Ui.tsx";
import { useLayoutEffect, useRef, useState } from "react";
import type { Line } from "../../content/types.ts";
import { clockLabel, useCountdown } from "../useCountdown.ts";
import { Gloss } from "./Zh.tsx";

const rounds: { seconds: number; cue: Line }[] = [
  {
    seconds: 120,
    cue: {
      zh: "把今晚的故事讲完整。谁在场？发生了什么？后来呢？",
      en: "Tell the whole story. Who was there, what happened and how did it end?",
      vi: "Kể trọn câu chuyện tối nay. Có những ai, chuyện gì đã xảy ra và kết thúc ra sao?",
    },
  },
  {
    seconds: 90,
    cue: {
      zh: "还是这件事。省掉一个细节，用上刚改好的说法。",
      en: "Tell it again. Drop one detail and use a correction from tonight.",
      vi: "Kể lại chuyện đó. Bớt một chi tiết và dùng cách nói vừa sửa.",
    },
  },
  {
    seconds: 60,
    cue: {
      zh: "想象在给朋友留言。先说重点，再说结果。",
      en: "Imagine leaving a message for a friend. Lead with the main point, then the outcome.",
      vi: "Tưởng tượng bạn đang nhắn cho một người bạn. Nói ý chính trước rồi đến kết quả.",
    },
  },
];

/** 自愿复述。收起或离开纠错步骤就销毁计时器，不留录音或成绩。 */
export function Retell() {
  const [open, setOpen] = useState(false);
  return (
    <details className="retell" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        选做 · 同一件事讲三遍
        <Gloss line={{ en: "Optional · Tell one story three times", vi: "Tùy chọn · Kể một chuyện ba lần" }} />
      </summary>
      {open && <Story />}
    </details>
  );
}

function Story() {
  const [step, setStep] = useState(0);
  const round = rounds[step];
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    panel.current?.querySelector("button")?.focus();
  }, [step]);
  return (
    <div ref={panel}>
      <ol className="rounds">
        {rounds.map(({ seconds }, index) => (
          <li key={seconds} aria-current={index === step ? "step" : undefined}>
            {index < step ? "✓ " : ""}{clockLabel(seconds)}
          </li>
        ))}
      </ol>
      {round ? (
        <Round key={step} step={step} {...round} advance={() => setStep(step + 1)} />
      ) : (
        <>
          <p role="status">三遍都讲完了。哪一句说得更顺了？
            <Gloss line={{ en: "Three rounds done. What felt easier?", vi: "Xong ba lượt rồi. Bạn thấy câu nào trôi chảy hơn?" }} />
          </p>
          <button type="button" onClick={() => setStep(0)}><Ui zh="再来一组" en="Again" vi="Lặp lại" /></button>
        </>
      )}
    </div>
  );
}

function Round({ seconds, cue, step, advance }: {
  seconds: number; cue: Line; step: number; advance: () => void;
}) {
  const clock = useCountdown(seconds);
  const begin = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const over = clock.seconds === 0;
  const text = useText();
  const next = step === rounds.length - 1 ? text("讲完了", "Done", "Xong") : text("下一遍", "Next", "Lượt sau");
  return (
    <>
      <div role="status">
        <p id="retell-instruction">第 {step + 1} 遍 · {cue.zh}
          <Gloss line={{ en: "Round " + (step + 1) + " · " + cue.en, vi: "Lượt " + (step + 1) + " · " + cue.vi }} />
        </p>
        {over && (
          <p className="retell-end">时间到了。把这句话讲完就好。
            <Gloss line={{ en: "Time is up. Finish your sentence.", vi: "Hết giờ. Cứ nói hết câu nhé." }} />
          </p>
        )}
      </div>
      <span className="clock" role="timer" aria-label={text("这一遍剩余时间", "Time left", "Còn lại")}>{clockLabel(clock.seconds)}</span>
      <div className="row">
        <button ref={begin} type="button" className="primary" aria-describedby="retell-instruction" onClick={() => {
          if (over) return advance();
          setStarted(true);
          if (clock.running) clock.pause();
          else clock.start();
        }}>
          {over ? next : clock.running ? text("暂停", "Pause", "Tạm dừng") : started ? text("继续", "Resume", "Tiếp tục") : text("开始", "Start", "Bắt đầu")}
        </button>
        {started && (
          <>
            {!over && <button type="button" onClick={advance}>{next}</button>}
            <button type="button" className="link" onClick={() => { clock.reset(); setStarted(false); begin.current?.focus(); }}>
              {text("这遍重来", "Restart", "Làm lại")}
            </button>
          </>
        )}
      </div>
    </>
  );
}
