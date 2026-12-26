import { useText } from "./Ui.tsx";
import { useState } from "react";
import { monthlySlot } from "../../shared/voice.ts";
import type { Snapshot } from "../../shared/types.ts";
import { Voice } from "./Voice.tsx";
import { Gloss, Zh } from "./Zh.tsx";

const prompt = {
  zh: "说说最近让你印象最深的一件事。当时发生了什么？你怎么做的？现在回头看呢？",
  en: "What stood out to you recently? What happened, what did you do and how do you see it now?",
  vi: "Gần đây, việc gì khiến bạn nhớ nhất? Chuyện gì đã xảy ra, bạn đã làm gì và bây giờ bạn nghĩ sao?",
};
const label = { zh: "每月独白", en: "Monthly story", vi: "Chuyện kể hằng tháng" };

export function MonthlyVoice({ snap }: { snap: Snapshot }) {
  const text = useText();
  const [choice, setChoice] = useState("");
  const month = snap.today.slice(0, 7);
  const current = monthlySlot(month);
  const earlier = (snap.recordings ?? []).filter((r) => r.slot.startsWith("monthly/") && r.slot < current)
    .map((r) => r.slot.slice("monthly/".length)).sort().reverse();
  const selected = earlier.includes(choice) ? choice : earlier[0];
  const recorded = snap.recordings?.some((r) => r.slot === current);
  return (
    <section className="monthly-voice" aria-labelledby="monthly-title">
      <h2 id="monthly-title" tabIndex={-1}>每月两分钟 · 同一个话题
        <Gloss line={{ en: "Two minutes a month, same prompt", vi: "Mỗi tháng hai phút, cùng một chủ đề" }} />
      </h2>
      <p className="lead"><Zh>{prompt.zh}</Zh></p>
      <Gloss line={prompt} />
      <div className="recording-pair" onPlayCapture={(event) => {
        // 两段交替听，保留另一段的位置，避免两个人声叠在一起。
        event.currentTarget.querySelectorAll("audio").forEach((audio) => {
          if (audio !== event.target) audio.pause();
        });
      }}>
        <section aria-labelledby="current-month">
          <h3 id="current-month">{month} · {text("这次", "Now", "Lần này")}</h3>
          {snap.role === "coach" && !recorded && <p className="muted">学员在这里录好、保存后，两个人都可以听。</p>}
          <Voice label={label} reference={"每月练习题 · " + prompt.zh} slot={current} owner="learner" seconds={120} />
        </section>
        <section aria-labelledby="old-month">
          <h3 id="old-month">{text("以前", "Earlier", "Trước đây")}</h3>
          {!selected ? (
            <p className="muted">从第一次录音开始，下个月就能在这里对比。
              <Gloss line={{ en: "Once you save a story, you can compare it here next month.",
                vi: "Sau khi lưu lần đầu, tháng sau bạn có thể nghe lại ở đây để so sánh." }} />
            </p>
          ) : (
            <>
              <select value={selected} onChange={(event) => setChoice(event.target.value)}
                aria-label={text("选择对比月份", "Compare with", "Chọn tháng để so sánh")}>
                {earlier.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              <Voice label={label} reference={"每月练习题 · " + prompt.zh} slot={monthlySlot(selected)} owner="learner" seconds={120} canRecord={false} />
            </>
          )}
        </section>
      </div>
    </section>
  );
}
