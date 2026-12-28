import { createContext, type ReactNode, use, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Board, Snapshot } from "../shared/types.ts";
import { bindClassroom } from "./classroom.ts";
import { cleanDrafts } from "./lessonDraft.ts";
import { api, ApiError } from "./api.ts";

/** 对方可能同时开着网站，页面可见时每隔一会儿同步一次。 */
const SYNC_EVERY = 15_000;

interface Data {
  /** undefined：还在加载；null：没登录。 */
  snap: Snapshot | null | undefined;
  error: string | null;
  /** 执行一次修改，然后重新拉取数据。失败时把原因放进 error，返回 undefined。 */
  act: <T>(run: () => Promise<T>) => Promise<T | undefined>;
  selectStudent: (id: string, signal: AbortSignal) => Promise<void>;
  rememberBoard: (id: string, board: Board) => void;
  clearError: () => void;
  retry: () => void;
}

const DataContext = createContext<Data | null>(null);

function syncDrafts(snap: Snapshot) {
  bindClassroom(snap);
  cleanDrafts(snap.sessions.find((s) => !s.finishedAt)?.id);
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [snap, setSnap] = useState(() => {
    const ready = window.firstStateRequest?.snap;
    if (ready === null || (ready && Array.isArray(ready.sessions))) bindClassroom(ready);
    return ready === null || Array.isArray(ready?.sessions) ? ready : undefined;
  });
  const [error, setError] = useState<string | null>(null);
  const clearError = useCallback(() => setError(null), []);

  const rememberBoard = useCallback((id: string, board: Board) => {
    setSnap((previous) => {
      const current = previous?.sessions.find((s) => s.id === id && !s.finishedAt);
      if (!previous || !current || (current.board?.revision ?? 0) >= board.revision) return previous;
      return { ...previous, sessions: previous.sessions.map((s) => s === current ? { ...s, board } : s) };
    });
  }, []);

  const revision = useRef(0);
  const switching = useRef<number | null>(null);
  const selectStudent = useCallback(async (id: string, signal: AbortSignal) => {
    if (switching.current !== null) throw new Error("正在切换课堂");
    const version = ++revision.current;
    switching.current = version;
    try {
      const next = await api<Snapshot>("GET", "/state", undefined, { signal }, id);
      if (signal.aborted || version !== revision.current) throw new Error("已离开学员管理");
      if (next.role !== "coach" || next.student?.id !== id) throw new Error("未能确认课堂，请刷新");
      syncDrafts(next);
      setError(null);
      setSnap(next);
    } finally { if (switching.current === version) switching.current = null; }
  }, []);
  const refresh = useCallback(async () => {
    if (switching.current !== null) return;
    const version = ++revision.current;
    try {
      const next = await api<Snapshot>("GET", "/state");
      if (revision.current !== version) return;
      syncDrafts(next);
      setSnap((previous) => {
        // 刷新请求可能先于板书保存发出，保留已收到回执的较新版本。
        if (previous?.role !== next.role) return next;
        const local = previous.sessions.find((s) => !s.finishedAt && s.board);
        if (!local?.board) return next;
        const remote = next.sessions.find((s) => s.id === local.id && !s.finishedAt);
        if (!remote || (remote.board?.revision ?? 0) >= local.board.revision) return next;
        return { ...next, sessions: next.sessions.map((s) => s === remote ? { ...s, board: local.board } : s) };
      });
    } catch (e) {
      if (revision.current !== version) return;
      if (e instanceof ApiError && e.status === 401) {
        bindClassroom(null);
        setSnap(null);
      }
      else throw e;
    }
  }, []);

  const act = useCallback<Data["act"]>(
    async (run) => {
      // 先退出再收到的课堂响应不能让已退出的人重新看到名单。
      if (switching.current !== null) {
        switching.current = null;
        ++revision.current;
      }
      setError(null);
      try {
        const result = await run();
        await refresh();
        return result;
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
        return undefined;
      }
    },
    [refresh],
  );

  // 尽早取用本次导航的预加载结果。开发模式重复挂载也只发一次首屏请求。
  const started = useRef(false);
  const loadInitial = useCallback(() => {
    refresh().catch((e: Error) => setError(e.message));
  }, [refresh]);
  useLayoutEffect(() => {
    if (started.current) return;
    started.current = true;
    if (snap !== undefined) {
      delete window.firstStateRequest;
      if (snap) syncDrafts(snap);
      return;
    }
    // 数据迟到时，先让公开导航完成挂载，再接续原来的请求。
    queueMicrotask(loadInitial);
  }, [loadInitial, snap]);

  const retry = useCallback(() => {
    setError(null);
    loadInitial();
  }, [loadInitial]);

  const loggedIn = Boolean(snap);
  useEffect(() => {
    if (!loggedIn) return;
    // 后台同步失败不打扰人，下一轮再试。
    const sync = () => {
      if (document.visibilityState === "visible") refresh().catch(() => {});
    };
    const timer = setInterval(sync, SYNC_EVERY);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [loggedIn, refresh]);

  // 学员在课堂里时只取当前场次的勾选和板书，收工才整页同步。隐藏的标签不轮询。
  const activeId = snap?.role === "learner" && snap.sessions.find((s) => !s.finishedAt)?.id;
  useEffect(() => {
    if (!activeId) return;
    let cancelled = false;
    let pending = false;
    async function check() {
      if (pending || document.visibilityState !== "visible") return;
      pending = true;
      const version = revision.current;
      try {
        const { phrasesUsed, board } = await api<{ phrasesUsed: string[] | null; board?: Board }>("GET", "/sessions/" + activeId + "/live");
        if (cancelled || revision.current !== version) return;
        if (!phrasesUsed) {
          await refresh();
          return;
        }
        setSnap((previous) => {
          if (previous?.role !== "learner") return previous;
          const current = previous.sessions.find((s) => s.id === activeId && !s.finishedAt);
          if (!current) return previous;
          const changed = board && board.revision > (current.board?.revision ?? 0);
          if (!changed && JSON.stringify(current.phrasesUsed) === JSON.stringify(phrasesUsed)) return previous;
          const sessions = previous.sessions.map((s) => s === current ? { ...s, phrasesUsed, ...(changed ? { board } : {}) } : s);
          return { ...previous, sessions };
        });
      } catch (e) {
        if (e instanceof ApiError && e.status === 401 && !cancelled && version === revision.current) {
          bindClassroom(null);
          setSnap(null);
        }
        // 断网不打断聊天，下一次自动重试。
      } finally {
        pending = false;
      }
    }
    const timer = setInterval(() => void check(), 2_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [activeId, refresh]);

  const value = useMemo(() => ({ snap, error, act, clearError, retry, rememberBoard, selectStudent }), [snap, error, act, clearError, retry, rememberBoard, selectStudent]);
  return <DataContext value={value}>{children}</DataContext>;
}

export function useData(): Data {
  const data = use(DataContext);
  if (!data) throw new Error("useData 要在 DataProvider 里用");
  return data;
}
