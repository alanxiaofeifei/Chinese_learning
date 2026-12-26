import { Ui, useText } from "../components/Ui.tsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { changes, latestChange } from "../../content/changelog.ts";
import { Icon } from "../components/Icon.tsx";
import { ReleaseNotes } from "../components/ReleaseNotes.tsx";
import { languages, type Language } from "../display.tsx";
import { Intro } from "../intro/Intro.tsx";
import "./preview.css";
import { KEY } from "../updates.ts";

export function UpdatesPage({ seen, markSeen }: { seen: string | null; markSeen: (id: string) => void }) {
  // 保留进入页面时的标记，读完离开再进来才消失。
  const [firstRead] = useState(() => changes.findIndex((item) => item.id === seen));
  useEffect(() => {
    try {
      localStorage.setItem(KEY, latestChange);
    } catch {
      // 禁用存储时仍可在这次访问中记住已读。
    }
    markSeen(latestChange);
  }, [markSeen]);

  return (
    <article className="updates">
      <h1><Ui inline zh="最近更新" en="Updates" vi="Cập nhật" /></h1>
      <ol>
        {changes.map((item, i) => (
          <li key={item.id}>
            <time dateTime={item.date}>{item.date}</time>
            {(firstRead < 0 || i < firstRead) && <span className="fresh">新</span>}
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
            {item.id === "5.18" && <IntroPreview />}
            {item.id === "5.10" && <BoardGuide />}
            {item.id === "finish-summary" && <ReleaseNotes />}
            <Link to={item.to}><Ui inline zh={item.action} en={item.en} vi={item.vi} /> <span aria-hidden="true">→</span></Link>
            {item.id === "5.13" && (
              <p>想交换角色时，可以先读<a href="https://github.com/alanxiaofeifei/Chinese_learning/blob/main/docs/VIETNAMESE-PLAN.md"
                target="_blank" rel="noopener noreferrer"><Ui inline zh="越南语试课规划" en="Vietnamese lesson plan" vi="Kế hoạch dạy thử tiếng Việt" /></a>。12 个本地场景和两段对话供讨论，越南语课还没开。</p>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}

/** 预览的语言只在本页有效，不改变登录页或课堂偏好。 */
function IntroPreview() {
  const [open, setOpen] = useState(false);
  const [language, choose] = useState<Language>("zh");
  const text = useText();
  return (
    <details className="intro-preview" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary><Ui inline zh="看首页介绍片" en="Watch the intro" vi="Xem video giới thiệu" /></summary>
      {open && <>
        <div role="group" aria-label={text("影片语言", "Video language", "Ngôn ngữ video")}>
          {(Object.keys(languages) as Language[]).map((lang) => (
            <button type="button" lang={lang} key={lang} aria-pressed={language === lang}
              onClick={() => choose(lang)}>{languages[lang]}</button>
          ))}
        </div>
        <Intro lang={language} />
      </>}
    </details>
  );
}

function BoardGuide() {
  const [open, setOpen] = useState(false);
  return (
    <details className="board-guide" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary><Ui zh="看 26 秒演示 · 从板书到复习" en="Watch a 26-second demo" vi="Xem hướng dẫn 26 giây" /></summary>
      {open && <GuideVideo />}
      <p id="board-guide-steps">教练在共享的标签页写黑板。点“放大”继续写，按 Esc 回到原题。等到“已保存”再关页。学员从首页点“回看课堂黑板”，选一句，点“换一句”或“问 AI”。</p>
    </details>
  );
}

function GuideVideo() {
  const text = useText();
  const media = useRef<HTMLVideoElement>(null);
  const pending = useRef<AbortController | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");

  useEffect(() => {
    const video = media.current!;
    function stop() {
      pending.current?.abort();
      pending.current = null;
      video.pause();
    }
    function hide() {
      if (!document.hidden) return;
      stop();
      setState((current) => current === "loading" ? "idle" : current);
    }
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      stop();
      if (video.src) URL.revokeObjectURL(video.src);
    };
  }, []);

  async function start() {
    const video = media.current;
    if (!video || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setState("loading");
    try {
      // WebKit 直接读取整段响应时可能停在开头。点击后只取一次，使用本地地址播放和拖动。
      const ext = video.canPlayType('video/webm; codecs="vp9"') ? "webm" : "mp4";
      const response = await fetch("/guides/blackboard." + ext, {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30_000)]),
      });
      if (!response.ok) throw new Error();
      const file = await response.blob();
      if (controller.signal.aborted || media.current !== video) return;
      if (video.src) URL.revokeObjectURL(video.src);
      video.src = URL.createObjectURL(file);
      setState("ready");
      video.focus({ preventScroll: true });
      await video.play();
    } catch (error) {
      if (controller.signal.aborted || media.current !== video) return;
      // 有些手机要求再点一次原生播放键。
      if (error instanceof DOMException && error.name === "NotAllowedError" && video.src) return;
      setState("failed");
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  return (
    <div className="guide-screen">
      <video ref={media} controls={state === "ready"} tabIndex={state === "ready" ? 0 : -1}
        playsInline muted preload="none" width={1280} height={940} poster="/guides/blackboard.webp"
        aria-label={text("课堂黑板和学员复习的无声演示", "Silent demo of class notes and review", "Video không tiếng về bảng và cách ôn tập")} aria-describedby="board-guide-steps" />
      {state !== "ready" && (
        <button type="button" aria-disabled={state === "loading"} onClick={() => void start()}>
          <span aria-live="polite">
            <Icon name="play" />
            {state === "loading" ? <Ui zh="正在加载…" en="Loading…" vi="Đang tải…" />
              : state === "failed" ? <Ui zh="播放失败，重试" en="Retry" vi="Thử lại" />
              : <Ui zh="播放演示" en="Play demo" vi="Xem thử" />}
          </span>
        </button>
      )}
    </div>
  );
}
