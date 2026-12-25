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
  const due = snap.mistakes.filter((m) => isDue(m.dueOn, snap.today)).length;
  const { minutes } = talkTime(snap.sessions.filter((s) => s.finishedAt));
  const mastered = snap.mistakes.filter((m) => m.box >= MASTERED).length;

  return (
    <>
      <div className="notebook-cover">
        <SceneArt id="notebook" small />
        <div>
          <h1>错句本</h1>
          {snap.mistakes.length === 0 && (
            <p>上课记下的错句和选中的目标句，都会在这里等你复习。
              <Gloss line={{
                en: "Your corrections and selected phrases will appear here for review.",
                vi: "Các câu đã sửa và câu mẫu đã chọn sẽ xuất hiện ở đây để bạn ôn lại.",
              }} />
            </p>
          )}
        </div>
      </div>
      <ReviewDeck />
      <Drill snap={snap} />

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
          <h2>记一句新的</h2>
          <MistakeForm />
        </section>
      )}
    </>
  );
}
