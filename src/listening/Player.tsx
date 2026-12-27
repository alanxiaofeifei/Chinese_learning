import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { CLIPS, type ClipId } from "../../content/listeningClips.ts";
import { Icon } from "../components/Icon.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { loadClip } from "../loadClip.ts";

type Phase = "idle" | "loading" | "ready" | "blocked" | "failed";

/** 只显示测到的两段基频。中间送气和无声的部分不连线。 */
function Pitch() {
  const text = useText();
  return (
    <svg className="pitch" viewBox="0 0 320 132" role="img" aria-label={text("这次录音中，「你」后半段升高，「好」先降再略微回升。", "Here, 你 rises at the end and 好 dips, then rises slightly.", "Ở bản ghi này, cuối âm 你 đi lên, còn 好 hạ xuống rồi nhích lên.")}>
      {[30, 63, 96].map((y) => <path key={y} d={`M0 ${y} h320`} stroke="#ffffff35" strokeDasharray="4 5" />)}
      {[
        { start: 0.05, hz: [208, 206, 203, 201, 202, 200, 204, 222, 247, 265, 271] },
        { start: 0.69, hz: [197, 174, 153, 142, 145, 160, 177, 175] },
      ].map(({ start, hz }, i) => (
        <g key={start} fill={i ? "#8ce6d2" : "#ffcc66"}>
          <polyline points={hz.map((v, j) => `${(start + j * 0.04) * 320 / CLIPS.hello.end},${(290 - v) * 0.57 + 6}`).join(" ")}
            fill="none" stroke="currentColor" color={i ? "#8ce6d2" : "#ffcc66"} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <text x={i ? 250 : 78} y="122" textAnchor="middle" fontSize="20" fontWeight="600">{i ? "好" : "你"}</text>
        </g>
      ))}
    </svg>
  );
}

function Wave({ id }: { id: ClipId }) {
  return (
    <svg className="listen-wave" viewBox="0 0 300 88" aria-hidden="true">
      {Array.from(CLIPS[id].wave, (v, i) => {
        const h = parseInt(v, 36) + 1;
        return <rect key={i} x={i * 5 + 1} y={44 - h} width="3" height={h * 2} rx="1.5" />;
      })}
    </svg>
  );
}

/** 媒体随题目和说话人一起卸载。初听不露出原片自带的字幕。 */
export function Player({ id, revealed }: { id: ClipId; revealed: boolean }) {
  const text = useText();
  const node = useRef<HTMLMediaElement | null>(null);
  const attach = useCallback((media: HTMLMediaElement | null) => { node.current = media; }, []);
  const request = useRef<AbortController | null>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const playWanted = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const [ended, setEnded] = useState(false);
  const [slow, setSlow] = useState(false);
  const { start, end } = CLIPS[id];
  const audio = id === "hello";
  const showVideo = revealed && !audio && (phase === "ready" || phase === "blocked");

  useLayoutEffect(() => {
    const media = node.current!;
    const events = new AbortController();
    const { signal } = events;
    let frame: number;
    function paint() {
      cancelAnimationFrame(frame);
      if (cursor.current) cursor.current.style.left = (media.currentTime / media.duration || 0) * 100 + "%";
      if (!media.paused) frame = requestAnimationFrame(paint);
    }
    function stop() {
      playWanted.current = false;
      media.pause();
    }
    function leave(event: Event) {
      if (event.target instanceof Element && event.target.closest("a[href], .guide-launch, .guide-modal, .walk")) stop();
    }
    window.addEventListener("pagehide", stop, { signal });
    window.addEventListener("popstate", stop, { signal });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); }, { signal });
    document.addEventListener("focusin", leave, { signal });
    document.addEventListener("click", leave, { capture: true, signal });
    document.addEventListener("play", (e) => { if (e.target !== media) stop(); }, { capture: true, signal });
    media.addEventListener("playing", () => {
      if (!playWanted.current || document.hidden || document.querySelector(".guide-modal[open], .walk")) return stop();
      setEnded(false);
      setPlaying(true);
      setPlayed(true);
      paint();
    }, { signal });
    media.addEventListener("ended", () => { setEnded(true); setPlaying(false); }, { signal });
    media.addEventListener("pause", () => { setPlaying(false); paint(); }, { signal });
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
      stop();
      request.current?.abort();
    };
  }, [id]);

  async function toggle() {
    const media = node.current!;
    if (!media.paused) {
      playWanted.current = false;
      media.pause();
      return;
    }
    playWanted.current = true;
    if (phase === "idle" || phase === "failed") {
      const controller = new AbortController();
      request.current = controller;
      setPhase("loading");
      const timer = window.setTimeout(() => { controller.abort(); setPhase("failed"); }, 15000);
      try {
        await loadClip(media, "/listening/" + id, controller.signal);
        controller.signal.throwIfAborted();
      } catch {
        if (!controller.signal.aborted) setPhase("failed");
        controller.abort();
        return;
      } finally {
        clearTimeout(timer);
      }
    }
    setPhase("ready");
    if (!playWanted.current || document.hidden) return;
    media.playbackRate = slow ? 0.8 : 1;
    if (media.ended) media.currentTime = 0;
    try {
      await media.play();
    } catch (e) {
      if (request.current?.signal.aborted || !playWanted.current || (e instanceof DOMException && e.name === "AbortError")) return;
      if (e instanceof DOMException && e.name === "NotAllowedError") return setPhase("blocked");
      request.current?.abort();
      setPhase("failed");
    }
  }

  const captions = revealed && phase === "ready" ? "/listening/" + id + ".vtt" : undefined;
  return (
    <div className="listen-player">
      <div className={"listen-screen" + (showVideo ? " watching" : "")}>
        {audio ? <audio ref={attach} preload="none">
            <track kind="captions" label="原话" srcLang="zh" src={captions} />
          </audio> :
          <video ref={attach} playsInline disablePictureInPicture preload="none" aria-hidden="true">
            <track kind="captions" label="原话" srcLang="zh" src={captions} />
          </video>}
        {!showVideo && (
          <div className="listen-visual">
            <p>
              {audio && revealed ? <Ui inline zh="实测音高" en="Pitch" vi="Cao độ" /> :
                revealed ? <Ui inline zh="播放看原片" en="Play to watch" vi="Bấm phát để xem" /> :
                <Ui inline zh="先听，猜一猜" en="Listen first" vi="Nghe rồi đoán" />}
              <span>{(end - start).toFixed(1)} s</span>
            </p>
            <div className="listen-graph">
              {audio && revealed ? <Pitch /> : <Wave id={id} />}
              <span className="listen-cursor" ref={cursor} hidden={!playing} />
            </div>
          </div>
        )}
      </div>
      <div className="listen-controls">
        <button type="button" className="listen-play" disabled={phase === "loading"} onClick={() => void toggle()}>
          <Icon name={playing ? "pause" : played ? "repeat" : "play"} />
          {phase === "failed" ? <Ui zh="重试" en="Retry" vi="Thử lại" /> :
            phase === "loading" ? <Ui zh="加载中" en="Loading" vi="Đang tải" /> :
            playing ? <Ui zh="暂停" en="Pause" vi="Tạm dừng" /> :
            played && !ended ? <Ui zh="继续" en="Resume" vi="Nghe tiếp" /> :
            played ? <Ui zh="再听一次" en="Replay" vi="Nghe lại" /> :
              <Ui zh="播放原声" en="Play" vi="Nghe" />}
        </button>
        <button type="button" aria-pressed={slow} disabled={phase === "loading"} className="listen-speed"
          title={text("保持音高，切换语速", "Change speed and keep pitch", "Đổi tốc độ, giữ cao độ")}
          onClick={() => {
            node.current!.playbackRate = slow ? 1 : 0.8;
            setSlow(!slow);
          }}>
          <b>0.8×</b> <Ui zh="慢放" en="Slow" vi="Chậm" />
        </button>
      </div>
      {phase === "failed" && <p role="alert"><Ui zh="原声暂时没加载好。可以重试，或先看原话。" en="Clip unavailable. Retry or read the transcript." vi="Chưa tải được. Hãy thử lại hoặc xem lời thoại." /></p>}
      {phase === "blocked" && <p role="status"><Ui zh="准备好了，请再点一次播放。" en="Ready. Tap play again." vi="Đã sẵn sàng. Bấm phát lần nữa." /></p>}
    </div>
  );
}
