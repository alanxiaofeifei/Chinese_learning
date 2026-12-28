import { useText } from "./Ui.tsx";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { consent, voiceMessages } from "../../content/voiceCopy.ts";
import type { Line } from "../../content/types.ts";
import type { Role } from "../../shared/types.ts";
import { CONSENT_VERSION, correctionRevision, VOICE_RATE, WAV_HEADER, type Recording } from "../../shared/voice.ts";
import { classroomHeaders } from "../classroom.ts";
import { api, ApiError } from "../api.ts";
import { useData } from "../data.tsx";
import { clockLabel } from "../useCountdown.ts";
import { useRecorder } from "../useRecorder.ts";
import { Player, referenceTrack } from "./Player.tsx";
import { Gloss } from "./Zh.tsx";

interface Props {
  owner: Role;
  slot: string;
  seconds: number;
  label: Line;
  correction?: string;
  canRecord?: boolean;
  reference: string;
  /** 导入课文的录音目录按篇单独取，不传到每次首页轮询。 */
  external?: { record?: Recording; refresh: () => Promise<void> };
  filePicker?: (ready: (wav: Blob) => void) => ReactNode;
  onStatus?: (value: "idle" | "draft" | "busy") => void;
}

export async function upload(slot: string, previous: string, wav: Blob, correction?: string) {
  return fetch("/api/recordings", {
    method: "POST",
    headers: {
      ...classroomHeaders(), "Content-Type": "audio/wav", "X-Voice-Consent": CONSENT_VERSION,
      "X-Voice-Revision": correction ? await correctionRevision(correction) : "",
      "X-Voice-Slot": slot, "X-Replaces": previous,
    },
    body: wav,
  }).then(async (res) => {
    if (!res.ok) {
      const data = await res.json().catch(() => ({})) as { error?: string };
      throw new ApiError(res.status, data.error ?? "录音未保存");
    }
    return await res.json() as { id: string };
  });
}

export function Voice(props: Props) {
  return <VoiceControl key={props.slot} {...props} />;
}

function VoiceControl({ owner, slot, reference, seconds: limit, label, correction, canRecord = true, external, filePicker, onStatus }: Props) {
  const { snap, act } = useData();
  const [busy, setBusy] = useState(false);
  const mic = useRecorder(owner, limit);
  const { mode, preview, message, setMessage, discard } = mic;
  useLayoutEffect(() => {
    onStatus?.(busy ? "busy" : mode === "recording" || mode === "preview" ? "draft" : "idle");
  }, [mode, busy, onStatus]);
  const record = external ? external.record : snap?.recordings?.find((r) => r.slot === slot);
  const previous = record?.id ?? "";
  const mine = snap?.role === owner;
  const caption = referenceTrack(reference, preview ? (preview.wav.size - WAV_HEADER) * 500 / VOICE_RATE : record?.durationMs);
  const text = useText();
  const name = text(label.zh, label.en, label.vi);
  if (!snap || (!mine && !record)) return null;

  async function save() {
    if (!preview || busy) return;
    if (preview.previous !== previous) return setMessage("conflict");
    setBusy(true);
    let conflict = false;
    const done = await act(() => upload(slot, preview.previous, preview.wav, correction).catch((e) => {
      conflict = e instanceof ApiError && e.status === 409;
      throw e;
    }));
    if (done) {
      await external?.refresh();
      discard();
      setMessage("saved");
    } else setMessage(conflict ? "conflict" : "failed");
    setBusy(false);
  }

  async function remove() {
    if (!record || busy) return;
    const warning = canRecord ? "" : "\n往月不能补录。\nYou can’t record for a past month again.\nKhông thể thu lại cho tháng đã qua.";
    if (!window.confirm(record.recordedOn + " · " + name +
      "\n从存储中永久删除这条录音？\nPermanently delete this recording?\nXóa vĩnh viễn bản ghi này?" + warning)) return;
    setBusy(true);
    const ok = await act(() => api("DELETE", "/recordings/" + record.id));
    if (ok) await external?.refresh();
    setMessage(ok ? "deleted" : "removeFailed");
    setBusy(false);
  }

  const line = message && voiceMessages[message];
  const success = message === "saved" || message === "deleted";
  return (
    <div className="voice" role="group" aria-label={name}>
      {mode === "idle" && (
        <>
          {record && (
            <>
              <p className="voice-meta">{label.zh} · {record.recordedOn}
                <Gloss line={label} />
              </p>
              <Player key={record.id} recording={record} label={name + " · " + record.recordedOn + " · " + (record.durationMs / 1000).toFixed(1) + " s"} caption={caption} />
            </>
          )}
          {mine && canRecord && !busy && filePicker?.((wav) => mic.previewFile(wav, previous))}
          {mine && (
            <div className="row">
              {canRecord && <button type="button" disabled={busy} onClick={() => mic.request(previous)}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="9" y="2" width="6" height="13" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" />
                </svg>
                {record ? text("重录", "Redo", "Thu lại") : text("录音", "Record", "Thu âm")}
                {" · " + clockLabel(limit)}
              </button>}
              {record && <button type="button" className="link danger" disabled={busy} onClick={remove}
                aria-label={text("删除录音", "Delete recording", "Xóa bản ghi") + " · " + record.recordedOn}>
                {text("删除录音", "Delete recording", "Xóa bản ghi")}
              </button>}
            </div>
          )}
        </>
      )}
      {mode === "consent" && (
        <div className="voice-consent">
          <div role="status">
            <p>{consent.zh}</p><p lang="en">{consent.en}</p><p lang="vi">{consent.vi}</p>
          </div>
          <div className="row">
            <button type="button" className="primary" onClick={() => void mic.start(previous)}>
              {text("同意并录音", "Agree and record", "Đồng ý và thu")}
            </button>
            <button type="button" onClick={discard}>{text("暂不录音", "Not now", "Để sau")}</button>
          </div>
        </div>
      )}
      {(mode === "waiting" || mode === "recording") && (
        <>
          <p role="status">
            {mode === "waiting" ? text("正在打开麦克风…", "Opening mic…", "Đang bật micrô…") : text("正在录音", "Recording", "Đang thu")}
          </p>
          <div className="row">
            {mode === "recording" && (
              <>
                <span role="timer" className="clock">{clockLabel(mic.seconds)} / {clockLabel(limit)}</span>
                <button type="button" className="primary" onClick={mic.stop}>{text("停止", "Stop", "Dừng")}</button>
              </>
            )}
            <button type="button" className="link" onClick={discard}>{text("取消", "Cancel", "Hủy")}</button>
          </div>
        </>
      )}
      {mode === "preview" && preview && (
        <>
          <p role="status">先试听，尚未上传。{preview.previous && "保存会替换并删除旧录音。"}
            <Gloss line={{
              en: "Local preview. " + (preview.previous ? "Saving replaces and deletes the old recording." : "Only Save uploads it."),
              vi: "Nghe thử trên máy. " + (preview.previous ? "Khi lưu, bản ghi cũ sẽ bị thay thế và xóa." : "Chỉ tải lên khi bấm Lưu."),
            }} />
          </p>
          <audio className="voice-preview" controls src={preview.url} aria-label={text("试听", "Preview", "Nghe thử")}>
            <track kind="captions" srcLang="zh" label="练习内容" src={caption} />
          </audio>
          <div className="row">
            <button type="button" className="primary" disabled={busy} onClick={save}>
              {busy ? text("保存中…", "Saving…", "Đang lưu…") : text("保存录音", "Save", "Lưu")}
            </button>
            <button type="button" disabled={busy} onClick={() => mic.request(previous)}>{text("重录", "Redo", "Thu lại")}</button>
            <button type="button" className="link" disabled={busy} onClick={discard}>{text("放弃试听", "Discard", "Bỏ bản nháp")}</button>
          </div>
        </>
      )}
      {line && <p className={success ? "voice-ok" : "danger"} role={success ? "status" : "alert"}>
        {line.zh}<Gloss line={line} />
      </p>}
    </div>
  );
}
