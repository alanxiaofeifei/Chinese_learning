import { Ui, useText } from "./Ui.tsx";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import { isAiProofread } from "../../content/aiProofread.ts";
import type { Topic } from "../../content/types.ts";
import { issueParts, lineParts, PRIVATE_NOTE, sourceLine, type Part, type Source } from "../../shared/proofread.ts";
import type { Mistake, Snapshot } from "../../shared/types.ts";
import { api } from "../api.ts";
import { useData } from "../data.tsx";
import { Gloss, Zh } from "./Zh.tsx";

export function needsCheck(topic: Pick<Topic, "id" | "unreviewed">, snap?: Snapshot | null) {
  if (snap?.checkedTopics?.includes(topic.id)) return false;
  if (snap?.issues?.some((r) => r.topicId === topic.id)) return true;
  if (isAiProofread(topic.id)) return false;
  return !!topic.unreviewed;
}

function CheckLabel() {
  return <span className="unchecked">还没校对 <Gloss line={{ en: "Not proofread", vi: "Chưa kiểm tra" }} /></span>;
}

export function CheckTopic({ topic }: { topic: Topic }) {
  const { snap, act } = useData();
  const [busy, setBusy] = useState(false);
  const pending = snap?.issues?.filter((r) => r.topicId === topic.id).length ?? 0;
  const finished = snap?.sessions.some((s) => s.topicId === topic.id && s.finishedAt);
  if (!needsCheck(topic, snap)) return null;

  async function confirm() {
    setBusy(true);
    await act(() => api("POST", "/topics/" + topic.id + "/proofread", {}));
    setBusy(false);
  }
  return (
    <div className="proof-status">
      <CheckLabel />
      {snap?.role === "coach" && (
        pending ? <Link to="/corrections"><Ui zh={`待改 ${pending} 处`} en="Reports" vi="Báo lỗi" /></Link> :
        finished ? <button className="link" type="button" onClick={confirm} disabled={busy}><Ui zh="已聊过，确认校对完成" en="Mark as checked" vi="Xác nhận đã kiểm tra" /></button> :
        <span className="muted">一起聊过、没有待改项后即可确认。</span>
      )}
    </div>
  );
}

/** 中文、拼音、各译文共用一枚标记，既能精确指出问题，又不会占满共享屏幕。 */
export function FlagLine({ topic, lineKey }: { topic: Topic; lineKey: string }) {
  const line = sourceLine(topic, lineKey);
  return line && <MarkLine topicId={topic.id} lineKey={lineKey} line={line} />;
}

export function FlagMistake({ mistake }: { mistake: Mistake }) {
  return <MarkLine topicId={PRIVATE_NOTE} lineKey={mistake.id} line={{ zh: mistake.better }} />;
}

export function MarkLine({ topicId, lineKey, line }: { topicId: string; lineKey: string; line: Source }) {
  const { snap, act, error } = useData();
  const text = useText();
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  if (!snap) return null;
  const pending = (snap.issues ?? []).filter((i) => i.topicId === topicId && i.lineKey === lineKey);
  const marked = pending.length > 0;
  const status = marked ? text("已标记", "Reported", "Đã báo") : text("这句不对", "Report", "Báo lỗi");

  // 原生 close 事件可能迟一帧才来。关窗和更新状态一起做，Esc 后立刻按回车仍能重开。
  function closeDialog() {
    dialog.current?.close();
    setOpen(false);
  }

  async function mark(part: Part) {
    setBusy(true);
    const path = topicId === PRIVATE_NOTE ? "/mistakes/" + lineKey : "/topics/" + topicId;
    const ok = await act(() => api("POST", path + "/issues", { lineKey, part }));
    setBusy(false);
    if (ok) closeDialog();
  }

  return (
    <>
      <button type="button" className={"flag-line" + (marked ? " marked" : "")}
        title={status}
        aria-haspopup="dialog" aria-label={status + " · " + line.zh}
        onClick={() => setOpen(true)}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill={marked ? "currentColor" : "none"}
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4 18V3Q7 1 10 3T17 3V12Q14 14 10 12T4 12" />
        </svg>
        <span className="flag-copy">{status}</span>
      </button>
      {open && (
        <dialog ref={dialog} className="flag-dialog" aria-labelledby={title} onCancel={(event) => { event.preventDefault(); closeDialog(); }}>
          <div>
            <h2 id={title}>哪里不对？<Gloss line={{ en: "What needs checking?", vi: "Phần nào cần sửa?" }} /></h2>
            {line.sound ? <p><span lang="zh-CN">{line.zh}</span> <span lang="zh-Latn">{line.sound}</span></p> : <p><Zh>{line.zh}</Zh></p>}
            {line.en && <p lang="en">{line.en}</p>}
            {line.vi && <p lang="vi">{line.vi}</p>}
            {line.tw && <p lang="zh-TW">{line.tw}</p>}
            <div className="flag-options">
              {lineParts(line).map((part) => {
                const known = pending.some((i) => i.part === part);
                return (
                  <button type="button" key={part} disabled={busy || known} onClick={() => mark(part)}>
                    {known && "✓ "}<Ui inline {...issueParts[part]} />
                  </button>
                );
              })}
            </div>
            {error && <p className="danger" role="alert">{error}</p>}
            <button type="button" className="link" onClick={closeDialog}>{text("关闭", "Close", "Đóng")}</button>
          </div>
        </dialog>
      )}
    </>
  );
}
