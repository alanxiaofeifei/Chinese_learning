import { useState } from "react";
import { isDue, MASTERED } from "../../shared/review.ts";
import { MISTAKE_KINDS, type MistakeKind, type Snapshot } from "../../shared/types.ts";
import { MistakeCard } from "../components/MistakeCard.tsx";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { ReviewDeck } from "../components/ReviewDeck.tsx";

export function MistakesPage({ snap }: { snap: Snapshot }) {
  const [kind, setKind] = useState<MistakeKind | "all">("all");
  // 到期的先不列出来，不然复习卡片的答案就在下面。
  const listed = snap.mistakes.filter((m) => !isDue(m.dueOn, snap.today));
  const due = snap.mistakes.length - listed.length;
  const kinds = (Object.keys(MISTAKE_KINDS) as MistakeKind[]).filter((k) => listed.some((m) => m.kind === k));
  // 筛选的类型可能刚好删空了，那就当没筛选。
  const active = kind !== "all" && kinds.includes(kind) ? kind : "all";
  const shown = listed.filter((m) => active === "all" || m.kind === active);
  const mastered = snap.mistakes.filter((m) => m.box >= MASTERED).length;

  return (
    <>
      <h1>错句本</h1>
      <ReviewDeck />

      <h2>
        全部 {snap.mistakes.length} 句，已掌握 {mastered} 句
      </h2>
      {due > 0 && <p className="muted">到期的 {due} 句复习完，才会出现在下面。</p>}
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
