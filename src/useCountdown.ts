import { useEffect, useState } from "react";

/** 只按实际经过的时间倒数。标签页在后台时即使漏掉几个间隔，回来也会对齐。 */
export function useCountdown(duration: number, startNow = false) {
  const [left, setLeft] = useState(duration * 1000);
  const [end, setEnd] = useState<number | null>(() => startNow ? performance.now() + duration * 1000 : null);
  useEffect(() => {
    if (end === null) return;
    const tick = () => {
      const ms = Math.max(0, end - performance.now());
      setLeft(ms);
      if (!ms) setEnd(null);
    };
    const timer = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [end]);

  function start() {
    if (left > 0) setEnd(performance.now() + left);
  }
  function pause() {
    if (end === null) return;
    setLeft(Math.max(0, end - performance.now()));
    setEnd(null);
  }
  function reset() {
    setEnd(null);
    setLeft(duration * 1000);
  }
  const seconds = Math.ceil(left / 1000);
  return { seconds, running: end !== null, start, pause, reset };
}

export function clockLabel(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}
