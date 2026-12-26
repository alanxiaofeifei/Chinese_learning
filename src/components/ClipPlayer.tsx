import { useText } from "./Ui.tsx";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CLIPS, type ClipId } from "../../content/clips.ts";
import { FILMS } from "../../content/films.ts";
import type { Line } from "../../content/types.ts";
import { Icon } from "./Icon.tsx";
import { Gloss, Zh } from "./Zh.tsx";

const stages = {
  watch: { zh: "画面会自动停", en: "Silent clip, auto-pause", vi: "Phim câm sẽ tự dừng" },
  guess: { zh: "猜一猜", en: "Take a guess", vi: "Đoán thử" },
  speak: { zh: "轮流接话", en: "Take turns", vi: "Thay nhau nói" },
};
const controls = {
  waiting: { zh: "加载中，点此取消", en: "Loading · Cancel", vi: "Đang tải · Hủy" },
  first: { zh: "播放", en: "Play", vi: "Phát" },
  pause: { zh: "暂停", en: "Pause", vi: "Dừng" },
  resume: { zh: "继续播放", en: "Resume", vi: "Xem tiếp" },
  reveal: { zh: "看后半段", en: "Continue", vi: "Xem tiếp" },
  read: { zh: "看结尾", en: "Read the ending", vi: "Đọc đoạn kết" },
  reread: { zh: "再读一遍", en: "Reread", vi: "Đọc lại" },
  again: { zh: "重看", en: "Replay", vi: "Xem lại" },
};

function Speech({ line }: { line: Line }) {
  return <><Zh>{line.zh}</Zh><Gloss line={line} /></>;
}

export function ClipPlayer({ id }: { id: ClipId }) {
  const label = useText();
  const story = FILMS[id];
  const { seconds, pauseAt } = CLIPS[id];
  const [step, setStep] = useState<keyof typeof stages>("watch");
  const [playing, setPlaying] = useState(false);
  // WebKit 有时会在跳回片头后自动续播。即使 play 事件迟到，也要尊重最后一次暂停。
  const wantsPlay = useRef(false);
  const [waiting, setWaiting] = useState(false);
  const download = useRef<AbortController | null>(null);
  const [position, setPosition] = useState(0);
  const [text, setText] = useState(false);
  const [failed, setFailed] = useState(false);
  const [show, setShow] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const script = useRef<HTMLDivElement>(null);

  const pause = useCallback((video: HTMLVideoElement | null) => {
    wantsPlay.current = false;
    video?.pause();
  }, []);

  useEffect(() => {
    const video = media.current;
    const onHide = () => {
      if (!document.hidden) return;
      download.current?.abort();
      download.current = null;
      setWaiting(false);
      pause(video);
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      download.current?.abort();
      download.current = null;
      pause(video);
      if (video) {
        const src = video.getAttribute("src");
        video.removeAttribute("src");
        video.load();
        if (src?.startsWith("blob:")) URL.revokeObjectURL(src);
      }
    };
  }, [text, pause]);

  // 手机上点“用文字练”时原视频可能已滚出屏幕，直接把画面说明带回来。
  useLayoutEffect(() => {
    surface.current?.scrollIntoView({ block: "nearest" });
  }, [text, step]);
  useLayoutEffect(() => {
    if (show) script.current?.scrollIntoView({ block: "nearest" });
  }, [show]);

  function switchMode(error = false) {
    pause(media.current);
    setWaiting(false);
    setFailed(error);
    setPlaying(false);
    setShow(false);
    setText(!text);
    setPosition(0);
    setStep(text ? "watch" : step === "speak" ? "speak" : "guess");
  }

  // 有的网络只发整段视频，浏览器能顺播却只能跳到零秒。此时停在当前帧。
  useEffect(() => {
    const video = media.current;
    if (!video || !playing || step !== "watch") return;
    let frame: number | undefined;
    const checkTime = () => {
      // 重看时，浏览器可能仍送来上一轮的末帧。等跳转结束，只按当前播放位置判断。
      if (!wantsPlay.current || video.paused || video.seeking || video.currentTime < pauseAt) return;
      pause(video);
      const ranges = video.seekable;
      for (let i = 0; i < ranges.length; i++) {
        if (ranges.start(i) <= pauseAt && pauseAt <= ranges.end(i)) {
          video.currentTime = pauseAt;
          break;
        }
      }
      setStep("guess");
    };
    const checkFrame = () => {
      checkTime();
      if (!video.paused) frame = video.requestVideoFrameCallback(checkFrame);
    };
    // 能逐帧检查时，避免先闪过结局。旧浏览器用播放进度事件。
    if (typeof video.requestVideoFrameCallback === "function") frame = video.requestVideoFrameCallback(checkFrame);
    video.addEventListener("timeupdate", checkTime);
    return () => {
      if (frame !== undefined) video.cancelVideoFrameCallback(frame);
      video.removeEventListener("timeupdate", checkTime);
    };
  }, [playing, step, pauseAt, pause]);

  async function prepare(video: HTMLVideoElement) {
    const ext = video.canPlayType('video/webm; codecs="vp9"') ? ".webm" : ".mp4";
    const url = "/cinema/" + id + ext;
    const controller = new AbortController();
    download.current = controller;
    setWaiting(true);
    try {
      // 只在用户点播放后试读开头两字节。可分段就边下边播。
      // 若服务器发回的是整段，直接用这份数据，避免 WebKit 定位时再次请求出错。
      const response = await fetch(url, { headers: { Range: "bytes=0-1" }, signal: controller.signal });
      if (!response.ok) throw new Error("短片不可用");
      const file = response.status === 206 ? undefined : await response.blob();
      if (controller.signal.aborted || media.current !== video) return;
      video.src = file ? URL.createObjectURL(file) : url;
      play(video);
    } catch {
      if (!controller.signal.aborted && media.current === video) switchMode(true);
    } finally {
      if (download.current === controller) {
        download.current = null;
        setWaiting(false);
      }
    }
  }

  function play(video: HTMLVideoElement) {
    wantsPlay.current = true;
    void video.play().catch((e: unknown) => {
      if (media.current !== video || (e instanceof DOMException && e.name === "AbortError")) return;
      // 部分手机在下载后需要再点一次才能播放。
      if (e instanceof DOMException && e.name === "NotAllowedError") {
        if (video.paused) wantsPlay.current = false;
        return;
      }
      switchMode(true);
    });
  }

  function run() {
    setShow(false);
    if (text) {
      setStep(step === "guess" ? "speak" : "guess");
      return;
    }
    if (download.current) {
      download.current.abort();
      download.current = null;
      setWaiting(false);
      return;
    }
    const video = media.current!;
    if (!video.paused) {
      pause(video);
      return;
    }
    if (step === "speak") {
      setPosition(0);
      video.currentTime = 0;
      setStep("watch");
    }
    if (video.hasAttribute("src")) play(video);
    else void prepare(video);
  }

  const done = step === "speak";
  const action = text ? (done ? controls.reread : controls.read)
    : waiting ? controls.waiting : done ? controls.again : playing ? controls.pause
    : step === "guess" && position <= pauseAt ? controls.reveal : position > 0 ? controls.resume : controls.first;
  const line = step === "watch" ? story.before : done ? story.role : story.guess;

  return (
    <div className="film-player" data-step={step}>
      <div className="film-left">
        <div className="film-surface" ref={surface}>
          {text ? (
            <div className="film-reading">
              {failed && <p role="status">视频暂时播不了，先读画面说明。<Gloss line={{ en: "Video unavailable. Read the scene instead.", vi: "Chưa phát được phim. Hãy đọc mô tả cảnh." }} /></p>}
              <p><Speech line={done ? story.after : story.before} /></p>
            </div>
          ) : (
            <>
              <video ref={media} muted playsInline preload="none" width={490} height={360} poster={"/cinema/" + id + ".webp"}
                aria-label={label(story.title.zh, story.title.en, story.title.vi)}
                onPlay={(e) => {
                  if (!wantsPlay.current) e.currentTarget.pause();
                  setPlaying(!e.currentTarget.paused);
                }}
                onPause={() => setPlaying(false)}
                onError={(e) => { if (e.currentTarget.hasAttribute("src")) switchMode(true); }}
                onTimeUpdate={(e) => setPosition(Math.floor(e.currentTarget.currentTime))}
                onEnded={() => {
                  wantsPlay.current = false;
                  setPlaying(false);
                  setPosition(seconds);
                  setStep("speak");
                }} />
              {!waiting && !playing && step === "watch" && position === 0 && (
                <span className="play-symbol" aria-hidden="true"><Icon name="play" /></span>
              )}
              <progress aria-hidden="true" max={seconds} value={done ? seconds : position} />
            </>
          )}
          <button type="button" className="film-action" onClick={run}>
            <Icon name={done ? "repeat" : text ? "arrow" : playing || waiting ? "pause" : "play"} />
            {action.zh}<Gloss line={action} />
          </button>
        </div>
      </div>
      <div className="film-right">
        <h2>{story.title.zh}<small>默片 · {Math.round(seconds)} 秒</small><Gloss line={story.title} /></h2>
        <div aria-live="polite" aria-atomic="true">
          <div className="film-beat">
            <b>{done ? 3 : step === "watch" ? 1 : 2} / 3</b>
            <span>{stages[step].zh}<Gloss line={stages[step]} /></span>
          </div>
          <p className="film-task"><Speech line={line} /></p>
        </div>
        <div className="film-options">
          {done && (
            <button type="button" aria-expanded={show} onClick={() => setShow(!show)}>
              {show ? "收起示例" : "看对白示例"}
              <Gloss line={show ? { en: "Hide", vi: "Ẩn" } : { en: "Example", vi: "Ví dụ" }} />
            </button>
          )}
          <button type="button" onClick={() => switchMode()}>
            {text ? "回到视频" : "用文字练"}
            <Gloss line={text ? { en: "Video", vi: "Xem phim" } : { en: "Read", vi: "Đọc" }} />
          </button>
        </div>
        {show && (
          <div className="film-script" ref={script} role="status">
            <p><b>A</b><span><Speech line={story.a} /></span></p>
            <p><b>B</b><span><Speech line={story.b} /></span></p>
          </div>
        )}
      </div>
    </div>
  );
}
