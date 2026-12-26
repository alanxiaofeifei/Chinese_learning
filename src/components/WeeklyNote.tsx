import { useState } from "react";
import { topicById } from "../../content/index.ts";
import { kindNames } from "../../content/statsCopy.ts";
import { weeklyNote, type Statistics } from "../../shared/stats.ts";
import type { Snapshot } from "../../shared/types.ts";

type Week = Statistics["weeks"][number];

/** 单独的一张卡，截图范围不带导航、操作按钮或原始错句。 */
function Card({ snap, week }: { snap: Snapshot; week: Week }) {
  const note = weeklyNote(snap, week);
  const [selection, select] = useState("");
  const chosen = note.choices.find((c) => c.zh === selection) ?? note.choices[0];
  const phrase = chosen && topicById.get(chosen.topicId)?.phrases.find((p) => p.zh === chosen.zh);
  return (
    <>
      <article className="week-note" aria-labelledby="week-note-title">
        <header>
          <p>{week.start} – {note.through}</p>
          <h3 id="week-note-title">一周小结 <span lang="en">Our week</span> <span lang="vi">Tuần của mình</span></h3>
          <strong>聊了 {week.nights} 晚 · {week.minutes} 分钟</strong>
          <p><span lang="en">{week.nights} {week.nights === 1 ? "night" : "nights"} · {week.minutes} min</span>　<span lang="vi">{week.nights} buổi · {week.minutes} phút</span></p>
        </header>
        {phrase && (
          <section>
            <h4>本周好句 <span lang="en">Phrase of the week</span> <span lang="vi">Câu hay trong tuần</span></h4>
            <strong>{phrase.zh}</strong>
            <p lang="en">{phrase.en}</p>
            <p lang="vi">{phrase.vi}</p>
          </section>
        )}
        {note.changed.length > 0 && (
          <section>
            <h4>这周满 30 天没再犯 <span lang="en">30 days clear</span> <span lang="vi">30 ngày không lặp lỗi</span></h4>
            <ul>{note.changed.slice(0, 3).map((m) => <li key={m.id}>{m.better}</li>)}</ul>
            {note.changed.length > 3 && (
              <details>
                <summary>还有 {note.changed.length - 3} 句 · More · Xem thêm</summary>
                <ul>{note.changed.slice(3).map((m) => <li key={m.id}>{m.better}</li>)}</ul>
              </details>
            )}
          </section>
        )}
        {note.focus.length > 0 && (
          <section>
            <h4>下周留意 <span lang="en">Next week</span> <span lang="vi">Tuần sau chú ý</span></h4>
            {note.focus.map(({ kind }) => (
              <p key={kind}>{kindNames[kind].zh} · <span lang="en">{kindNames[kind].en}</span> · <span lang="vi">{kindNames[kind].vi}</span></p>
            ))}
          </section>
        )}
        {!week.nights && !note.changed.length && (
          <section>这周还没有收工记录。<p lang="en">No completed sessions this week.</p><p lang="vi">Tuần này chưa ghi nhận buổi học nào kết thúc.</p></section>
        )}
        <footer>六点半开聊</footer>
      </article>
      {note.choices.length > 1 && (
        <label className="pick-phrase">
          截图前换一句 · <span lang="en">Choose a phrase</span> · <span lang="vi">Chọn câu khác</span>
          <select value={chosen?.zh} onChange={(e) => select(e.target.value)}>
            {note.choices.map(({ zh }) => <option key={zh}>{zh}</option>)}
          </select>
        </label>
      )}
      <p className="muted share-reminder">
        截图前请确认没有隐私信息。
        <span lang="en"> Check for private details before sharing.</span>
        <span lang="vi"> Kiểm tra thông tin riêng tư trước khi chia sẻ.</span>
      </p>
    </>
  );
}

export function WeeklyNote({ snap, weeks }: { snap: Snapshot; weeks: Week[] }) {
  const [selected, select] = useState("");
  const [open, setOpen] = useState(false);
  const week = weeks.find((w) => w.start === selected) ?? weeks.at(-1)!;
  return (
    <details className="week-share" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary id="weekly-summary">一周小结 · <span lang="en">Weekly card</span> · <span lang="vi">Tổng kết tuần</span></summary>
      <div>
        <label>
          选一周 · <span lang="en">Week</span> · <span lang="vi">Chọn tuần</span>
          <select value={week.start} onChange={(e) => select(e.target.value)}>
            {weeks.toReversed().map((w) => <option key={w.start} value={w.start}>{w.start} – {w.end}</option>)}
          </select>
        </label>
        {open && <Card key={week.start} snap={snap} week={week} />}
      </div>
    </details>
  );
}
