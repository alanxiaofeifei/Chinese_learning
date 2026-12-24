import { useState } from "react";
import { INTERVALS, isDue, MASTERED } from "../../shared/review.ts";
import { MISTAKE_KINDS, type Mistake } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { MistakeForm } from "./MistakeForm.tsx";
import { Zh } from "./Zh.tsx";

export function MistakeCard({ mistake: m }: { mistake: Mistake }) {
  const { snap, act } = useData();
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <li className="mistake">
        <MistakeForm mistake={m} onDone={() => setEditing(false)} />
      </li>
    );
  }
  const status =
    m.box >= MASTERED ? "已掌握" : snap && isDue(m.dueOn, snap.today) ? "今天该复习" : `${m.dueOn?.slice(5).replace("-", "/")} 复习`;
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
      {m.note && <p className="note">{m.note}</p>}
      <div className="mistake-meta">
        <span className="tag">{MISTAKE_KINDS[m.kind]}</span>
        <span className="level" role="img" aria-label={`复习等级 ${m.box}，满级 ${MASTERED}`}>
          {INTERVALS.map((_, i) => (
            <i key={i} className={i < m.box ? "on" : ""} />
          ))}
        </span>
        <span>{status}</span>
        {snap?.role === "coach" && (
          <span className="mistake-actions">
            <button type="button" className="link" onClick={() => setEditing(true)}>
              修改
            </button>
            <button
              type="button"
              className="link"
              onClick={() => {
                if (window.confirm(`删掉这句？\n${m.said}`)) void act(() => api("DELETE", `/mistakes/${m.id}`));
              }}
            >
              删除
            </button>
          </span>
        )}
      </div>
    </li>
  );
}
