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
      <label htmlFor={`${id}-said`}>原话</label>
      <input id={`${id}-said`} ref={first} value={said} onChange={(e) => { setSaid(e.target.value); setNotice(""); }} placeholder="我吃饭在公司。" maxLength={200} required autoComplete="off" />
      {notice && <p role="status" className="better">{notice}</p>}
      {similar.length > 0 && (
        <ul className="similar" aria-label="相近的旧错句">
          {similar.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => void relapse(m)} disabled={saving}>
                <span>{m.said} → {m.better}</span> <strong>又犯了</strong>
              </button>
            </li>
          ))}
        </ul>
      )}
      <label htmlFor={`${id}-better`}>地道说法</label>
      {hasAudio && <p className="muted">这句有示范音，修改地道说法前请先回错句卡删除示范音。</p>}
      <input id={`${id}-better`} value={better} readOnly={!!hasAudio} onChange={(e) => setBetter(e.target.value)} placeholder="我在公司吃饭。" maxLength={200} required autoComplete="off" />
      <fieldset>
        <legend>错在哪儿</legend>
        <div className="chips">
          {Object.entries(MISTAKE_KINDS).map(([key, label]) => (
            <label key={key} className="chip">
              <input type="radio" name={`${id}-kind`} checked={kind === key} onChange={() => setKind(key as MistakeKind)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor={`${id}-note`}>说明（可不填）</label>
      <input id={`${id}-note`} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} autoComplete="off" />
      <div className="row">
        <button type="submit" className="primary" disabled={saving}>
          {mistake ? "保存" : "记下来"}
        </button>
        {mistake && (
          <button type="button" onClick={onDone}>
            取消
          </button>
        )}
      </div>
    </form>
  );
}
