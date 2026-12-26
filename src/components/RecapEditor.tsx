import { Ui } from "./Ui.tsx";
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
    <button className="link" type="button" onClick={() => setEditing(true)}><Ui zh="修改这场记录" en="Edit lesson" vi="Sửa buổi học" /></button>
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
      <label htmlFor="recap-feedback"><Ui inline zh="教练的反馈" en="Coach’s feedback" vi="Nhận xét của người hướng dẫn" /></label>
      <textarea rows={3} maxLength={500} id="recap-feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
      <GuessField value={guess} onChange={setGuess} />
      <fieldset>
        <legend><Ui inline zh="当晚用上的目标句" en="Phrases used" vi="Câu đã dùng" /></legend>
        <ul className="phrase-checks">
          {topic.phrases.map(({ zh, en, vi }) => (
            <li key={zh}>
              <label>
                <input type="checkbox" checked={phrasesUsed.includes(zh)}
                  onChange={(e) => setUsed(e.target.checked ? [...phrasesUsed, zh] : phrasesUsed.filter((p) => p !== zh))} />
                <Ui zh={zh} en={en} vi={vi} />
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="row">
        <button className="primary" type="submit" disabled={busy}><Ui zh="保存修改" en="Save changes" vi="Lưu thay đổi" /></button>
        <button type="button" onClick={close} disabled={busy}><Ui zh="取消" en="Cancel" vi="Hủy" /></button>
        {voice ? <p><Ui zh="这场有睡前录音。如需删除场次，请先由学员删除录音。" en="The learner must remove the voice homework first." vi="Học viên cần xóa bài thu âm trước." /></p> : (
          <button className="link danger" type="button" onClick={() => dialog.current?.showModal()} disabled={busy}>
            <Ui zh="删除误开的场次" en="Remove accidental lesson" vi="Xóa buổi học mở nhầm" />
          </button>
        )}
      </div>
      <dialog ref={dialog} aria-labelledby="delete-title" aria-describedby="delete-impact">
        <h2 id="delete-title"><Ui zh={`删除 ${session.heldOn} 的“${topic.title.zh}”？`} en="Delete this lesson?" vi="Xóa buổi học này?" /></h2>
        <div id="delete-impact">
          <p>将移除本场的{impact.stars.join("、")}。{impact.best ? `这扇窗还保留 ${impact.best} 颗星。` : "这扇窗会熄灭。"}</p>
          <p>{impact.badges.length ? `会失去徽章“${impact.badges.join("”“")}”。` : "已有徽章不受影响。"}</p>
          <p><Ui zh={`本场反馈${session.hasBoard ? "和课堂板书" : ""}会一起删除。错句、带走的句子和复习记录保留。删除后不能在网站上撤销。`}
            en="You will lose this lesson’s feedback, board and stars. Badges may change. Corrections, selected phrases and reviews remain. This can’t be undone."
            vi="Nhận xét, nội dung bảng và sao của buổi này sẽ bị xóa. Huy hiệu có thể thay đổi. Vẫn giữ câu đã sửa, câu đã chọn và lịch sử ôn. Không thể hoàn tác." /></p>
          <p>{retention}</p>
        </div>
        <div className="row">
          <button type="button" onClick={() => dialog.current?.close()}><Ui zh="保留这场" en="Keep lesson" vi="Giữ buổi học" /></button>
          <button className="danger" type="button" onClick={remove}><Ui zh="确认删除这场" en="Confirm deletion" vi="Xác nhận xóa" /></button>
        </div>
      </dialog>
    </form>
  );
}
