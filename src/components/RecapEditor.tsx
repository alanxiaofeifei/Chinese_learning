import { retention } from "../../content/retention.ts";
import { homeworkSlot } from "../../shared/voice.ts";
import { useRef, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { TOPICS } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { deletionImpact } from "../../shared/rewards.ts";
import type { Session, Snapshot } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { GuessField } from "./GuessField.tsx";

interface Props {
  session: Session;
  topic: Topic;
  snap: Snapshot;
}

export function RecapEditor(props: Props) {
  const [editing, setEditing] = useState(false);
  return editing ? <Form {...props} close={() => setEditing(false)} /> : (
    <button className="link" type="button" onClick={() => setEditing(true)}>修改这场记录</button>
  );
}

function Form({ session, topic, snap, close }: Props & { close: () => void }) {
  const { act } = useData();
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState(session.feedback);
  const [guess, setGuess] = useState(session.guess);
  const [phrasesUsed, setUsed] = useState(session.phrasesUsed);
  const [busy, setBusy] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const path = `/sessions/${session.id}/recap`;
  const voice = snap.recordings?.some((r) => r.slot === homeworkSlot(session.id));
  const impact = deletionImpact(snap, session, TOPICS);

  async function save(event: SubmitEvent) {
    event.preventDefault();
    setBusy(true);
    const ok = await act(() => api("PUT", path, { feedback, guess, phrasesUsed }));
    setBusy(false);
    if (ok) close();
  }

  async function remove() {
    dialog.current?.close();
    setBusy(true);
    if (await act(() => api("DELETE", path, { confirm: session.id }))) navigate("/growth", { replace: true });
    setBusy(false);
  }

  return (
    <form className="recap-edit" onSubmit={save}>
      <label htmlFor="recap-feedback">教练的反馈</label>
      <textarea rows={3} maxLength={500} id="recap-feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
      <GuessField value={guess} onChange={setGuess} />
      <fieldset>
        <legend>当晚用上的目标句</legend>
        <ul className="phrase-checks">
          {topic.phrases.map(({ zh }) => (
            <li key={zh}>
              <label>
                <input type="checkbox" checked={phrasesUsed.includes(zh)}
                  onChange={(e) => setUsed(e.target.checked ? [...phrasesUsed, zh] : phrasesUsed.filter((p) => p !== zh))} />
                {zh}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="row">
        <button className="primary" type="submit" disabled={busy}>保存修改</button>
        <button type="button" onClick={close} disabled={busy}>取消</button>
        {voice ? <p>这场有睡前录音。如需删除场次，请先由学员删除录音。</p> : (
          <button className="link danger" type="button" onClick={() => dialog.current?.showModal()} disabled={busy}>
            删除误开的场次
          </button>
        )}
      </div>
      <dialog ref={dialog} aria-labelledby="delete-title" aria-describedby="delete-impact">
        <h2 id="delete-title">删除 {session.heldOn} 的“{topic.title.zh}”？</h2>
        <div id="delete-impact">
          <p>将移除本场的{impact.stars.join("、")}。{impact.best ? `这扇窗还保留 ${impact.best} 颗星。` : "这扇窗会熄灭。"}</p>
          <p>{impact.badges.length ? `会失去徽章“${impact.badges.join("”“")}”。` : "已有徽章不受影响。"}</p>
          <p>本场反馈{session.hasBoard && "和课堂板书"}会一起删除。错句、带走的句子和复习记录保留。删除后不能在网站上撤销。</p>
          <p>{retention}</p>
        </div>
        <div className="row">
          <button type="button" onClick={() => dialog.current?.close()}>保留这场</button>
          <button className="danger" type="button" onClick={remove}>确认删除这场</button>
        </div>
      </dialog>
    </form>
  );
}
