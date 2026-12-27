import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { topicById } from "../../content/index.ts";
import { kindNames } from "../../content/statsCopy.ts";
import type { Line } from "../../content/types.ts";
import { reviewDays, type PracticeNote, type Reason } from "../../shared/reviewDays.ts";
import type { Session, Snapshot } from "../../shared/types.ts";
import { useDisplay } from "../display.tsx";
import { SavedBoard } from "./Blackboard.tsx";
import { Examples } from "./Examples.tsx";
import { Icon } from "./Icon.tsx";
import { dayLink } from "./ReviewDates.tsx";
import { RecallCard } from "./ReviewDeck.tsx";
import { SceneArt } from "./SceneArt.tsx";
import { Ui } from "./Ui.tsx";
import "./day-review.css";

const reasons: Record<Reason, Line> = {
  correction: { zh: "这天记的", en: "New that day", vi: "Ghi hôm đó" },
  repeat: { zh: "这天又犯的", en: "Came up again", vi: "Lại mắc lỗi hôm đó" },
  phrase: { zh: "这天选的", en: "Picked that day", vi: "Chọn hôm đó" },
  due: { zh: "这天到期，待复习", en: "Due that day, still pending", vi: "Đến hạn hôm đó, chưa ôn" },
  late: { zh: "这天到期，后来补过", en: "Due then, reviewed later", vi: "Đến hạn hôm đó, đã ôn bù" },
  reviewed: { zh: "这天练过的", en: "Reviewed that day", vi: "Đã ôn hôm đó" },
};

export function DayReview({ snap, date }: { snap: Snapshot; date: string }) {
  const { days, dates } = useMemo(() => reviewDays(snap), [snap]);
  const data = days.get(date);
  const older = dates.findLast((d) => d < date);
  const newer = dates.find((d) => d > date);
  const cards = data ? [...data.cards.values()] : [];
  return (
    <div className="day-review">
      <div className="day-switch">
        {older ? (
          <Link to={dayLink(older)} className="day-older">
            <Icon name="previous" />
            <span><Ui zh="更早" en="Earlier" vi="Trước" /><time dateTime={older}>{older.slice(5).replace("-", "/")}</time></span>
          </Link>
        ) : <span />}
        <h2 tabIndex={-1} id={"day-" + date}><time dateTime={date}>{date}</time></h2>
        {newer && (
          <Link to={dayLink(newer)} className="day-newer">
            <span><Ui zh="更晚" en="Later" vi="Sau" /><time dateTime={newer}>{newer.slice(5).replace("-", "/")}</time></span>
            <Icon name="arrow" />
          </Link>
        )}
      </div>
      {!data && (
        <div className="no-day" role="status">
          <Icon name="calendar" />
          <p><Ui zh="这天还没有复习资料。" en="No study material for this date yet." vi="Ngày này chưa có tài liệu ôn tập." /></p>
          {older && <Link className="button" to={dayLink(older)}>
            <Ui zh={"去练 " + older} en={"Practice · " + older} vi={"Ôn ngày " + older} />
          </Link>}
        </div>
      )}
      <div className={cards.length && data?.lessons.length ? "day-columns" : ""}>
        {cards.length > 0 && <Practice cards={cards} newer={newer} />}
        {!!data?.lessons.length && (
          <section className="day-recaps">
            <h3><Ui inline zh={"这天的课 · " + data.lessons.length} en="Lessons" vi="Buổi học" /></h3>
            {data.lessons.map((s) => <Lesson key={s.id} lesson={s} learner={snap.role === "learner"} />)}
          </section>
        )}
      </div>
      <div className="day-return">
        <Link to="/mistakes"><Icon name="previous" /><Ui inline zh="回到今日复习" en="Today’s reviews" vi="Ôn hôm nay" /></Link>
        <Link to="/mistakes#all-notes"><Ui inline zh="全部错句" en="All notes" vi="Tất cả câu sai" /></Link>
      </div>
    </div>
  );
}

function Lesson({ lesson, learner }: { lesson: Session; learner: boolean }) {
  const topic = topicById.get(lesson.topicId);
  const [board, open] = useState(false);
  return (
    <article className="day-lesson">
      <Link to={"/session/" + lesson.id}>
        {topic && <SceneArt id={topic.id} small />}
        <span>
          {topic && <strong><Ui {...topic.title} /></strong>}
          <Ui inline zh="回看整堂课" en="Full recap" vi="Xem lại buổi học" />
        </span>
        <Icon name="arrow" />
      </Link>
      {lesson.hasBoard && (
        <details onToggle={(e) => open(e.currentTarget.open)}>
          <summary><Ui inline zh="课堂黑板" en="Blackboard" vi="Bảng lớp" /></summary>
          {board && <SavedBoard id={lesson.id} anchor={"board-" + lesson.id} practiceTopic={learner ? topic?.id : undefined} />}
        </details>
      )}
      {lesson.feedback && (
        <details>
          <summary><Ui inline zh="教练的反馈" en="Feedback" vi="Nhận xét" /></summary>
          <blockquote>{lesson.feedback}</blockquote>
          {learner && <Examples defer text={lesson.feedback} topicId={lesson.topicId} takeaways={lesson.takeaways} />}
        </details>
      )}
    </article>
  );
}

function Practice({ cards, newer }: { cards: PracticeNote[]; newer?: string }) {
  const { display } = useDisplay();
  // 同伴新增或修改记录时按编号留在这张卡。只存编号，已删的文字不留在练习里。
  const [selection, select] = useState({ id: cards[0]!.note.id, turn: 0 });
  const index = Math.max(0, cards.findIndex((c) => c.note.id === selection.id));
  const { note, reason } = cards[index]!;
  const last = index + 1 === cards.length;
  const stack = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!selection.turn) return;
    stack.current?.querySelector<HTMLButtonElement>(".review-start")?.focus({ preventScroll: true });
    stack.current?.scrollIntoView({ block: "nearest" });
  }, [selection.turn]);
  function go(id: string) {
    select({ id, turn: selection.turn + 1 });
  }
  return (
    <section className="day-practice">
      <div className="practice-heading">
        <h3><Ui inline zh="自由加练" en="Extra practice" vi="Luyện thêm" /></h3>
        <span role="status">{index + 1} / {cards.length}</span>
      </div>
      <p className="muted"><Ui inline zh="不记分，不影响今日复习。" en="No ratings or schedule changes." vi="Không chấm điểm hay đổi lịch ôn." /></p>
      {cards.length > 1 && (
        <label className="pick-card">
          <Ui zh="选句" en="Card" vi="Chọn câu" />
          <select value={note.id} onChange={(e) => go(e.target.value)}>
            {cards.map(({ note: m }, i) => {
              const phrase = m.targetTopicId && topicById.get(m.targetTopicId)?.phrases.find((p) => p.zh === m.better);
              const cue = phrase ? (display.vi || !display.en ? phrase.vi : phrase.en) : m.said;
              return <option key={m.id} value={m.id}>{i + 1} · {cue}</option>;
            })}
          </select>
        </label>
      )}
      <div className="review-stack" ref={stack}>
        <RecallCard key={note.id + "-" + selection.turn} mistake={note} header={
          <p className="muted">
            <Ui inline {...reasons[reason]} /> · {note.targetTopicId
              ? <Ui inline zh="目标句" en="Target phrase" vi="Câu mẫu" />
              : <Ui inline {...kindNames[note.kind]} />}
          </p>
        } />
      </div>
      <div className="day-actions">
        {cards.length > 1 && <button type="button" disabled={!index} onClick={() => go(cards[index - 1]!.note.id)}>
          <Icon name="previous" /><Ui zh="上一句" en="Previous" vi="Câu trước" />
        </button>}
        <button type="button" onClick={() => go(cards[last ? 0 : index + 1]!.note.id)}>
          {last ? <><Icon name="repeat" /><Ui zh="再练一遍" en="Again" vi="Luyện lại" /></>
            : <><Ui zh="下一句" en="Next" vi="Câu sau" /><Icon name="arrow" /></>}
        </button>
      </div>
      {last && newer && (
        <Link className="day-continue button" to={dayLink(newer)}>
          <Ui inline zh="接着练" en="Continue" vi="Ôn tiếp" />
          <time dateTime={newer}>{newer}</time>
          <Icon name="arrow" />
        </Link>
      )}
    </section>
  );
}
