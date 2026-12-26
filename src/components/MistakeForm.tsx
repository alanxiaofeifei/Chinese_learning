import { Ui, useText } from "./Ui.tsx";
import { kindNames } from "../../content/statsCopy.ts";
import { mistakeSlot } from "../../shared/voice.ts";
import { type SubmitEvent, useId, useRef, useState } from "react";
import { similarMistakes } from "../../shared/observations.ts";
import { MISTAKE_KINDS, type Mistake, type MistakeKind } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";

/** 记错句。聊天时要快：两个框加一个类型，回车就存，光标回到第一个框。 */
interface Props {
  mistake?: Mistake;
  onDone?: () => void;
  onRecord?: (id: string) => void;
}

export function MistakeForm({ mistake, onDone, onRecord }: Props) {
  const { snap, act } = useData();
  const text = useText();
  const id = useId();
  const first = useRef<HTMLInputElement>(null);
  const [said, setSaid] = useState(mistake?.said ?? "");
  const [better, setBetter] = useState(mistake?.better ?? "");
  const [note, setNote] = useState(mistake?.note ?? "");
  const [kind, setKind] = useState<MistakeKind>(mistake?.kind ?? "order");
  const [saving, setSaving] = useState(false);

  const [notice, setNotice] = useState("");
  const hasAudio = mistake && snap?.recordings?.some((r) => r.slot === mistakeSlot(mistake.id));
  const similar = !mistake && snap ? similarMistakes(snap.mistakes, said) : [];

  function clear() {
    setSaid("");
    setBetter("");
    setNote("");
    first.current?.focus();
  }

  async function relapse(old: Mistake) {
    setSaving(true);
    const ok = await act(() => api("POST", `/mistakes/${old.id}/relapse`, {}));
    setSaving(false);
    if (!ok) return;
    clear();
    onRecord?.(old.id);
    setNotice("已记下又犯的这句，明天复习。");
  }

  async function save(e: SubmitEvent) {
    e.preventDefault();
    setSaving(true);
    const body = { said, better, note, kind };
    const ok = await act(() => api<{ id?: string }>(
      mistake ? "PUT" : "POST",
      mistake ? "/mistakes/" + mistake.id : "/mistakes", body,
    ));
    setSaving(false);
    if (!ok) return;
    if (!mistake) {
      if (ok.id) onRecord?.(ok.id);
      clear();
    }
    onDone?.();
  }

  return (
    <form className="mistake-form" onSubmit={save}>
      <label htmlFor={`${id}-said`}><Ui inline zh="原话" en="Original" vi="Câu gốc" /></label>
      <input id={`${id}-said`} ref={first} value={said} onChange={(e) => { setSaid(e.target.value); setNotice(""); }} placeholder="我吃饭在公司。" maxLength={200} required autoComplete="off" />
      {notice && <p role="status" className="better"><Ui zh={notice} en="Noted. Review it tomorrow." vi="Đã ghi. Ngày mai ôn lại." /></p>}
      {similar.length > 0 && (
        <ul className="similar" aria-label={text("相近的旧错句", "Similar corrections", "Câu đã sửa tương tự")}>
          {similar.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => void relapse(m)} disabled={saving}>
                <span>{m.said} → {m.better}</span> <strong><Ui inline zh="又犯了" en="Repeated" vi="Lặp lại" /></strong>
              </button>
            </li>
          ))}
        </ul>
      )}
      <label htmlFor={`${id}-better`}><Ui inline zh="地道说法" en="Correction" vi="Cách nói tự nhiên" /></label>
      {hasAudio && <p className="muted"><Ui zh="这句有示范音，修改地道说法前请先回错句卡删除示范音。" en="Remove the example recording before editing." vi="Hãy xóa bản thu mẫu trước khi sửa." /></p>}
      <input id={`${id}-better`} value={better} readOnly={!!hasAudio} onChange={(e) => setBetter(e.target.value)} placeholder="我在公司吃饭。" maxLength={200} required autoComplete="off" />
      <fieldset>
        <legend><Ui inline zh="错在哪儿" en="Category" vi="Loại lỗi" /></legend>
        <div className="chips">
          {Object.entries(MISTAKE_KINDS).map(([key, label]) => (
            <label key={key} className="chip">
              <input type="radio" name={`${id}-kind`} checked={kind === key} onChange={() => setKind(key as MistakeKind)} />
              <Ui zh={label} en={kindNames[key as MistakeKind].en} vi={kindNames[key as MistakeKind].vi} />
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor={`${id}-note`}><Ui inline zh="说明（可不填）" en="Note (optional)" vi="Ghi chú (tùy chọn)" /></label>
      <input id={`${id}-note`} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} autoComplete="off" />
      <div className="row">
        <button type="submit" className="primary" disabled={saving}>
          {mistake ? <Ui zh="保存" en="Save" vi="Lưu" /> : <Ui zh="记下来" en="Add note" vi="Ghi lại" />}
        </button>
        {mistake && (
          <button type="button" onClick={onDone}>
            <Ui zh="取消" en="Cancel" vi="Hủy" />
          </button>
        )}
      </div>
    </form>
  );
}
