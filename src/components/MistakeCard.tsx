import { Ui, useText } from "./Ui.tsx";
import { NoteExamples } from "./Examples.tsx";
import { retention } from "../../content/retention.ts";
import { mistakeSlot } from "../../shared/voice.ts";
import { NoteAudio } from "./ExampleAudio.tsx";
import { useState } from "react";
import { INTERVALS, isDue, MASTERED } from "../../shared/review.ts";
import { kindNames } from "../../content/statsCopy.ts";
import type { Mistake } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { FlagMistake } from "./FlagLine.tsx";
import { MistakeForm } from "./MistakeForm.tsx";
import { Gloss, Zh } from "./Zh.tsx";

export function MistakeCard({ mistake: m }: { mistake: Mistake }) {
  const text = useText();
  const { snap, act } = useData();
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <li className="mistake">
        <MistakeForm mistake={m} onDone={() => setEditing(false)} />
      </li>
    );
  }
  const recorded = snap?.recordings?.some((r) => r.slot === mistakeSlot(m.id));
  const last = snap?.reviews.find((r) => r.mistakeId === m.id);
  const relapse = snap?.relapses.find((r) => r.mistakeId === m.id);
  const status =
    m.box >= MASTERED ? <Ui zh="已掌握" en="Mastered" vi="Đã thuộc" /> : snap && isDue(m.dueOn, snap.today) ? <Ui zh="今天该复习" en="Due today" vi="Ôn hôm nay" /> : <Ui zh={`${m.dueOn?.slice(5).replace("-", "/")} 复习`} en="Next review" vi="Ôn tiếp" />;
  return (
    <li className="mistake">
      <p className="said">
        <span className="sr-only">原话：</span>
        <s>{m.said}</s>
      </p>
      <p className="better">
        <span className="sr-only">地道说法：</span>
        <Zh>{m.better}</Zh>
      </p>
      <FlagMistake mistake={m} />
      <NoteAudio note={m} />
      {m.note && <p className="note">{m.note}</p>}
      {snap?.role === "learner" && (
        <NoteExamples mistake={m} topicId={m.targetTopicId ?? snap.sessions.find((s) => s.id === m.sessionId)?.topicId} />
      )}
      {relapse && (
        <div className="muted">
          又犯了 · {relapse.occurredOn}
          <Gloss line={{ en: "Came up again", vi: "Lại mắc lỗi này" }} />
        </div>
      )}
      {last && (
        <details className="review-history">
          <summary>上次复习 · {last.reviewedOn} <Gloss line={{ en: "Last review", vi: "Lần ôn gần nhất" }} /></summary>
          <p>
            {last.ratedBy ? (last.ratedBy === "coach" ? "教练" : "学员") : "评分人没记录"} ·
            {last.reviewedAt ? new Date(last.reviewedAt).toLocaleTimeString("zh-CN", { timeZone: snap?.timeZone }) : "时间没记录"} ·
            {last.previousBox === null ? "等级没记录" : `原来第 ${last.previousBox + 1} 级`}
          </p>
          <Gloss line={{
            en: `Rated by ${last.ratedBy ?? "unknown"} · previous level ${last.previousBox === null ? "unknown" : last.previousBox + 1}`,
            vi: `Người đánh giá: ${last.ratedBy === "coach" ? "người hướng dẫn" : last.ratedBy === "learner" ? "học viên" : "chưa ghi nhận"} · cấp trước: ${last.previousBox === null ? "chưa ghi nhận" : last.previousBox + 1}`,
          }} />
        </details>
      )}
      <div className="mistake-meta">
        <span className="tag"><Ui {...kindNames[m.kind]} /></span>
        <span className="level" role="img" aria-label={text(`复习等级 ${m.box}，满级 ${MASTERED}`, `Level ${m.box} of ${MASTERED}`, `Cấp ${m.box} trên ${MASTERED}`)}>
          {INTERVALS.map((_, i) => (
            <i key={i} className={i < m.box ? "on" : ""} />
          ))}
        </span>
        <span>{status}</span>
        {snap?.role === "coach" && (
          <span className="mistake-actions">
            <button type="button" className="link" onClick={() => setEditing(true)}>
              <Ui zh="修改" en="Edit" vi="Sửa" />
            </button>
            {recorded ? <span className="muted"><Ui zh="删错句前，请先删除示范音" en="Remove the recording first." vi="Hãy xóa bản thu mẫu trước." /></span> : <button
              type="button"
              className="link"
              onClick={() => {
                if (window.confirm(text(`删掉这句？原话、改法和说明会立即清空，复习记录和徽章保留。${retention}`,
                  "Delete the original, correction and note? Review history and badges will remain. Backups may retain copies.",
                  "Xóa câu gốc, cách sửa và ghi chú? Lịch sử ôn tập và huy hiệu vẫn được giữ. Bản sao lưu có thể còn dữ liệu."))) void act(() => api("DELETE", `/mistakes/${m.id}`));
              }}
            >
              <Ui zh="删除" en="Delete" vi="Xóa" />
            </button>}
          </span>
        )}
      </div>
    </li>
  );
}
