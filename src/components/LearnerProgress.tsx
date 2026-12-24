import { PHRASES_FOR_STAR } from "../../shared/rewards.ts";
import { Gloss } from "./Zh.tsx";

/** 看别的步骤也能知道教练刚勾了几句。 */
export function LearnerProgress({ count }: { count: number }) {
  const earned = count >= PHRASES_FOR_STAR;
  return (
    <div className="learner-progress" role="status" aria-atomic="true">
      <strong key={count}>
        <span aria-hidden="true">{earned ? "★" : "✓"}</span> 已用上 {count} 句{earned ? " · 地道星到手" : ""}
      </strong>
      <Gloss line={{
        en: `${count} phrases used${earned ? " · Star earned!" : ""}`,
        vi: `Đã dùng ${count} câu${earned ? " · Đã nhận sao!" : ""}`,
      }} />
    </div>
  );
}
