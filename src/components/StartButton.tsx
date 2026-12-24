import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../api.ts";
import { useData } from "../data.tsx";

/** 只有教练能开场；学员看到一句提示。 */
export function StartButton({ topicId }: { topicId: string }) {
  const { snap, act } = useData();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  if (!snap) return null;
  if (snap.role !== "coach") return <span className="muted">等教练开场</span>;

  async function start() {
    setBusy(true);
    const created = await act(() => api<{ id: string }>("POST", "/sessions", { topicId }));
    setBusy(false);
    if (created) navigate(`/session/${created.id}`);
  }

  return (
    <button type="button" className="primary" disabled={busy} onClick={start}>
      开聊
    </button>
  );
}
