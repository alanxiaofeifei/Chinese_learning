import { useLayoutEffect, useRef, useState } from "react";
import { SceneArt } from "../components/SceneArt.tsx";
import { Icon } from "../components/Icon.tsx";
import type { Language } from "../display.tsx";
import "./cover.css";

const title = { zh: "看介绍片", en: "Watch the intro", vi: "Xem giới thiệu" };
const duration = { zh: "0:43", en: "0:44", vi: "0:39" };
const loading = { zh: "正在准备…", en: "Loading…", vi: "Đang tải…" };
const retry = { zh: "加载失败，重试", en: "Couldn’t load. Retry", vi: "Chưa tải được. Thử lại" };

type State = "cover" | "loading" | "failed";

/** 登录页和指引共享一张封面，只有登录页会创建播放器。 */
export function Invitation({ lang, state = "cover" }: { lang: Language; state?: State }) {
  return <>
    <SceneArt id="conversation" />
    <span className="intro-invite">
      <span className={state === "failed" ? "intro-start" : "intro-start playable"}><Icon name={state === "failed" ? "repeat" : "play"} /></span>
      <span className="intro-caption" aria-live={state === "cover" ? undefined : "polite"}>{(state === "cover" ? title : state === "loading" ? loading : retry)[lang]}</span>
      <span className="intro-duration">{duration[lang]}</span>
    </span>
  </>;
}

export function playFromGuide() {
  const area = document.querySelector<HTMLElement>(".landing .welcome-picture");
  const control = area?.querySelector<HTMLButtonElement>(".intro-cover, .intro-toggle, .intro-status button");
  if (!area) return;
  area.scrollIntoView({ block: "nearest" });
  control?.focus({ preventScroll: true });
  if (area.querySelector("video")?.paused !== false) control?.click();
}

/** 原来的场景图就是封面。只有主动点击，才加载播放器、对白和当前语种的影片。 */
export function Intro({ lang }: { lang: Language }) {
  const [player, load] = useState<typeof import("./Player.tsx")>();
  const [state, set] = useState<State>("cover");
  const cover = useRef<HTMLButtonElement>(null);
  const restore = useRef(false);
  useLayoutEffect(() => {
    if (!player && restore.current) {
      restore.current = false;
      cover.current?.focus({ preventScroll: true });
    }
  }, [player]);
  async function open() {
    if (state === "loading") return;
    set("loading");
    try {
      const module = await import("./Player.tsx");
      if (document.hidden || document.querySelector(".guide-modal, .walk, form.login :focus")) return set("cover");
      load(module);
    } catch {
      set("failed");
    }
  }
  function close() {
    restore.current = true;
    set("cover");
    load(undefined);
  }
  return (
    <div className="welcome-picture" lang={lang === "zh" ? "zh-CN" : lang}>
      {player ? <player.Player lang={lang} close={close} /> : (
        <button type="button" ref={cover} className="intro-cover" onClick={() => void open()} aria-busy={state === "loading"}>
          <Invitation lang={lang} state={state} />
        </button>
      )}
    </div>
  );
}
