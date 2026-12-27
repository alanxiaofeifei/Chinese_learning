export type Repeats = 1 | 3 | "loop";
export interface Options { repeats: Repeats; speed: number; gap: number }
export const defaults: Options = { repeats: 1, speed: 1, gap: 1.5 };
export const settingsKey = "shadow-options";

export function readOptions(): Options {
  try {
    const o = JSON.parse(localStorage.getItem(settingsKey) ?? "null") as Options;
    if ([1, 3, "loop"].includes(o?.repeats) && Number.isFinite(o.speed) && o.speed >= 0.6 && o.speed <= 1.25 &&
      Number.isFinite(o.gap) && o.gap >= 0 && o.gap <= 5) return o;
  } catch { /* 无法访问存储时仍可练习。 */ }
  return defaults;
}

interface Turn { index: number; round: number; full: boolean }
type Stage = "idle" | "loading" | "speaking" | "gap" | "paused" | "failed" | "ended";
type State = Turn & { stage: Stage; seconds: number };
const initial: State = { stage: "idle", index: 0, round: 1, full: false, seconds: 0 };

/** 三遍按句重复，全文循环在最后一句后回到第一句。无音频的行不占模仿时间。 */
export function advance({ index, round, full }: Turn, sources: string[], repeats: Repeats): Turn | null {
  if (sources[index] && ((repeats === "loop" && !full) || (repeats === 3 && round < 3))) {
    return { index, round: round + 1, full };
  }
  if (!full) return null;
  let next = sources.findIndex((src, i) => i > index && src);
  if (next === -1 && repeats === "loop") next = sources.findIndex(Boolean);
  return next === -1 ? null : { index: next, round: 1, full };
}

/** 一次手势只使用同一播放器，避免手机换句被当作新的自动播放。
 * 换句和停止都取消尚未触发的间隔及过期的 play()，不靠估算的音频时长换句。 */
export class ShadowPlayer {
  private state: State = initial;
  private options: Options;
  private sources: string[] = [];
  private audio: HTMLAudioElement;
  private notify: (s: State) => void;
  private ticket = 0;
  private preview = false;
  private timer?: number;
  private remaining: number | null = null;
  private deadline = 0;

  constructor(audio: HTMLAudioElement, notify: (s: State) => void, options: Options) {
    this.audio = audio;
    this.notify = notify;
    this.options = options;
    audio.onplaying = () => {
      if (!audio.paused && this.state.stage === "loading") this.update({ stage: "speaking" });
    };
    audio.onended = () => {
      if (audio.ended && (this.state.stage === "speaking" || this.state.stage === "loading")) {
        if (this.preview || !advance(this.state, this.sources, this.options.repeats)) this.finish();
        else this.wait(this.options.gap * 1000);
      }
    };
    audio.onerror = () => {
      if (audio.error && (this.state.stage === "speaking" || this.state.stage === "loading")) this.fail();
    };
    audio.onpause = () => {
      if (audio.paused && !audio.ended && this.state.stage === "speaking") this.pause();
    };
  }

  setOptions(next: Options) {
    const change = (next.gap - this.options.gap) * 1000;
    this.options = next;
    this.audio.playbackRate = next.speed;
    if (this.state.stage === "gap") {
      const left = Math.max(0, this.deadline - performance.now());
      if (!advance(this.state, this.sources, next.repeats)) this.finish();
      else this.wait(Math.max(0, left + change));
    } else if (this.remaining !== null) this.remaining = Math.max(0, this.remaining + change);
  }

  setSources(sources: string[]) {
    const i = this.state.index;
    if (this.sources[i] && this.sources[i] !== sources[i]) this.stop();
    this.sources = sources;
  }

  private update(changes: Partial<State>) {
    this.state = { ...this.state, ...changes };
    this.notify(this.state);
  }

  private cancel() {
    this.ticket++;
    window.clearTimeout(this.timer);
    this.remaining = null;
  }

  private finish() {
    this.cancel();
    this.update({ stage: "ended", seconds: 0 });
  }

  private fail() {
    this.cancel();
    this.audio.pause();
    this.update({ stage: "failed", seconds: 0 });
  }

  private wait(delay: number) {
    this.cancel();
    const key = this.ticket;
    this.deadline = performance.now() + delay;
    const tick = () => {
      if (key !== this.ticket) return;
      const ms = this.deadline - performance.now();
      if (ms <= 0) {
        const next = advance(this.state, this.sources, this.options.repeats);
        if (next) this.play(next);
        else this.finish();
        return;
      }
      const seconds = Math.ceil(ms / 1000);
      if (seconds !== this.state.seconds || this.state.stage !== "gap") this.update({ stage: "gap", seconds });
      this.timer = window.setTimeout(tick, Math.min(ms, 100));
    };
    tick();
  }

  private play(turn: Turn, continuing = false) {
    this.cancel();
    const key = this.ticket;
    const audio = this.audio;
    const src = this.sources[turn.index];
    if (!src) return this.stop();
    this.update({ ...turn, stage: "loading", seconds: 0 });
    if (!continuing) {
      if (audio.getAttribute("src") !== src || audio.error) audio.src = src;
      else audio.currentTime = 0;
    }
    audio.defaultPlaybackRate = audio.playbackRate = this.options.speed;
    audio.preservesPitch = true;
    void audio.play().then(() => {
      if (this.ticket === key && !audio.paused && this.state.stage === "loading") this.update({ stage: "speaking" });
    }, () => { if (key === this.ticket) this.fail(); });
  }

  single(index: number, preview = false) {
    this.preview = preview;
    this.play({ index, full: false, round: 1 });
  }

  all(start = 0) {
    this.preview = false;
    const index = this.sources.findIndex((src, i) => i >= start && src);
    if (index >= 0) this.play({ index, full: true, round: 1 });
  }

  pause() {
    const stage = this.state.stage;
    if (stage !== "gap" && stage !== "speaking" && stage !== "loading") return;
    this.cancel();
    if (stage === "gap") this.remaining = Math.max(0, this.deadline - performance.now());
    this.update({ stage: "paused" });
    this.audio.pause();
  }

  resume() {
    if (this.state.stage === "failed") return this.play(this.state);
    if (this.state.stage !== "paused") return;
    if (this.remaining !== null) this.wait(Math.min(this.remaining, this.options.gap * 1000));
    else this.play(this.state, true);
  }

  stop() {
    this.cancel();
    this.audio.pause();
    this.audio.removeAttribute("src");
    this.audio.load();
    this.update({ ...initial, index: this.state.index });
  }

  dispose() {
    this.audio.onplaying = this.audio.onended = this.audio.onerror = this.audio.onpause = null;
    this.notify = () => {};
    this.stop();
  }
}

export const idle = initial;
