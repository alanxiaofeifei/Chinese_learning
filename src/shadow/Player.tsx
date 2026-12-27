import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { practicePinyin, type Readings } from "../../shared/practicePinyin.ts";
import { Link, useLocation } from "react-router";
import { useData } from "../data.tsx";
import { referenceTrack } from "../components/Player.tsx";
import { Icon } from "../components/Icon.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { SceneArt } from "../components/SceneArt.tsx";
import { idle, readOptions, settingsKey, ShadowPlayer, type Options } from "./playback.ts";
import type { Deck } from "./deck.ts";
import type { Passage } from "../../content/shadow.ts";

const nativeReadings: Readings = import.meta.env.SHADOW_READINGS;

function Credit({ p }: { p: Passage }) {
  const { author, title, license, commons, youtube } = p.source;
  return (
    <p>
      {author} · <a href={"https://commons.wikimedia.org/?curid=" + commons} target="_blank" rel="noreferrer">{title}</a>
      {" · "}<a href={"https://creativecommons.org/licenses/by/" + license.slice(-3) + "/"} target="_blank" rel="noreferrer">{license}</a>
      {youtube && <> · <a href={"https://www.youtube.com/watch?v=" + youtube + "&t=" + Math.floor(p.lines[0]!.start) + "s"} target="_blank" rel="noreferrer">YouTube ↗</a></>}
    </p>
  );
}

function Notes({ deck }: { deck: Deck }) {
  const sources = [...new Set(deck.lines.flatMap(({ source }) => source ? [source] : []))];
  return (
    <details className="shadow-notes">
      <summary><Ui inline zh="跟读提示与来源" en="Tips & credits" vi="Cách luyện và nguồn" /></summary>
      {deck.tip && <p><Ui {...deck.tip} /></p>}
      <p><Ui zh="先听一遍。再落后半拍，跟着说。想单独模仿就把间隔调长。" en="Listen once, then speak a beat behind. Increase the gap to practise on your own." vi="Nghe một lần, rồi nói đuổi chậm hơn nửa nhịp. Tăng khoảng nghỉ để tự nói lại." /></p>
      {sources.length > 0 && <p><Ui zh="原片节选，已分句、调音量并转码。文字按口语整理。" en="Speech excerpts split, levelled and transcoded. Text follows the voices." vi="Trích lời nói, tách câu, cân chỉnh âm lượng và chuyển định dạng. Lời ghi theo giọng nói." /></p>}
      {sources.map((p) => <Credit key={p.id} p={p} />)}
    </details>
  );
}

function Settings({ options, update }: { options: Options; update: (o: Options) => void }) {
  const text = useText();
  return (
    <div className="shadow-settings">
      <div role="group" className="shadow-mode" aria-label={text("重复", "Repeat", "Lặp lại")}>
        {([1, 3, "loop"] as const).map((v) =>
          <button key={v} type="button" aria-pressed={options.repeats === v} onClick={() => update({ ...options, repeats: v })}>
            {v === "loop" ? <><span aria-hidden="true">∞</span><Ui zh="循环" en="Loop" vi="Lặp mãi" /></>
              : <Ui zh={v + " 遍"} en={v === 1 ? "Once" : "3 times"} vi={v + " lần"} />}
          </button>)}
      </div>
      <div className="shadow-ranges">
        <label><Ui zh="语速" en="Speed" vi="Tốc độ" /><b>{options.speed}×</b>
          <input type="range" min="0.6" max="1.25" step="0.05" value={options.speed} aria-valuetext={options.speed + "×"}
            onChange={(e) => update({ ...options, speed: e.currentTarget.valueAsNumber })} />
        </label>
        <label><Ui zh="间隔" en="Gap" vi="Khoảng nghỉ" /><b>{options.gap} s</b>
          <input type="range" min="0" max="5" step="0.5" value={options.gap} aria-valuetext={options.gap + " s"}
            onChange={(e) => update({ ...options, gap: e.currentTarget.valueAsNumber })} />
        </label>
      </div>
    </div>
  );
}

function usePlayer(deck: Deck, open: boolean) {
  const audio = useRef<HTMLAudioElement>(null);
  const player = useRef<ShadowPlayer | null>(null);
  const [state, setState] = useState(idle);
  const [options, setOptions] = useState(readOptions);
  const { key } = useLocation();
  useLayoutEffect(() => {
    const current = new ShadowPlayer(audio.current!, setState, readOptions());
    player.current = current;
    const pause = () => { if (document.hidden) current.pause(); };
    const leave = () => current.stop();
    const guide = () => { if (document.querySelector(".guide-modal[open], .walk-card")) current.pause(); };
    const observer = new MutationObserver(guide);
    observer.observe(document.body, { childList: true });
    document.addEventListener("visibilitychange", pause);
    window.addEventListener("pagehide", leave);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pause);
      window.removeEventListener("pagehide", leave);
      current.dispose();
      player.current = null;
    };
  }, []);
  useLayoutEffect(() => { player.current?.setSources(deck.lines.map((l) => l.src)); }, [deck.lines]);
  useLayoutEffect(() => { if (open) player.current?.stop(); }, [open]);
  useLayoutEffect(() => { player.current?.stop(); }, [key]);
  function update(o: Options) {
    player.current?.setOptions(o);
    setOptions(o);
    try { localStorage.setItem(settingsKey, JSON.stringify(o)); } catch { /* 当前页仍生效。 */ }
  }
  return { audio, player, state, options, update };
}

function Transport({ player, state, options, count, total, rail }: {
  player: RefObject<ShadowPlayer | null>; state: typeof idle; options: Options;
  count: number; total: number; rail: RefObject<HTMLDivElement | null>;
}) {
  const text = useText();
  const { stage, index, round } = state;
  const playing = stage === "gap" || stage === "loading" || stage === "speaking";
  const active = playing || stage === "paused" || stage === "failed";
  const label = playing ? text("暂停", "Pause", "Tạm dừng") : stage === "failed" ? text("重试", "Retry", "Thử lại") : text("继续", "Resume", "Tiếp tục");
  const status = stage === "gap" ? text("跟读", "Speak", "Nói theo") + " " + state.seconds + "s"
    : stage === "paused" ? text("已暂停", "Paused", "Đã dừng")
    : stage === "ended" ? text("播完了", "Done", "Đã xong")
    : stage === "failed" ? text("重试", "Retry", "Thử lại")
    : stage === "idle" ? text("点句子听", "Tap a line", "Bấm từng câu")
    : stage === "loading" ? text("加载中", "Loading", "Đang tải")
    : state.full ? text("全文", "Full text", "Cả bài") : text("单句", "One line", "Một câu");
  return (
    <div className="shadow-transport" ref={rail}>
      <button type="button" className="shadow-all" onClick={() => player.current?.all()} disabled={!count}>
        <Icon name={active ? "repeat" : "play"} />
        {active ? <Ui zh="从头连读" en="Restart all" vi="Đọc từ đầu" /> : <Ui zh="全文连读" en="Play all" vi="Đọc cả bài" />}
      </button>
      <div className="shadow-status">
        <strong>{index + 1} / {total}{active && options.repeats === 3 && <> · {round} / 3</>}</strong>
        <span>{status}</span>
      </div>
      {active && <>
        <button type="button" className="shadow-toggle" aria-label={label} title={label}
          onClick={() => playing ? player.current?.pause() : player.current?.resume()}>
          <Icon name={playing ? "pause" : "play"} />
        </button>
        <button type="button" className="shadow-stop" aria-label={text("停止", "Stop", "Dừng hẳn")} title={text("停止", "Stop", "Dừng hẳn")} onClick={() => player.current?.stop()}>
          <span aria-hidden="true" />
        </button>
      </>}
    </div>
  );
}

export function Practice({ deck, open, edit, pick }: {
  deck: Deck; open: boolean; edit: (index: number) => void; pick: () => void;
}) {
  const text = useText();
  const { snap } = useData();
  const { audio, state, options, player, update } = usePlayer(deck, open);
  const { lines } = deck;
  const { stage, index } = state;
  const selected = useRef<HTMLLIElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  const count = lines.filter((l) => l.src).length;
  const started = stage !== "idle" && stage !== "ended";
  useLayoutEffect(() => {
    if (!started || !selected.current) return;
    const row = selected.current;
    const rect = row.getBoundingClientRect();
    const top = (rail.current?.getBoundingClientRect().height ?? 0) + 16;
    if (rect.top < top || rect.bottom > innerHeight - 8) {
      const margin = Math.max(0, (innerHeight - top - rect.height) / 2);
      window.scrollBy(0, rect.top - top - margin);
    }
  }, [started, index]);
  function progress() {
    const el = audio.current;
    const fraction = el?.duration ? el.currentTime / el.duration : 0;
    wave.current?.style.setProperty("--elapsed", fraction * 100 + "%");
  }
  return (
    <div className="shadow-grid" data-stage={stage}>
      <section className="shadow-desk">
        <audio ref={audio} preload="none" onTimeUpdate={progress} onLoadStart={progress}>
          <track kind="captions" srcLang="zh" label="中文" src={referenceTrack(lines[index]!.zh, lines[index]!.duration)} />
        </audio>
        <div className="shadow-cover">
          <SceneArt id={deck.picture} />
          <div>
            <h2>{deck.book ? deck.title.zh : <Ui {...deck.title} />}</h2>
            <button type="button" onClick={pick} className="shadow-pick" aria-haspopup="dialog"><Icon name="swap" /><Ui zh="换课文" en="Switch text" vi="Đổi bài" /></button>
          </div>
          <div className="shadow-wave" aria-hidden="true" ref={wave} />
        </div>
        <Settings options={options} update={update} />
        <Notes deck={deck} />
      </section>
      <section className="shadow-paper" aria-label={text("逐句跟读", "Shadow each line", "Nói theo từng câu")}>
        <Transport player={player} state={state} options={options} count={count} total={lines.length} rail={rail} />
        {options.repeats !== 1 && <p className="shadow-hint">
          {options.repeats === "loop" ? <Ui inline zh="点一句循环这句，点全文循环整篇。" en="Tap a line to loop it, or Play all to loop the text." vi="Bấm một câu để lặp câu đó, hoặc Đọc cả bài để lặp toàn bài." />
            : <Ui inline zh="每句播三遍，再换下一句。" en="Each line plays three times." vi="Mỗi câu phát ba lần." />}
        </p>}
        {count < lines.length && <p className="shadow-hint">
          {!count && deck.owner && deck.owner !== snap?.role ?
            <Ui zh="本课还没录音。请教练给想练的句子配音，或先换一篇有原声的课文。"
              en="Ask your coach to record this lesson, or switch to a recorded text for now."
              vi="Hãy nhờ người hướng dẫn thu các câu muốn tập hoặc đổi sang bài đã có tiếng." /> :
          <Ui zh={count ? "已有 " + count + " 句原声，连读跳过缺音的句子。" : "还缺真人原声。点一句添加示范。"}
            en={count ? count + " lines have audio. Play all skips silent lines." : "No audio yet. Tap a line to add a voice."}
            vi={count ? count + " câu có âm thanh. Đọc cả bài sẽ bỏ qua câu chưa có tiếng." : "Chưa có giọng mẫu. Bấm một câu để thêm."} />}
          {!count && <Link className="shadow-try" to="/shadow"><Icon name="play" /><Ui inline zh="先听真人聊火锅" en="Try a hot pot interview" vi="Thử nghe chuyện ăn lẩu" /></Link>}
        </p>}
        <ol className="shadow-lines">
          {lines.map(({ zh, slot, src, translation, record }, i) => {
            const current = i === index;
            return <li key={i} ref={current ? selected : undefined} className={current ? "current" : undefined}>
              <button type="button" className="shadow-play" onClick={() => src ? player.current?.single(i, Boolean(document.querySelector(".walk-card"))) : edit(i)}
                aria-current={current ? "true" : undefined}>
                <span className="shadow-number" aria-hidden="true">
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {current && stage === "speaking" ? <span className="shadow-bars"><i /><i /><i /></span>
                    : <Icon name={src ? "play" : "note"} />}
                </span>
                <span className="shadow-word">
                  <span className="sr-only">{src ? text("播放", "Play", "Phát") : text("查看录音", "Audio", "Âm thanh")} {i + 1} · </span>
                  <Zh preset={!deck.book && !deck.lesson ? practicePinyin(zh, nativeReadings) : undefined}>{zh}</Zh>
                  {translation && <Gloss line={translation} />}
                  {!src && <span className="shadow-missing"><Ui inline zh="待配音" en="Needs audio" vi="Chưa có âm thanh" /></span>}
                </span>
              </button>
              {slot && src && <button type="button" className="link shadow-manage" onClick={() => edit(i)}>
                <Icon name="volume" />{record ? <Ui inline zh="查看录音" en="Audio" vi="Bản ghi" /> : <Ui inline zh="另配原声" en="Add a voice" vi="Thêm giọng" />}
              </button>}
              {current && stage === "failed" && <p className="danger" role="alert">
                <Ui zh="播放中断。检查网络后点播放重试，或选下一句。" en="Playback stopped. Check your connection and tap Play to retry, or pick another line." vi="Phát bị gián đoạn. Kiểm tra mạng rồi bấm phát lại hoặc chọn câu khác." />
              </p>}
            </li>;
          })}
        </ol>
      </section>
    </div>
  );
}
