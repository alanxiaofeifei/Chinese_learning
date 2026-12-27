import { headerFor, MAX_SECONDS, VOICE_RATE } from "../../shared/voice.ts";

/** 在设备上解码为单声道 16 kHz PCM，不上传文件名、原文件或媒体元数据。 */
export async function decodeVoice(file: File) {
  if (!file.size || file.size > 32_000_000) throw new Error("请使用小于 32 MB 的文件");
  const ctx = new OfflineAudioContext(1, 1, VOICE_RATE);
  const data = await ctx.decodeAudioData(await file.arrayBuffer());
  if (data.sampleRate !== VOICE_RATE || data.length > VOICE_RATE * MAX_SECONDS || data.duration < 0.25) {
    throw new Error("请使用 0.25 秒至 3 分钟的语音");
  }
  const pcm = new Float32Array(data.length);
  for (let channel = 0; channel < data.numberOfChannels; channel++) {
    const source = data.getChannelData(channel);
    for (let i = 0; i < data.length; i++) pcm[i] = pcm[i]! + source[i]! / data.numberOfChannels;
  }
  return pcm;
}

export function wavClip(pcm: Float32Array, from = 0, until = pcm.length / VOICE_RATE) {
  const samples = pcm.subarray(Math.round(from * VOICE_RATE), Math.round(until * VOICE_RATE));
  if (samples.length < VOICE_RATE / 4 || samples.length > VOICE_RATE * MAX_SECONDS) throw new Error("无效的录音长度");
  const bytes = new DataView(new ArrayBuffer(samples.length * 2));
  for (let i = 0; i < samples.length; i++) {
    bytes.setInt16(i * 2, Math.round(Math.min(1, Math.max(-1, samples[i]!)) * 32767), true);
  }
  return new Blob([headerFor(samples.length), bytes], { type: "audio/wav" });
}
