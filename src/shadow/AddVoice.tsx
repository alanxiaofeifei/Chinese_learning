import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import type { Role } from "../../shared/types.ts";
import { consent } from "../../content/voiceCopy.ts";
import { MAX_SECONDS, VOICE_RATE } from "../../shared/voice.ts";
import { Overlay } from "../components/Overlay.tsx";
import { Voice, upload } from "../components/Voice.tsx";
import { referenceTrack } from "../components/Player.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { Icon } from "../components/Icon.tsx";
import type { Deck } from "./deck.ts";
import { decodeVoice, wavClip } from "./audioFile.ts";

function PickFile({ accept }: { accept: (data: Float32Array) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [state, set] = useState<"idle" | "loading" | "error">("idle");
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  async function load(file: File) {
    set("loading");
    document.querySelectorAll("audio").forEach((el) => el.pause());
    try {
      const samples = await decodeVoice(file);
      if (mounted.current) { set("idle"); accept(samples); }
    } catch { if (mounted.current) set("error"); }
  }
  return (
    <div className="shadow-file">
      <input type="file" hidden ref={input} accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm" onChange={(e) => {
        const f = e.target.files?.[0]; e.target.value = ""; if (f) void load(f);
      }} />
      <button type="button" onClick={() => input.current?.click()} disabled={state === "loading"}>
        <Icon name="volume" />{state === "loading" ? <Ui zh="读取中…" en="Opening…" vi="Đang mở…" /> :
          <Ui zh="选录音文件" en="Choose audio" vi="Chọn tệp ghi âm" />}
      </button>
      {state === "error" && <p role="alert" className="danger">
        <Ui zh="读不了这个文件，请试 MP3 或 WAV。时长 0.25 秒至 3 分钟，最大 32 MB。" en="Try MP3 or WAV, 0.25 seconds to 3 minutes, up to 32 MB." vi="Thử MP3 hoặc WAV, từ 0,25 giây đến 3 phút, tối đa 32 MB." />
      </p>}
      <details><summary><Ui inline zh="只选获授权的真人录音 · ≤ 3 分钟" en="Authorised human voices only · ≤ 3 min" vi="Chỉ dùng giọng thật được cấp phép · ≤ 3 phút" /></summary><Ui {...consent} /></details>
    </div>
  );
}

interface Props {
  deck: Deck;
  close: () => void;
  refresh?: () => Promise<void>;
}

export function AddVoice({ deck, close, refresh, role, index, select }: Props & { role: Role; index: number; select: (index: number) => void }) {
  const text = useText();
  const line = deck.lines[index]!;
  const owner = deck.owner ?? line.record?.owner ?? role;
  const [status, update] = useState<"draft" | "idle" | "busy">("idle");
  const leave = (next: () => void) => {
    if (status === "busy") return;
    if (status !== "draft" || window.confirm(text("放弃这句未保存的录音？", "Discard this unsaved recording?", "Bỏ bản thu chưa lưu của câu này?"))) next();
  };
  return (
    <Overlay className="shadow-dialog" label={text("本句示范", "Voice sample", "Giọng mẫu")} onClose={() => leave(close)}>
      <h2 tabIndex={-1} data-initial-focus><Ui inline zh="本句示范" en="Voice sample" vi="Giọng mẫu" /> · {index + 1} / {deck.lines.length}</h2>
      <p className="shadow-caption"><Zh>{line.zh}</Zh>{line.translation && <Gloss line={line.translation} />}</p>
      {!line.record && owner !== role && <p><Ui zh="这句还没有录音。教练可以在这里添加示范，先试试原声课文吧。" en="Your coach can add a voice here. Try one of the audio texts for now." vi="Người hướng dẫn có thể thêm giọng mẫu tại đây. Hãy thử bài có sẵn âm thanh trước." />
        <Link to="/shadow" className="shadow-try"><Icon name="play" /><Ui inline zh="去听原声" en="Try recorded lines" vi="Nghe bài có giọng thật" /></Link></p>}
      {owner === role && <p><Ui zh="说出上面这句，或选对应的真人录音。试听后点保存，两个人都能听。" en="Record this line or choose a matching human voice. Preview and save to share with your partner." vi="Thu câu trên hoặc chọn bản ghi giọng thật khớp với câu. Nghe thử rồi lưu để cả hai cùng nghe." /></p>}
      <Voice onStatus={update} slot={line.slot!} owner={owner} seconds={MAX_SECONDS} reference={line.zh}
        external={refresh && { record: line.record, refresh }}
        filePicker={(ready) => <PickFile accept={(data) => ready(wavClip(data))} />}
        label={{ zh: "真人示范", en: "Voice sample", vi: "Giọng mẫu" }} />
      <div className="row">
        <button type="button" className="primary" disabled={status === "busy"} onClick={() => leave(close)}><Ui zh="回去跟读" en="Back to practice" vi="Quay lại luyện" /></button>
        {index + 1 < deck.lines.length && <button type="button" disabled={status === "busy"} onClick={() => leave(() => select(index + 1))}>
          <Ui zh="下一句" en="Next line" vi="Câu tiếp" /><Icon name="arrow" />
        </button>}
      </div>
    </Overlay>
  );
}

function Split({ data, deck, refresh, done, lock }: {
  data: Float32Array; deck: Deck; refresh: () => Promise<void>; done: () => void; lock: (value: boolean) => void;
}) {
  const text = useText();
  const audio = useRef<HTMLAudioElement>(null);
  const [cuts, mark] = useState<number[]>([0]);
  const [failed, warn] = useState(false);
  const [progress, setProgress] = useState(0);
  const [saving, save] = useState(false);
  const [tooShort, reject] = useState(false);
  const [selected, listen] = useState<number>();
  const audition = useRef<HTMLAudioElement>(null);
  const clip = useRef("");
  const live = useRef(false);
  const lines = deck.lines;
  const count = lines.length;
  const end = data.length / VOICE_RATE;
  const complete = cuts.length === count;
  const limits = [...cuts, end];
  useEffect(() => {
    const el = audio.current!;
    const src = URL.createObjectURL(wavClip(data));
    el.src = src;
    live.current = true;
    return () => {
      live.current = false;
      el.pause();
      URL.revokeObjectURL(src);
      if (clip.current) URL.revokeObjectURL(clip.current);
    };
  }, [data]);

  function preview(i: number) {
    // 直接试听准备保存的样本。靠 timeupdate 截停会多听到下一句的开头。
    const el = audition.current!;
    audio.current!.pause();
    el.pause();
    if (clip.current) URL.revokeObjectURL(clip.current);
    clip.current = URL.createObjectURL(wavClip(data, limits[i], limits[i + 1]));
    el.src = clip.current;
    listen(i);
    void el.play().catch(() => { /* 保留原生播放按钮。 */ });
  }

  function split() {
    const at = Math.round(audio.current!.currentTime * 1000) / 1000;
    if (at - cuts.at(-1)! < 0.25 || end - at < 0.25 * (count - cuts.length)) {
      reject(true); return;
    }
    reject(false);
    if (cuts.length + 1 === count) audio.current!.pause();
    mark([...cuts, at]);
  }

  async function store() {
    if (saving || !complete) return;
    audio.current!.pause();
    audition.current!.pause();
    lock(true); save(true); warn(false);
    try {
      for (let i = progress; i < count; i++) {
        if (!live.current) return;
        const row = lines[i]!;
        // 不覆盖先前添加的示范。冲突时停止并读取另一端刚保存的版本。
        if (!row.record) await upload(row.slot!, "", wavClip(data, limits[i], limits[i + 1]));
        setProgress(i + 1);
      }
      await refresh();
      if (live.current) done();
    } catch {
      await refresh();
      warn(true);
    } finally { lock(false); save(false); }
  }

  return (
    <div className="shadow-split">
      <audio ref={audio} controls hidden={complete} preload="auto" aria-label={text("全文试听", "Preview text", "Nghe thử cả bài")}>
        <track kind="captions" label="中文" srcLang="zh" src={referenceTrack(lines.map((l) => l.zh).join(" "), end * 1000)} />
      </audio>
      <audio ref={audition} controls hidden={selected === undefined} aria-label={text("单句试听", "Preview line", "Nghe thử một câu")}>
        <track kind="captions" label="中文" srcLang="zh" src={selected === undefined ? undefined :
          referenceTrack(lines[selected]!.zh, (limits[selected + 1]! - limits[selected]!) * 1000)} />
      </audio>
      {!complete ? <>
        <p><Ui zh="播放上面的录音。每听完一句点一次「在这里断句」，最后一句自动到结尾。" en="Play the recording. Mark the end of each line except the last one." vi="Phát bản ghi. Bấm ngắt sau mỗi câu trừ câu cuối." /></p>
        <p className="shadow-caption">{cuts.length} / {count} · <Zh>{lines[cuts.length - 1]!.zh}</Zh></p>
        {cuts.length < count && <p className="muted"><Icon name="arrow" /> {lines[cuts.length]!.zh}</p>}
        <button type="button" className="primary" onClick={split}><Ui zh="在这里断句" en="Mark end" vi="Ngắt tại đây" /></button>
        {tooShort && <p role="alert"><Ui zh="每句至少留 0.25 秒，请调整播放位置。" en="Leave at least 0.25 s per line." vi="Chừa ít nhất 0,25 giây cho mỗi câu." /></p>}
      </> : <>
        <p><Ui zh="点每句试听。保存只补缺音的句子，已有示范会保留。" en="Tap each line to preview. Saving only fills gaps. Existing recordings stay." vi="Bấm từng câu để nghe thử. Khi lưu chỉ bổ sung câu còn thiếu, giữ nguyên bản đã có." /></p>
        <ol>{lines.map((l, i) => <li key={i}>
          <button type="button" className="link" disabled={saving} aria-pressed={selected === i} onClick={() => preview(i)}>{l.record || i < progress ? "✓ " : ""}{limits[i]!.toFixed(2)}s · {l.zh}</button>
        </li>)}</ol>
        {failed && <p className="danger" role="alert"><Ui zh="保存中断，已保存的句子不会丢。核对网络后可继续。" en="Save interrupted. Saved lines are safe. Check the connection and resume." vi="Lưu bị gián đoạn. Những câu đã lưu vẫn còn. Kiểm tra mạng rồi tiếp tục." /></p>}
        <button type="button" className="primary" onClick={store} disabled={saving}>
          <Ui zh="保存分句录音" en="Save clips" vi="Lưu từng đoạn" /> {progress} / {count}
        </button>
      </>}
      {cuts.length > 1 && !saving && !progress && <button type="button" onClick={() => {
        audition.current!.pause();
        audio.current!.pause(); audio.current!.currentTime = cuts[cuts.length - 2]!;
        reject(false); listen(undefined); mark(cuts.slice(0, -1));
      }}><Ui zh="撤回上一处" en="Undo last cut" vi="Hoàn tác lần ngắt cuối" /></button>}
    </div>
  );
}

export function WholeVoice({ deck, close, refresh }: Props) {
  const text = useText();
  const [data, useFile] = useState<Float32Array>();
  const [busy, lock] = useState(false);
  return (
    <Overlay className="shadow-dialog" label={text("整段录音分句", "Split a recording", "Tách bản ghi")} onClose={() => { if (!busy) close(); }}>
      <h2 tabIndex={-1} data-initial-focus><Ui zh="整段录音分句" en="Split a recording" vi="Tách bản ghi" /></h2>
      {!data ? <>
        <p><Ui zh="选一份按课文顺序朗读的真人录音。听着打点，分好句再保存。" en="Choose a recording matching the text in order. Listen and mark the breaks before saving." vi="Chọn giọng đọc thật theo đúng thứ tự bài. Nghe và đánh dấu chỗ ngắt rồi lưu." /></p>
        <PickFile accept={useFile} />
      </> : <Split data={data} deck={deck} refresh={refresh!} done={close} lock={lock} />}
    </Overlay>
  );
}
