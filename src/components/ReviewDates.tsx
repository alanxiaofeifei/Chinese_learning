import { Suspense, useState } from "react";
import { Link } from "react-router";
import type { Snapshot } from "../../shared/types.ts";
import type { weekProgress } from "../../shared/rewards.ts";
import { lazyPage } from "../lazyPage.tsx";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Ui, useText } from "./Ui.tsx";

const Calendar = lazyPage(() => import("./ReviewCalendar.tsx").then((m) => m.ReviewCalendar));

export const weekdays = ["一", "二", "三", "四", "五", "六", "日"].map((zh, i) => ({
  zh, en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"][i]!, vi: i < 6 ? "T" + (i + 2) : "CN",
}));

// 只让浏览器记住选的是哪天，片段不会随页面请求发给服务器。
export const dayLink = (date: string) => "/mistakes#day-" + date;

export function ReviewDates({ snap, selected }: { snap: Snapshot; selected?: string }) {
  const [open, setOpen] = useState(false);
  const text = useText();
  return (
    <>
      <button id="review-dates" className="pick-date" type="button" aria-haspopup="dialog"
        onClick={(event) => { event.currentTarget.focus(); setOpen(true); }}>
        <Icon name="calendar" />
        {selected ? <Ui zh="换日期" en="Change date" vi="Đổi ngày" /> : <Ui zh="按日期复习" en="By date" vi="Ôn theo ngày" />}
      </button>
      {open && (
        <Overlay className="date-dialog" label={text("选复习日期", "Choose a date", "Chọn ngày ôn")} onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="panel-notice" role="status"><Ui zh="正在打开日历…" en="Loading…" vi="Đang mở lịch…" /></p>}>
            <Calendar snap={snap} selected={selected} close={() => setOpen(false)} />
          </Suspense>
        </Overlay>
      )}
    </>
  );
}

export function WeekLinks({ week, today }: { week: ReturnType<typeof weekProgress>; today: string }) {
  const text = useText();
  return (
    <ol className="week">
      {week.days.map(({ date, done }, i) => {
        const weekday = weekdays[i]!;
        const status = done ? text("聊了", "Lesson completed", "Đã học") : text("没聊", "No completed lesson", "Chưa học");
        return (
          <li key={date} className={`${done ? "on" : ""}${date === today ? " today" : ""}`}>
            <Link to={dayLink(date)} aria-current={date === today ? "date" : undefined}>
              <Ui {...weekday} />
              <time dateTime={date}>{date.slice(-2)}</time>
              <span className="sr-only">{date} · {text("星期" + weekday.zh + "，复习", "Review", "Ôn tập")} · {status}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
