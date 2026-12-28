import { classroomKey } from "../classroom.ts";
import { useEffect, useRef, useState } from "react";
import type { Role } from "../../shared/types.ts";

const opened = new Set<string>();

function hasSeen(key: string) {
  if (opened.has(key)) return true;
  try {
    return localStorage.getItem(key) === "open";
  } catch {
    return false;
  }
}

/** 不把解锁状态存库。只记这台设备上这个身份有没有看过开门。 */
export function UnlockDoor({ floor, role }: { floor: number; role: Role }) {
  const key = classroomKey("door:" + role + ":" + floor);
  const door = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState(() => !window.IntersectionObserver || hasSeen(key) ? "seen" : "closed");

  useEffect(() => {
    const element = door.current;
    if (state !== "closed" || !element) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      if (hasSeen(key)) {
        setState("seen");
        return;
      }
      opened.add(key);
      try {
        localStorage.setItem(key, "open");
      } catch {
        // 隐私模式下仍然保证本次访问只播一次。
      }
      setState(matchMedia("(prefers-reduced-motion: reduce)").matches ? "seen" : "opening");
    });
    // 减弱动态时门本身隐藏，仍按闯关链接是否出现来记这一次。
    observer.observe(element.parentElement ?? element);
    return () => observer.disconnect();
  }, [state, key]);

  if (state === "seen") return null;
  return (
    <span ref={door} className={"door " + state} aria-hidden="true">
      <span onAnimationEnd={() => setState("seen")} />
      <span />
    </span>
  );
}
