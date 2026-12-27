import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { addDays } from "../../shared/date.ts";
import { monthGrid, reviewDays } from "../../shared/reviewDays.ts";
import type { Snapshot } from "../../shared/types.ts";
import { Icon } from "./Icon.tsx";
import { dayLink, weekdays } from "./ReviewDates.tsx";
import { Ui, useText } from "./Ui.tsx";
import "./review-calendar.css";

export function ReviewCalendar({ snap, selected, close }: { snap: Snapshot; selected?: string; close: () => void }) {
  const text = useText();
  const navigate = useNavigate();
  const { days, dates } = useMemo(() => reviewDays(snap), [snap]);
  const current = snap.today.slice(0, 7);
  const earliest = dates[0] ?? snap.today;
  const first = (selected && selected < earliest ? selected : earliest).slice(0, 7);
  const [cursor, setCursor] = useState(selected && selected < snap.today ? selected : snap.today);
  const month = cursor.slice(0, 7);
  const grid = monthGrid(month);
  const months = [...new Set([...dates.map((d) => d.slice(0, 7)), month, current])].sort().reverse();
  const focus = useRef(false);
  const active = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (focus.current) active.current?.focus();
    focus.current = false;
  }, [cursor]);

  function change(value: string) {
    setCursor(value === current ? snap.today : dates.findLast((d) => d.startsWith(value)) ?? value + "-01");
  }

  function move(e: KeyboardEvent<HTMLButtonElement>, date: string) {
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!offset) return;
    e.preventDefault();
    const next = addDays(date, offset);
    if (next > snap.today || next.slice(0, 7) < first) return;
    focus.current = true;
    setCursor(next);
  }

  function choose(date: string) {
    close();
    navigate(dayLink(date));
  }

  return (
    <div className="review-calendar">
      <h2><Ui inline zh="选复习日期" en="Choose a date" vi="Chọn ngày ôn" /></h2>
      <div className="calendar-tools">
        <button type="button" aria-label={text("上个月", "Previous month", "Tháng trước")}
          disabled={month <= first} onClick={() => change(grid.previous)}><Icon name="previous" /></button>
        <select aria-label={text("跳到有资料的月份", "Jump to month", "Chọn tháng")} value={month}
          onChange={(e) => change(e.target.value)}>
          {months.map((m) => <option key={m} value={m}>{m.replace("-", " / ")}</option>)}
        </select>
        <button type="button" aria-label={text("下个月", "Next month", "Tháng sau")}
          disabled={month >= current} onClick={() => change(grid.next)}><Icon name="arrow" /></button>
      </div>
      <div className="calendar-week" aria-hidden="true">
        {weekdays.map((w) => <Ui key={w.zh} {...w} />)}
      </div>
      <div className="calendar-days" role="group" aria-label={month}>
        {grid.dates.map((date, i) => {
          if (!date.startsWith(month)) return null;
          const data = days.get(date);
          const label = data ? text(data.lessons.length + " 堂课，" + data.cards.size + " 句",
            data.lessons.length + " lessons, " + data.cards.size + " cards", data.lessons.length + " buổi, " + data.cards.size + " câu")
            : text("暂无资料", "No material", "Chưa có tài liệu");
          return (
            <button key={date} type="button" style={{ gridColumn: i % 7 + 1 }}
              ref={date === cursor ? active : undefined}
              disabled={date > snap.today} tabIndex={date === cursor ? 0 : -1}
              onFocus={() => setCursor(date)} onKeyDown={(e) => move(e, date)}
              aria-current={snap.today === date ? "date" : undefined}
              className={(data ? "available" : "") + (date === selected ? " selected" : "")}
              onClick={() => choose(date)}>
              <time dateTime={date}>{Number(date.slice(-2))}</time>
              <span className="sr-only"> · {date} · {label}</span>
            </button>
          );
        })}
      </div>
      <p className="calendar-key"><Ui inline zh="圆点表示有资料" en="Dots mark study days" vi="Ngày có chấm là có tài liệu" /></p>
      {!!dates.length && (
        <div className="calendar-recent">
          <span><Ui inline zh="最近有资料" en="Recent" vi="Gần đây" /></span>
          {dates.slice(-3).reverse().map((d) => (
            <button key={d} type="button" onClick={() => choose(d)}><time dateTime={d}>{d}</time></button>
          ))}
        </div>
      )}
    </div>
  );
}
