import { classroomKey } from "./classroom.ts";
import { useEffect, useRef, useState } from "react";
import { capture, microphoneSupport } from "./capture.ts";
import { CONSENT_VERSION } from "../shared/voice.ts";
import type { Role } from "../shared/types.ts";
import type { voiceMessages } from "../content/voiceCopy.ts";

type Message = keyof typeof voiceMessages;
type Mode = "idle" | "consent" | "waiting" | "recording" | "preview";
type Preview = { url: string; wav: Blob; previous: string };

let active: AbortController | undefined;

// 每个身份在本机分别同意，不在浏览器持久保存录音。
export function useRecorder(owner: Role, limit: number) {
  const key = classroomKey("consent/" + owner + "/" + CONSENT_VERSION);
  const [mode, setMode] = useState<Mode>("idle");
  const [seconds, setSeconds] = useState(0);
  const [preview, setPreview] = useState<Preview>();
  const [message, setMessage] = useState<Message>();
  const consent = useRef(false);
  const controller = useRef<AbortController | undefined>(undefined);
  const stop = useRef<(() => void) | undefined>(undefined);

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview.url);
  }, [preview]);

  function discard() {
    controller.current?.abort();
    setMessage(undefined);
    setPreview(undefined);
    setMode("idle");
  }

  function request(previous: string) {
    setMessage(undefined);
    const support = microphoneSupport();
    if (support !== "ok") return setMessage(support);
    try { consent.current ||= localStorage.getItem(key) === "yes"; } catch { /* 仅本页生效 */ }
    if (!consent.current) return setMode("consent");
    void start(previous);
  }

  async function start(previous: string) {
    if (active && !active.signal.aborted) return setMessage("busy");
    consent.current = true;
    try { localStorage.setItem(key, "yes"); } catch { /* 隐私浏览仍可录音 */ }
    const session = new AbortController();
    active = controller.current = session;
    stop.current = undefined;
    setMessage(undefined);
    setMode("waiting");
    setSeconds(0);
    // 录音开始前暂停正在听的示范或试听，避免一起录进去。
    document.querySelectorAll("audio").forEach((el) => el.pause());
    try {
      const finish = await capture(limit, session.signal, setSeconds, (wav) => {
        if (session.signal.aborted) return;
        if (active === session) active = undefined;
        if (wav) {
          setPreview({ url: URL.createObjectURL(wav), wav, previous });
          setMode("preview");
        } else {
          setMessage("short");
          setMode(preview ? "preview" : "idle");
        }
      });
      if (active === session && !session.signal.aborted) {
        stop.current = finish;
        setMode("recording");
      }
    } catch {
      if (active === session) active = undefined;
      if (session.signal.aborted) return;
      setMode(preview ? "preview" : "idle");
      setMessage("permission");
    }
  }
  function previewFile(wav: Blob, previous: string) {
    setMessage(undefined);
    setPreview({ url: URL.createObjectURL(wav), wav, previous });
    setMode("preview");
  }
  return { mode, seconds, preview, message, setMessage, discard, request, start, previewFile, stop: () => stop.current?.() };
}
