import { Ui, useText } from "./Ui.tsx";
import { NoteAudio } from "./ExampleAudio.tsx";
import { useLayoutEffect, useRef, useState } from "react";
import { variations } from "../../content/drillCopy.ts";
import { kindNames } from "../../content/statsCopy.ts";
import { drillPlan, DRILL_SECONDS, fillBlank } from "../../shared/drill.ts";
import type { Mistake, Snapshot } from "../../shared/types.ts";
import { clockLabel, useCountdown } from "../useCountdown.ts";
import { FlagMistake } from "./FlagLine.tsx";
import { Gloss, Zh } from "./Zh.tsx";

export function Drill({ snap }: { snap: Snapshot }) {
  // 另一端记下新句子或改了评分，别把正在练的题换走。只记编号，原话删掉就不再显示。
  const [selected, select] = useState<string[]>([]);
  const plan = drillPlan(snap);
  if (!plan) return null;
  const previous = selected.map((id) => snap.mistakes.find((m) => m.id === id)).filter((m) => !!m);
  const examples = previous.length === 2 ? previous : plan.examples;
  return <Practice examples={examples} recent={plan.recent} open={previous.length === 2} select={select} />;
}

function Practice({ examples, recent, open, select }: {
  examples: Mistake[]; recent: boolean; open: boolean; select: (ids: string[]) => void;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const kinds = [...new Set(examples.map((m) => m.kind))].map((k) => kindNames[k]);
  useLayoutEffect(() => {
    if (open) heading.current?.focus();
  }, [open]);

  function toggle() {
    if (open) {
      select([]);
      trigger.current?.focus();
    } else {
      select(examples.map((m) => m.id));
    }
  }

  return (
    <section className="drill" aria-labelledby="drill-name">
      <div className="drill-top">
        <div>
          <h2 tabIndex={-1} ref={heading} id="drill-name">
            专项小练 · 5 分钟
            <Gloss line={{ en: "5-minute speaking drill", vi: "Luyện nói 5 phút" }} />
          </h2>
          {!open && (
            <p className="muted">
              {recent ? "近四周常见" : "从错句本选练"} · {kinds.map((k) => k.zh).join("、")}
              <Gloss line={{
                en: (recent ? "Frequent in 4 weeks" : "From your notes") + " · " + kinds.map((k) => k.en).join(", "),
                vi: (recent ? "Hay gặp trong 4 tuần" : "Từ sổ câu sai") + " · " + kinds.map((k) => k.vi).join(", "),
              }} />
            </p>
          )}
        </div>
        <button ref={trigger} type="button" onClick={toggle} aria-expanded={open}>
          {open ? <Ui zh="收起" en="Close" vi="Đóng" /> : <Ui zh="开始" en="Start" vi="Bắt đầu" />}
        </button>
      </div>
      {open && <Rounds examples={examples} />}
    </section>
  );
}

function Rounds({ examples }: { examples: Mistake[] }) {
  const text = useText();
  const clock = useCountdown(DRILL_SECONDS, true);
  const phase = clock.seconds > 180 ? 0 : clock.seconds > 60 ? 1 : clock.seconds > 0 ? 2 : 3;
  const current = examples[phase];
  return (
    <div className="drill-body">
      {phase < 3 && (
        <div className="drill-top">
          <span className="clock" role="timer" aria-label={text("小练剩余时间", "Time left", "Còn lại")}>{clockLabel(clock.seconds)}</span>
          <button type="button" onClick={clock.running ? clock.pause : clock.start}>
            {clock.running ? <Ui zh="暂停" en="Pause" vi="Tạm dừng" /> : <Ui zh="继续" en="Resume" vi="Tiếp tục" />}
          </button>
        </div>
      )}
      <div role="status">
        {current ? (
          <p><strong>{phase + 1} / 3 · {kindNames[current.kind].zh}</strong> · 两分钟，补全后大声说。
            <Gloss line={{ en: kindNames[current.kind].en + " · 2 min. Fill the gap aloud.",
              vi: kindNames[current.kind].vi + " · 2 phút. Điền chỗ trống và nói to." }} />
          </p>
        ) : phase === 2 ? (
          <p><strong>3 / 3</strong> · 最后一分钟，用两句改法讲一件自己的事。
            <Gloss line={{ en: "One last minute. Tell a story using both corrections.",
              vi: "Phút cuối, hãy dùng cả hai cách sửa để kể chuyện của bạn." }} />
          </p>
        ) : (
          <p>五分钟到了。把这句话说完就好。
            <Gloss line={{ en: "Five minutes are up. Finish your sentence.",
              vi: "Hết 5 phút rồi. Nói hết câu này là được nhé." }} />
          </p>
        )}
      </div>
      {current ? <Exercise key={current.id} note={current} /> : phase === 2 && examples.map((m) => (
        <div key={m.id}>
          <p className="muted">{kindNames[m.kind].zh} · <s>{m.said}</s></p>
          <p className="drill-gap">{fillBlank(m.said, m.better)}</p>
        </div>
      ))}
    </div>
  );
}

function Exercise({ note }: { note: Mistake }) {
  const [shown, setShown] = useState(false);
  const cue = variations[note.kind];
  return (
    <>
      <p className="muted drill-original"><Ui inline zh="原话" en="Original" vi="Câu gốc" /> <s>{note.said}</s></p>
      <p className="drill-gap">{fillBlank(note.said, note.better)}</p>
      <details onToggle={(event) => setShown(event.currentTarget.open)}>
        <summary><Ui inline zh="对照改法" en="Check" vi="Xem cách sửa" /></summary>
        <p className="better"><Zh>{note.better}</Zh></p>
        <FlagMistake mistake={note} />
        {shown && <NoteAudio note={note} />}
        {note.note && <p className="note">{note.note}</p>}
      </details>
      <p>{cue.zh}<Gloss line={cue} /></p>
    </>
  );
}
