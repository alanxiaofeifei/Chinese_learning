import { useLayoutEffect, useRef, useState } from "react";
import type { Language } from "../display.tsx";
import { loadClip } from "../loadClip.ts";
import { matchTime } from "./timeline.ts";

type Phase = "loading" | "ready" | "failed";

function covered() {
  return document.hidden || Boolean(document.querySelector(".walk, .guide-modal[open], .intro-script[open]"));
}

export function useFilm(lang: Language) {
  const media = useRef<HTMLVideoElement>(null);
  const [attempt, update] = useState(0);
  const [phase, set] = useState<Phase>("loading");
  const [time, tick] = useState(0);
  const [duration, length] = useState(0);
  const [playing, show] = useState(false);
  const [ended, finish] = useState(false);
  const [muted, mute] = useState(false);
  const cursor = useRef({ lang, at: 0, resume: true, ended: false });

  function pause() {
    cursor.current.resume = false;
    media.current?.pause();
  }
  async function play(video: HTMLVideoElement) {
    cursor.current.resume = true;
    try {
      await video.play();
      if (video === media.current && (!cursor.current.resume || covered())) pause();
    }
    catch (error) {
      if (video !== media.current) return;
      // 手机浏览器可能要求在影片就绪后再点一次播放。
      if (error instanceof DOMException && error.name === "AbortError") return;
      cursor.current.resume = false;
      show(false);
      if (!(error instanceof DOMException && error.name === "NotAllowedError")) set("failed");
    }
  }
  function jump(at: number) {
    const video = media.current;
    if (!video || phase !== "ready") return;
    video.currentTime = at;
    finish(false);
    tick(at);
  }
  function toggle() {
    const video = media.current;
    if (!video || phase !== "ready") return;
    if (!video.paused) return pause();
    if (ended || video.ended) jump(0);
    void play(video);
  }
  function retry() {
    cursor.current.resume = true;
    update((n) => n + 1);
  }

  useLayoutEffect(() => {
    const video = media.current!;
    const previous = cursor.current;
    const controller = new AbortController();
    const { signal } = controller;
    let ready = false;
    const stop = () => {
      previous.resume = false;
      video.pause();
    };
    const leave = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("a[href], .guide-launch, .guide-modal, .walk, form.login")) stop();
    };
    window.addEventListener("pagehide", stop, { signal });
    window.addEventListener("popstate", stop, { signal });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); }, { signal });
    document.addEventListener("click", leave, { capture: true, signal });
    document.addEventListener("focusin", leave, { signal });
    document.addEventListener("submit", leave, { capture: true, signal });
    document.addEventListener("play", (event) => { if (event.target !== video) stop(); }, { capture: true, signal });

    const timer = window.setTimeout(() => {
      controller.abort();
      set("failed");
    }, 30000);
    async function prepare() {
      // 同一帧关闭或换语言时不启动下载。
      await Promise.resolve();
      if (signal.aborted) return;
      try {
        set("loading");
        show(false);
        finish(false);
        await loadClip(video, "/guides/welcome-" + lang, signal);
        if (signal.aborted) return;
        const at = previous.ended ? video.duration : Math.min(video.duration, matchTime(previous.at, previous.lang, lang));
        video.currentTime = at;
        length(video.duration);
        tick(at);
        ready = true;
        finish(previous.ended);
        set("ready");
        if (previous.resume && !previous.ended && !covered()) {
          void play(video);
        }
      } catch {
        if (!signal.aborted) set("failed");
      } finally {
        clearTimeout(timer);
      }
    }
    void prepare();
    return () => {
      clearTimeout(timer);
      // 只保存上一个解码成功的位置。连续换语言时，中途取消的请求不会重置进度。
      if (ready) {
        previous.lang = lang;
        previous.at = video.currentTime;
        previous.ended = video.ended;
      }
      controller.abort();
    };
  }, [lang, attempt]);

  const events = {
    onPlay() {
      if (covered()) return pause();
      if (media.current?.paused) return;
      show(true);
      finish(false);
    },
    // WebKit 拖动或点对白跳转时，迟到的播放事件不能覆盖用户刚做的暂停。
    onPlaying() { if (covered()) pause(); },
    onSeeked() { if (!cursor.current.resume || covered()) pause(); },
    onPause() {
      if (!media.current?.paused) return;
      show(false);
      cursor.current.resume = false;
    },
    onEnded() { show(false); finish(true); cursor.current.resume = false; },
    onTimeUpdate() { if (media.current && phase === "ready") tick(media.current.currentTime); },
    onError() { if (phase === "ready") set("failed"); },
  };
  return { media, key: lang + attempt, phase, time, duration, playing, ended, muted, mute, events, retry, toggle, pause, jump,
    replayAt(at: number) {
      if (phase !== "ready" || !media.current) return;
      jump(at);
      void play(media.current);
    },
  };
}
