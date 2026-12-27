function canDecode(video: HTMLMediaElement, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    function ready() { finish(); resolve(); }
    function failed() { finish(); reject(new Error("无法解码媒体")); }
    function finish() {
      video.removeEventListener("loadeddata", ready);
      video.removeEventListener("error", failed);
      signal.removeEventListener("abort", failed);
    }
    video.addEventListener("loadeddata", ready);
    video.addEventListener("error", failed);
    signal.addEventListener("abort", failed, { once: true });
  });
}

/** 静态站可能返回整段 200。用本地对象地址播放，拖动和重播都不再请求。 */
export async function loadClip(video: HTMLMediaElement, base: string, signal: AbortSignal) {
  const formats = video.tagName === "AUDIO" ? [
    { ext: "ogg", type: 'audio/ogg; codecs="vorbis"' },
    { ext: "mp3", type: "audio/mpeg" },
  ] : [
    { ext: "mp4", type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"' },
    { ext: "webm", type: 'video/webm; codecs="vp9, opus"' },
  ];
  const playable = formats.filter(({ type }) => video.canPlayType(type));
  for (const { ext } of playable.length ? playable : formats) {
    signal.throwIfAborted();
    const response = await fetch(base + "." + ext, {
      credentials: "omit", referrerPolicy: "no-referrer", signal,
    });
    if (!response.ok) throw new Error("片段加载失败");
    const file = await response.blob();
    signal.throwIfAborted();
    const url = URL.createObjectURL(file);
    const free = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(url);
    };
    signal.addEventListener("abort", free, { once: true });
    try {
      const ready = canDecode(video, signal);
      video.preload = "auto";
      video.src = url;
      video.load();
      await ready;
      return;
    } catch {
      signal.throwIfAborted();
      signal.removeEventListener("abort", free);
      free();
    }
  }
  throw new Error("此浏览器无法播放片段");
}
