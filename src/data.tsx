import { createContext, type ReactNode, use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Snapshot } from "../shared/types.ts";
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
  clearError: () => void;
}

const DataContext = createContext<Data | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [snap, setSnap] = useState<Snapshot | null>();
  const [error, setError] = useState<string | null>(null);
  const clearError = useCallback(() => setError(null), []);

  const revision = useRef(0);
  const refresh = useCallback(async () => {
    const version = ++revision.current;
    try {
      const next = await api<Snapshot>("GET", "/state");
      if (revision.current !== version) return;
      cleanDrafts(next.sessions.find((s) => !s.finishedAt)?.id);
      setSnap(next);
    } catch (e) {
      if (revision.current !== version) return;
      if (e instanceof ApiError && e.status === 401) setSnap(null);
      else throw e;
    }
  }, []);

  const act = useCallback<Data["act"]>(
    async (run) => {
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

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- setState 在请求返回之后才执行，不会同步触发渲染
    refresh().catch((e: Error) => setError(e.message));
  }, [refresh]);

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

  // 学员在课堂里时只取当前场次的勾选，收工才整页同步。隐藏的标签不轮询。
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
        const { phrasesUsed } = await api<{ phrasesUsed: string[] | null }>("GET", "/sessions/" + activeId + "/live");
        if (cancelled || revision.current !== version) return;
        if (!phrasesUsed) {
          await refresh();
          return;
        }
        setSnap((previous) => {
          if (previous?.role !== "learner") return previous;
          const current = previous.sessions.find((s) => s.id === activeId && !s.finishedAt);
          if (!current || JSON.stringify(current.phrasesUsed) === JSON.stringify(phrasesUsed)) return previous;
          const sessions = previous.sessions.map((s) => s === current ? { ...s, phrasesUsed } : s);
          return { ...previous, sessions };
        });
      } catch (e) {
        if (e instanceof ApiError && e.status === 401 && !cancelled && version === revision.current) setSnap(null);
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

  const value = useMemo(() => ({ snap, error, act, clearError }), [snap, error, act, clearError]);
  return <DataContext value={value}>{children}</DataContext>;
}

export function useData(): Data {
  const data = use(DataContext);
  if (!data) throw new Error("useData 要在 DataProvider 里用");
  return data;
}
