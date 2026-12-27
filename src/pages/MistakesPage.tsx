import { ShadowLink } from "../components/ShadowLink.tsx";
import { ListeningButton } from "../components/ListeningButton.tsx";
import { Ui } from "../components/Ui.tsx";
import { dayFromHash } from "../../shared/reviewDays.ts";
import { ReviewDates } from "../components/ReviewDates.tsx";
import { DayReview } from "../components/DayReview.tsx";
import { Link, useLocation } from "react-router";
import { useState } from "react";
import { topicById } from "../../content/index.ts";
import { retention } from "../../content/retention.ts";
import { SEARCH_THRESHOLD } from "../../shared/search.ts";
import { talkTime } from "../../shared/stats.ts";
import { Gloss } from "../components/Zh.tsx";
import { isDue, MASTERED } from "../../shared/review.ts";
import type { Snapshot } from "../../shared/types.ts";
import { Notebook } from "../components/Notebook.tsx";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { Drill } from "../components/Drill.tsx";
import { SceneArt } from "../components/SceneArt.tsx";
import { ReviewDeck } from "../components/ReviewDeck.tsx";

export function MistakesPage({ snap }: { snap: Snapshot }) {
  const date = dayFromHash(useLocation().hash);

  return (
    <>
      <div className="notebook-cover">
        <SceneArt id="notebook" small />
        <div>
          <h1>错句本</h1>
          <Gloss line={{ en: "Review notebook", vi: "Sổ ôn tập" }} />
          {!date && snap.mistakes.length === 0 && (
            <p>上课记下的错句和选中的目标句，都会在这里等你复习。
              <Gloss line={{
                en: "Your corrections and selected phrases will appear here for review.",
                vi: "Các câu đã sửa và câu mẫu đã chọn sẽ xuất hiện ở đây để bạn ôn lại.",
              }} />
            </p>
          )}
        </div>
        <div className="notebook-dates">
          {date && <Link className="button" to="/mistakes"><Ui zh="今日复习" en="Today" vi="Ôn hôm nay" /></Link>}
          <ReviewDates snap={snap} selected={date} />
        </div>
      </div>
      {date ? <DayReview key={date} date={date} snap={snap} /> : <DefaultReview snap={snap} />}
    </>
  );
}

function DefaultReview({ snap }: { snap: Snapshot }) {
  const due = snap.mistakes.filter((m) => isDue(m.dueOn, snap.today)).length;
  const { minutes } = talkTime(snap.sessions.filter((s) => s.finishedAt));
  const mastered = snap.mistakes.filter((m) => m.box >= MASTERED).length;
  return (
    <>
      <ReviewDeck />
      <BoardHistory snap={snap} />
      <Drill snap={snap} />
      <div className="row"><ListeningButton /> <ShadowLink /></div>

      <h2 id="all-notes" tabIndex={-1}>
        全部 {snap.mistakes.length} 句，已掌握 {mastered} 句
        <Gloss line={{
          en: snap.mistakes.length + " in total · " + mastered + " mastered",
          vi: "Tổng cộng " + snap.mistakes.length + " câu · Đã nắm vững " + mastered + " câu",
        }} />
      </h2>
      <p className="muted review-summary">累计聊了 {minutes} 分钟。{due > 0 && "要复习的错句暂时收起，以免看到答案。"}
        <Gloss line={{
          en: minutes + " min in all." + (due ? " Due notes are hidden until you choose to see them." : ""),
          vi: "Tổng cộng " + minutes + " phút." + (due ? " Các câu đến hạn ôn được ẩn để bạn không nhìn thấy đáp án." : ""),
        }} />
      </p>
      <Notebook key={snap.mistakes.length >= SEARCH_THRESHOLD ? "search" : "browse"} snap={snap} />

      {snap.role === "coach" && (
        <section className="quick-note">
          <p className="muted">删除会立即清空文字，保留复习历史。{retention}</p>
          <h2><Ui inline zh="记一句新的" en="Add a correction" vi="Ghi câu cần sửa" /></h2>
          <MistakeForm />
        </section>
      )}
    </>
  );
}

function BoardHistory({ snap }: { snap: Snapshot }) {
  const [count, show] = useState(6);
  const lessons = snap.sessions.filter((s) => s.finishedAt && s.hasBoard);
  if (!lessons.length) return null;
  return (
    <section className="board-history">
      <h2>课堂黑板<Gloss line={{ en: "Blackboards by lesson", vi: "Bảng theo từng buổi học" }} /></h2>
      <ul>
        {lessons.slice(0, count).map((s) => {
          const title = topicById.get(s.topicId)?.title;
          return (
            <li key={s.id}>
              <Link to={`/session/${s.id}#board`}>{s.heldOn} · {title?.zh}
                {title && <Gloss line={title} />}
              </Link>
            </li>
          );
        })}
      </ul>
      {count < lessons.length && (
        <button type="button" onClick={() => show(count + 6)}><Ui inline zh="更早的板书" en="More" vi="Xem thêm" /></button>
      )}
    </section>
  );
}
