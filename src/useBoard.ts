import { useCallback, useEffect, useRef, useState } from "react";
import { BOARD_LIMIT, type Board, type Session } from "../shared/types.ts";
import { api, ApiError } from "./api.ts";
import { useData } from "./data.tsx";

function readPending(key: string): Board | null {
  try {
    const draft = JSON.parse(localStorage.getItem(key) ?? "null");
    if (typeof draft?.text === "string" && draft.text.length <= BOARD_LIMIT &&
      Number.isSafeInteger(draft.revision) && draft.revision >= 0) return draft;
  } catch {
    // 私密浏览或旧草稿损坏时，仍可使用在线板书。
  }
  return null;
}

function writePending(key: string, next: Board | null, previous: Board | null) {
  try {
    if (next) localStorage.setItem(key, JSON.stringify(next));
    else if (localStorage.getItem(key) === JSON.stringify(previous)) localStorage.removeItem(key);
  } catch {
    // 页面内的草稿和服务器保存照常工作。
  }
}

/** 草稿只属于这场课的教练。排队时保留最新全文，上一版回执不能替换正在输入的字。 */
export function useBoard(session: Session, coach: boolean) {
  const { rememberBoard } = useData();
  const id = session.id;
  const key = "board:coach:" + id;
  const path = "/sessions/" + id + "/board";
  const [draft, setDraft] = useState(() => coach ? readPending(key) : null);
  const pending = useRef(draft);
  const request = useRef<Promise<boolean> | null>(null);
  const [error, setError] = useState(false);
  const [other, setOther] = useState<Board | null>(null);
  const composing = useRef(false);
  const [typing, setTyping] = useState(false);
  const [closing, setClosing] = useState(false);

  const update = useCallback((next: Board | null) => {
    writePending(key, next, pending.current);
    pending.current = next;
    setDraft(next);
  }, [key]);

  const flush = useCallback((): Promise<boolean> => {
    if (request.current) return request.current;
    if (composing.current || other) return Promise.resolve(false);
    if (!pending.current) return Promise.resolve(true);
    async function send() {
      try {
        setError(false);
        while (pending.current) {
          if (composing.current) return false;
          const sent = pending.current;
          const saved = await api<Board>("PUT", path, sent, { keepalive: true, signal: AbortSignal.timeout(12_000) });
          if (!Number.isSafeInteger(saved.revision) || saved.revision <= sent.revision) throw new Error("板书没有回执");
          if (!pending.current) return false;
          rememberBoard(id, saved);
          update(pending.current === sent ? null : { text: pending.current.text, revision: saved.revision });
        }
        return true;
      } catch (e) {
        if (e instanceof ApiError && e.status === 409) {
          const latest = await api<Board>("GET", path, undefined, { signal: AbortSignal.timeout(12_000) }).catch(() => null);
          if (latest) {
            setOther(latest);
            return false;
          }
        }
        setError(true);
        return false;
      } finally {
        request.current = null;
      }
    }
    request.current = send();
    return request.current;
  }, [id, other, path, rememberBoard, update]);

  useEffect(() => {
    if (!draft || typing || error || other) return;
    const timer = setTimeout(() => void flush(), 650);
    return () => clearTimeout(timer);
  }, [draft, typing, error, other, flush]);

  useEffect(() => {
    if (!coach) return;
    const sync = () => void flush();
    window.addEventListener("online", sync);
    window.addEventListener("pagehide", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("pagehide", sync);
    };
  }, [coach, flush]);

  function compose(value: boolean) {
    composing.current = value;
    setTyping(value);
  }

  function edit(text: string) {
    setError(false);
    update({ text, revision: pending.current?.revision ?? session.board?.revision ?? 0 });
  }

  function resolve(keepMine: boolean) {
    if (!other || !pending.current) return;
    rememberBoard(id, other);
    update(keepMine ? { text: pending.current.text, revision: other.revision } : null);
    setOther(null);
  }

  return {
    text: draft?.text ?? session.board?.text ?? "",
    status: other ? { zh: "核对板书", en: "Compare", vi: "Đối chiếu" }
      : error ? { zh: "未能保存", en: "Not saved", vi: "Lưu lỗi" }
      : draft ? { zh: "待保存", en: "Pending", vi: "Chờ lưu" }
      : session.board ? { zh: "已保存", en: "Saved", vi: "Đã lưu" }
      : { zh: "自动保存", en: "Autosave", vi: "Tự lưu" },
    discard: () => update(null), failed: error || Boolean(other), closing, setClosing, other, compose, edit, flush, resolve,
  };
}
