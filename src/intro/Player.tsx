import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon.tsx";
import { Overlay } from "../components/Overlay.tsx";
import { languages, type Language } from "../display.tsx";
import { clock, transcript } from "./timeline.ts";
import { useFilm } from "./useFilm.ts";
import "./player.css";

const sound = {
  zh: "六点半开聊介绍片，中文配音和字幕",
  en: "Chat at 6:30 with English voices and subtitles",
  vi: "Giới thiệu Hẹn lúc 6 rưỡi, lồng tiếng và phụ đề tiếng Việt",
};

type NativeMedia = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function Player({ lang, close }: { lang: Language; close: () => void }) {
  const t = (zh: string, en: string, vi: string) => ({ zh, en, vi })[lang];
  const film = useFilm(lang);
  const { media, phase, playing, muted, ended, time, duration } = film;
  const frame = useRef<HTMLDivElement>(null);
  const [reading, read] = useState(false);
  const [full, fullScreen] = useState(false);
  const [expandable, enable] = useState(false);
  useLayoutEffect(() => {
    const node = frame.current!;
    const video = media.current as NativeMedia;
    enable(Boolean(document.fullscreenEnabled || video.webkitEnterFullscreen));
    if (document.activeElement === document.body) node.focus({ preventScroll: true });
    const change = () => fullScreen(document.fullscreenElement === node);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, [media]);
  async function expand() {
    try {
      if (document.fullscreenElement === frame.current) await document.exitFullscreen();
      else if (document.fullscreenEnabled) await frame.current!.requestFullscreen();
      else (media.current as NativeMedia).webkitEnterFullscreen?.();
    } catch { enable(false); }
  }

  const toggle = playing ? t("暂停", "Pause", "Tạm dừng") : ended
    ? t("重播", "Replay", "Xem lại") : t("播放", "Play", "Phát");
  const text = t("查看对白", "Read transcript", "Xem lời thoại");
  const total = clock(Math.round(duration));
  const position = ended ? total : clock(time);
  return (
    <div className="intro-player" ref={frame} tabIndex={-1} role="group" aria-label={sound[lang]}>
      <div className="intro-screen">
        <video key={film.key} ref={media} playsInline preload="none" width={960} height={640}
          aria-label={sound[lang]} muted={muted} {...film.events}>
          <track kind="captions" label={languages[lang]} srcLang={lang} src={"/guides/welcome-" + lang + ".vtt"} />
        </video>
        {phase === "ready" ? (
          <button type="button" tabIndex={-1} aria-label={t("点画面", "Video", "Video") + " · " + toggle} className="intro-surface" onClick={film.toggle}>
            {!playing && (ended || time < 0.15) && <span><Icon name={ended ? "repeat" : "play"} /></span>}
          </button>
        ) : (
          <div className="intro-status" role="status">
            {phase === "loading" ? <><span className="intro-spinner" />{t("影片加载中…", "Loading video…", "Đang tải video…")}</> : <>
              <span>{t("暂时无法播放，可以先看对白。", "Video unavailable. You can read the transcript.", "Chưa phát được video. Bạn có thể đọc lời thoại.")}</span>
              <button type="button" onClick={film.retry}><Icon name="repeat" />{t("重试", "Try again", "Thử lại")}</button>
            </>}
          </div>
        )}
      </div>
      <div className="intro-controls">
        {phase === "ready" && <>
          <input className="intro-range" type="range" min="0" max={duration} step="0.1" value={time}
            aria-label={t("播放进度", "Seek", "Tua video")} aria-valuetext={position + " / " + total}
            onChange={(e) => film.jump(e.currentTarget.valueAsNumber)} />
          <button type="button" className="intro-toggle" aria-label={toggle} onClick={film.toggle}>
            <Icon name={playing ? "pause" : ended ? "repeat" : "play"} />
          </button>
          <button type="button" className="intro-sound" onClick={() => film.mute(!muted)}
            aria-label={muted ? t("打开声音", "Unmute", "Bật tiếng") : t("静音", "Mute", "Tắt tiếng")}>
            <Icon name={muted ? "silent" : "volume"} />
          </button>
          <span className="intro-time">{position} <span>/ {total}</span></span>
        </>}
        <button type="button" className="intro-text" aria-label={text} aria-haspopup="dialog"
          onClick={() => { film.pause(); read(true); }}>
          <Icon name="book" /> <span>{t("对白", "Transcript", "Lời thoại")}</span>
        </button>
        {phase === "ready" && expandable && (
          <button type="button" className="intro-expand" onClick={() => void expand()}
            aria-label={full ? t("退出全屏", "Exit full screen", "Thoát toàn màn hình") : t("全屏", "Full screen", "Toàn màn hình")}>
            <Icon name={full ? "collapse" : "expand"} />
          </button>
        )}
        <button type="button" className="intro-stop" onClick={close}
          aria-label={t("关闭介绍片", "Close video", "Đóng video")}><Icon name="close" /></button>
      </div>
      {reading && (
        <Overlay label={text} className="intro-script" onClose={() => read(false)}>
          <h2 data-initial-focus tabIndex={-1}>{text}</h2>
          {phase === "ready" && <p>{t("点一句，从这里开始听。", "Choose a line to play from there.", "Bấm vào một câu để nghe từ đó.")}</p>}
          {transcript(lang).map(({ at, text: line }, i) => {
            const content = <>
              <strong>{i % 2 ? t("教练", "Coach", "Người hướng dẫn") : t("学员", "Learner", "Học viên")} · {clock(at)}</strong>
              {line}
            </>;
            return phase === "ready"
              ? <button type="button" key={at} onClick={() => { read(false); film.replayAt(at); }}>{content}</button>
              : <div key={at} className="intro-line">{content}</div>;
          })}
        </Overlay>
      )}
    </div>
  );
}
