import { Examples } from "./Examples.tsx";
import { useRef, useState } from "react";
import { Blackboard } from "./Blackboard.tsx";
import { STEPS } from "../lessonDraft.ts";
import { Icon } from "./Icon.tsx";
import { SceneArt } from "./SceneArt.tsx";

const practice = [
  { image: "what-to-eat", title: "先让她自己说", tip: "视频接通后，共享网站。请她把原话换个说法，再点「看答案」。没有到期的句子就直接开聊。" },
  { image: "how-was-today", title: "照着问，听她多说", tip: "你问「今天忙不忙？」她说「总算下班了！」听到她自然用上这句，就勾一下。" },
  { image: "notebook", title: "先记下来，聊完再改", tip: "听到不自然的说法，在「记错句」里填原话和改法。到了纠错这一步，挑最要紧的几句，请她换个场景说一遍。" },
  { image: "conversation", title: "给一句具体的反馈", tip: "说一个进步，留一个下次要练的地方。最多挑三句明天复习，点「收工，看星星」就结束了。" },
];

// 试带只用这几句示例，和在上课的场次、草稿、复习队列完全分开。
export function Walkthrough({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(false);
  const [used, setUsed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [board, setBoard] = useState("");
  const [feedback, setFeedback] = useState("");
  const [done, setDone] = useState(false);
  const item = practice[index]!;
  const panel = useRef<HTMLDivElement>(null);

  function move(step: number) {
    setIndex(step);
    panel.current?.closest("dialog")?.scrollTo(0, 0);
    panel.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="practice-cover"><SceneArt id={item.image} /></div>
      <div className="practice-inner" ref={panel} tabIndex={-1} role="group" aria-label={done ? "试带完成" : item.title}>
        <p className="kicker">教练试带 · 不会保存到课堂</p>
        {done ? (
          <>
            <h2>试带完成，可以开聊了</h2>
            <p>正式上课时，点首页的「开聊」或「继续」。随时可以点上方的四个步骤来回切换。</p>
            <button className="primary" type="button" onClick={onClose}>知道了，回到网站</button>
          </>
        ) : (
          <>
            <div className="practice-steps">
              {STEPS.map((step, i) => (
                <button key={step.key} type="button" aria-current={i === index ? "step" : undefined} onClick={() => move(i)}>
                  {i + 1} {step.name}
                </button>
              ))}
            </div>
            <h2>{item.title}</h2>
            <p>{item.tip}</p>
            <div className="practice-sample">
              {index === 0 && (
                <>
                  <p>她说　我吃饭在家。</p>
                  {answer ? <p role="status"><strong>我在家吃饭。</strong> 说得顺就评「脱口而出」。</p>
                    : <button type="button" onClick={() => setAnswer(true)}>看答案</button>}
                </>
              )}
              {index === 1 && (
                <>
                  <Blackboard text={board} trial={setBoard} />
                  <label><input type="checkbox" checked={used} onChange={(event) => setUsed(event.target.checked)} /> 总算下班了！</label>
                  {used && <p role="status">已勾 1 句。接着问「今天忙什么呢？」</p>}
                </>
              )}
              {index === 2 && (
                <>
                  <p>原话　我回家六点。</p>
                  <p>改成　我六点回家。</p>
                  {saved ? <p role="status">练习里已记下。换成「我七点出门」，再说一遍。</p>
                    : <button type="button" onClick={() => setSaved(true)}>试着记下来</button>}
                </>
              )}
              {index === 3 && (
                <>
                  <label>试写反馈
                    <textarea rows={2} maxLength={300} value={feedback} onChange={(event) => setFeedback(event.target.value)}
                      placeholder="“总算”用得好。下次把时间放在动作前面。" />
                  </label>
                  <p className="muted">试写“我六点下班”。学员复习时还能在例句旁点「问 AI」。试带不调用 AI。</p>
                  <Examples text={feedback.trim() || "“总算”用得好。"} topicId="how-was-today" />
                </>
              )}
            </div>
            <div className="practice-actions">
              <span className="muted">{index + 1} / {STEPS.length}</span>
              {index < practice.length - 1
                ? <button className="primary" type="button" onClick={() => move(index + 1)}>下一步，{STEPS[index + 1]!.name}<Icon name="arrow" /></button>
                : <button className="primary" type="button" onClick={() => { setDone(true); move(index); }}>结束试带</button>}
            </div>
          </>
        )}
      </div>
    </>
  );
}
