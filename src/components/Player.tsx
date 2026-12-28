import { classroomUrl } from "../classroom.ts";
import { useState } from "react";
import type { Recording } from "../../shared/voice.ts";
import { voiceMessages } from "../../content/voiceCopy.ts";
import { Gloss } from "./Zh.tsx";

// 用已有的练习题或示范句提供文字参照。只在浏览器内生成，不转写或外传语音。
export function referenceTrack(text: string, durationMs?: number) {
  if (!durationMs) return;
  const end = new Date(Math.floor(durationMs)).toISOString().slice(11, 23);
  const line = text.replace(/\s+/g, " ").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return "data:text/vtt;charset=utf-8," + encodeURIComponent("WEBVTT\n\n00:00:00.000 --> " + end + "\n" + line + "\n");
}

export function Player({ recording, label, caption }: { recording: Recording; label: string; caption?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="voice-player">
      <audio controls preload="none" aria-label={label} src={classroomUrl("/api/recordings/" + recording.id)}
        onError={() => setFailed(true)} onPlaying={() => setFailed(false)}>
        <track kind="captions" srcLang="zh" label="练习内容" src={caption} />
      </audio>
      {failed && <p className="danger" role="alert">{voiceMessages.missing.zh}<Gloss line={voiceMessages.missing} /></p>}
    </div>
  );
}
