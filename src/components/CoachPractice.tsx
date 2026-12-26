import { Ui, useText } from "./Ui.tsx";
import { Examples } from "./Examples.tsx";
import { useRef, useState } from "react";
import { Blackboard } from "./Blackboard.tsx";
import { STEPS } from "../lessonDraft.ts";
import { Icon } from "./Icon.tsx";
import { SceneArt } from "./SceneArt.tsx";

const practice = [
  { image: "what-to-eat", title: "先让她自己说", en: "Let the learner try first", vi: "Để học viên nói trước", tip: "视频接通后，共享网站。请她把原话换个说法，再点「看答案」。没有到期的句子就直接开聊。",
    ask: "Share this tab on your call. Let the learner rephrase the sentence, then reveal it. Skip ahead if there is nothing due.", suggest: "Chia sẻ thẻ này khi gọi video. Để học viên tự sửa rồi mới xem đáp án. Nếu không có câu cần ôn, bắt đầu trò chuyện." },
  { image: "how-was-today", title: "照着问，听她多说", en: "Ask and listen", vi: "Hỏi và lắng nghe", tip: "你问「今天忙不忙？」她说「总算下班了！」听到她自然用上这句，就勾一下。",
    ask: "Ask about a busy day. Tick the phrase when you hear it in the reply.", suggest: "Hỏi xem hôm nay có bận không. Đánh dấu câu mẫu khi nghe học viên dùng câu đó." },
  { image: "notebook", title: "先记下来，聊完再改", en: "Note it now, correct it later", vi: "Ghi trước, sửa sau", tip: "听到不自然的说法，在「记错句」里填原话和改法。到了纠错这一步，挑最要紧的几句，请她换个场景说一遍。",
    ask: "Note what you heard and a more natural version. Later, choose a few and try them in a new situation.", suggest: "Ghi lại câu gốc và cách nói tự nhiên hơn. Sau đó chọn vài câu để luyện trong tình huống khác." },
  { image: "conversation", title: "给一句具体的反馈", en: "Give specific feedback", vi: "Nhận xét cụ thể", tip: "说一个进步，留一个下次要练的地方。最多挑三句明天复习，点「收工，看星星」就结束了。",
    ask: "Mention a win and a next step. Pick up to three phrases for tomorrow, then finish.", suggest: "Nêu một tiến bộ và một điều cần luyện. Chọn tối đa ba câu để ôn ngày mai rồi kết thúc." },
];

// 试带只用这几句示例，和在上课的场次、草稿、复习队列完全分开。
export function Walkthrough({ onClose }: { onClose: () => void }) {
  const text = useText();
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
      <div className="practice-inner" ref={panel} tabIndex={-1} role="group" aria-label={done ? text("试带完成", "Practice finished", "Đã dạy thử xong") : text(item.title, item.en, item.vi)}>
        <p className="kicker"><Ui zh="教练试带 · 不会保存到课堂" en="Practice only · Not saved" vi="Dạy thử · Không lưu vào buổi học" /></p>
        {done ? (
          <>
            <h2><Ui zh="试带完成，可以开聊了" en="Ready to start" vi="Sẵn sàng bắt đầu" /></h2>
            <p><Ui zh="正式上课时，点首页的「开聊」或「继续」。随时可以点上方的四个步骤来回切换。" en="Start or resume on the home page. Use the four tabs to switch steps." vi="Bắt đầu hoặc tiếp tục từ trang chủ. Chuyển bước bằng bốn thẻ phía trên." /></p>
            <button className="primary" type="button" onClick={onClose}><Ui zh="知道了，回到网站" en="Back to site" vi="Quay lại trang" /></button>
          </>
        ) : (
          <>
            <div className="practice-steps">
              {STEPS.map((step, i) => (
                <button key={step.key} type="button" aria-current={i === index ? "step" : undefined} onClick={() => move(i)}>
                  <Ui zh={`${i + 1} ${step.name}`} en={step.en} vi={step.vi} />
                </button>
              ))}
            </div>
            <h2><Ui zh={item.title} en={item.en} vi={item.vi} /></h2>
            <p><Ui zh={item.tip} en={item.ask} vi={item.suggest} /></p>
            <div className="practice-sample">
              {index === 0 && (
                <>
                  <p><Ui inline zh="她说" en="Original" vi="Câu gốc" />　我吃饭在家。</p>
                  {answer ? <p role="status"><strong>我在家吃饭。</strong> <Ui zh="说得顺就评「脱口而出」。" en="Choose the best rating for a fluent answer." vi="Nếu nói trôi chảy, hãy chọn mức cao nhất." /></p>
                    : <button type="button" onClick={() => setAnswer(true)}><Ui zh="看答案" en="Show answer" vi="Xem đáp án" /></button>}
                </>
              )}
              {index === 1 && (
                <>
                  <Blackboard text={board} trial={setBoard} />
                  <label><input type="checkbox" checked={used} onChange={(event) => setUsed(event.target.checked)} /> <Ui zh="总算下班了！" en="Finally off work!" vi="Cuối cùng cũng tan làm rồi!" /></label>
                  {used && <p role="status"><Ui zh="已勾 1 句。接着问「今天忙什么呢？」" en="One phrase used. Ask what kept them busy." vi="Đã dùng một câu. Hỏi tiếp xem hôm nay bận việc gì." /></p>}
                </>
              )}
              {index === 2 && (
                <>
                  <p><Ui inline zh="原话" en="Original" vi="Câu gốc" />　我回家六点。</p>
                  <p><Ui inline zh="改成" en="Correction" vi="Câu đã sửa" />　我六点回家。</p>
                  {saved ? <p role="status"><Ui zh="练习里已记下。换成「我七点出门」，再说一遍。" en="Saved here for practice. Try saying you leave at seven." vi="Đã ghi trong phần thử. Hãy thử nói bạn ra khỏi nhà lúc bảy giờ." /></p>
                    : <button type="button" onClick={() => setSaved(true)}><Ui zh="试着记下来" en="Try adding a note" vi="Thử ghi lại" /></button>}
                </>
              )}
              {index === 3 && (
                <>
                  <label><Ui inline zh="试写反馈" en="Try feedback" vi="Thử viết nhận xét" />
                    <textarea rows={2} maxLength={300} value={feedback} onChange={(event) => setFeedback(event.target.value)}
                      placeholder="下次试试“吃谷”。" />
                  </label>
                  <p className="muted"><Ui zh="试写「吃谷」或「我六点下班」，看看学员会看到的例句。学员可以另点「问 AI」。试带不调用 AI。" en="Try 吃谷 or 我六点下班 to preview examples. Only learners can ask AI after class." vi="Thử nhập 吃谷 hoặc 我六点下班 để xem câu mẫu. Chỉ học viên mới có thể hỏi AI khi ôn bài." /></p>
                  <Examples text={feedback.trim() || "“总算”用得好。"} topicId="how-was-today" />
                </>
              )}
            </div>
            <div className="practice-actions">
              <span className="muted">{index + 1} / {STEPS.length}</span>
              {index < practice.length - 1
                ? <button className="primary" type="button" onClick={() => move(index + 1)}><Ui zh={"下一步，" + STEPS[index + 1]!.name} en={"Next · " + STEPS[index + 1]!.en}
                    vi={"Tiếp · " + STEPS[index + 1]!.vi} /><Icon name="arrow" /></button>
                : <button className="primary" type="button" onClick={() => { setDone(true); move(index); }}><Ui zh="结束试带" en="Finish practice" vi="Kết thúc dạy thử" /></button>}
            </div>
          </>
        )}
      </div>
    </>
  );
}
