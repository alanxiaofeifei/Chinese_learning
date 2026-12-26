import workletUrl from "./capture-worklet.js?url&no-inline";
import { headerFor, VOICE_RATE } from "../shared/voice.ts";

export function microphoneSupport(): "wechat" | "unsupported" | "ok" {
  if (/micromessenger/i.test(navigator.userAgent)) return "wechat";
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia ||
      !window.AudioContext || !window.AudioWorkletNode || !("audioWorklet" in AudioContext.prototype) ||
      !document.createElement("audio").canPlayType('audio/wav; codecs="1"')) return "unsupported";
  return "ok";
}

/** 仅同意后调用。手机浏览器要在这次点击内唤醒 AudioContext，先试听，手动保存才传到站内。 */
export async function capture(seconds: number, signal: AbortSignal, onTick: (seconds: number) => void,
  onDone: (wav: Blob | null) => void) {
  const context = new AudioContext();
  const lifetime = new AbortController();
  const sourceUrl = location.href;
  let tracks: MediaStreamTrack[] = [];
  let recorder: AudioWorkletNode | undefined;
  let timeout = 0;
  let watchdog = 0;
  let closed = false;
  const parts: ArrayBuffer[] = [];
  let samples = 0;
  let shown = 0;

  function release() {
    if (closed) return;
    closed = true;
    clearTimeout(timeout);
    clearTimeout(watchdog);
    lifetime.abort();
    signal.removeEventListener("abort", release);
    tracks.forEach((track) => track.stop());
    recorder?.port.close();
    recorder?.disconnect();
    void context.close().catch(() => {});
  }

  function complete() {
    if (closed) return;
    release();
    onDone(samples < VOICE_RATE / 4 ? null : new Blob([headerFor(samples), ...parts], { type: "audio/wav" }));
  }

  function stop() {
    if (closed) return;
    recorder?.port.postMessage("stop");
    clearTimeout(timeout);
    // 麦克风中断、系统挂起时也能结束，已收到的部分仍可以试听。
    timeout = window.setTimeout(complete, 500);
  }

  function checkVisible() {
    if (document.visibilityState === "hidden") complete();
  }

  // 切页动画和按需加载都会推迟组件卸载。只要准备离开当前页，就同步关闭设备。
  function follow(event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest(".guide-launch")) return complete();
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) complete();
  }

  try {
    signal.addEventListener("abort", release, { once: true });
    const options = { signal: lifetime.signal };
    document.addEventListener("click", follow, { ...options, capture: true });
    document.addEventListener("visibilitychange", checkVisible, options);
    window.navigation?.addEventListener("currententrychange", complete, options);
    window.addEventListener("popstate", complete, options);
    window.addEventListener("hashchange", complete, options);
    window.addEventListener("pagehide", complete, options);
    const ready = context.resume().catch(() => false);
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 }, video: false });
    tracks = stream.getTracks();
    // 离开时权限弹窗可能还在。晚到的设备也必须立即释放。
    if (closed || signal.aborted) {
      tracks.forEach((track) => track.stop());
      return stop;
    }
    if (document.visibilityState === "hidden" || context.sampleRate < VOICE_RATE || (await ready) === false) throw new Error("录音不可用");
    if (closed) return stop;
    await context.audioWorklet.addModule(workletUrl);
    if (closed) return stop;
    if (document.visibilityState !== "visible") throw new Error("录音页面已离开");
    const source = context.createMediaStreamSource(stream);
    const lowpass = context.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = VOICE_RATE * 0.45;
    recorder = new AudioWorkletNode(context, "voice-capture", {
      channelCount: 1, channelCountMode: "explicit", processorOptions: { rate: VOICE_RATE, seconds },
    });
    recorder.port.onmessage = (event: MessageEvent<Int16Array<ArrayBuffer> | null>) => {
      if (closed) return;
      // 浏览器历史记录也可以直接更新地址，不一定派发 popstate 或 hashchange。
      if (event.data === null || location.href !== sourceUrl) return complete();
      parts.push(event.data.buffer);
      samples += event.data.length;
      const elapsed = Math.floor(samples / VOICE_RATE);
      if (elapsed !== shown) {
        onTick(shown = elapsed);
        clearTimeout(watchdog);
        watchdog = window.setTimeout(stop, 3000);
      }
    };
    recorder.onprocessorerror = complete;
    stream.getAudioTracks()[0]!.onended = stop;
    source.connect(lowpass).connect(recorder).connect(context.destination);
    // 以实际采集的样本为准。浏览器繁忙时音频时钟可能慢于墙钟。
    // 无进展三秒就停，另设总时限防止故障时一直占用麦克风。
    watchdog = window.setTimeout(stop, 3000);
    timeout = window.setTimeout(stop, seconds * 1100 + 500);
    return stop;
  } catch (error) {
    if (!closed) release();
    throw error;
  }
}
