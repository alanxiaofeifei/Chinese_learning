import { Ui } from "./Ui.tsx";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Gloss } from "./Zh.tsx";
import { Icon } from "./Icon.tsx";
import { api } from "../api.ts";
import { useData } from "../data.tsx";

/** 只有教练能开场；学员看到一句提示。 */
export function StartButton({ topicId }: { topicId: string }) {
  const { snap, act } = useData();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  if (!snap) return null;
  if (snap.role !== "coach") return <span className="muted">等教练开场
    <Gloss line={{ en: "Your coach will start the lesson.", vi: "Chờ người hướng dẫn bắt đầu buổi học." }} />
  </span>;

  async function start() {
    setBusy(true);
    const created = await act(() => api<{ id: string }>("POST", "/sessions", { topicId }));
    setBusy(false);
    if (created) navigate(`/session/${created.id}`);
  }

  return (
    <button type="button" className="primary" disabled={busy} onClick={start}>
      {busy ? <Ui zh="开场中…" en="Starting…" vi="Đang mở…" /> : <Ui zh="开聊" en="Start lesson" vi="Bắt đầu" />}<Icon name="arrow" />
    </button>
  );
}
