import { useState } from "react";
import { talkTime } from "../../shared/stats.ts";
import { Gloss } from "../components/Zh.tsx";
import { isDue, MASTERED } from "../../shared/review.ts";
import { MISTAKE_KINDS, type MistakeKind, type Snapshot } from "../../shared/types.ts";
import { MistakeCard } from "../components/MistakeCard.tsx";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { Drill } from "../components/Drill.tsx";
import { ReviewDeck } from "../components/ReviewDeck.tsx";

export function MistakesPage({ snap }: { snap: Snapshot }) {
  const [kind, setKind] = useState<MistakeKind | "all">("all");
  // 到期的先不列出来，不然复习卡片的答案就在下面。
  const listed = snap.mistakes.filter((m) => !isDue(m.dueOn, snap.today));
  const due = snap.mistakes.length - listed.length;
  const { minutes } = talkTime(snap.sessions.filter((s) => s.finishedAt));
  const kinds = (Object.keys(MISTAKE_KINDS) as MistakeKind[]).filter((k) => listed.some((m) => m.kind === k));
  // 筛选的类型可能刚好删空了，那就当没筛选。
  const active = kind !== "all" && kinds.includes(kind) ? kind : "all";
  const shown = listed.filter((m) => active === "all" || m.kind === active);
  const mastered = snap.mistakes.filter((m) => m.box >= MASTERED).length;

  return (
    <>
      <h1>错句本</h1>
      <ReviewDeck />
      <Drill snap={snap} />

      <h2>
        全部 {snap.mistakes.length} 句，已掌握 {mastered} 句
      </h2>
      <p className="muted review-summary">累计聊了 {minutes} 分钟。{due > 0 && "要复习的错句暂时收起，以免看到答案。"}
        <Gloss line={{
          en: minutes + " min in all. Notes due for review are hidden to keep the answers out of sight.",
          vi: "Tổng cộng " + minutes + " phút. Các câu đến hạn ôn được ẩn để bạn không nhìn thấy đáp án.",
        }} />
      </p>
      {kinds.length > 1 && (
        <div className="chips" role="group" aria-label="按类型筛选">
          {(["all", ...kinds] as const).map((k) => (
            <button key={k} type="button" className="chip-button" aria-pressed={active === k} onClick={() => setKind(k)}>
              {k === "all" ? "全部" : MISTAKE_KINDS[k]}
            </button>
          ))}
        </div>
      )}
      {shown.length > 0 ? (
        <ul className="mistakes">
          {shown.map((m) => (
            <MistakeCard key={m.id} mistake={m} />
          ))}
        </ul>
      ) : (
        due === 0 && <p className="empty">还没有错句。聊天时听到不对的，记在这里，第二天开始复习。</p>
      )}

      {snap.role === "coach" && (
        <section className="quick-note">
          <p className="muted">删除会立即清空文字，保留复习历史。D1 时间点恢复中最多还会保留 7 天。</p>
          <h2>记一句新的</h2>
          <MistakeForm />
        </section>
      )}
    </>
  );
}
