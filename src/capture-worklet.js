// AudioWorklet 单独运行。只读取麦克风，不向扬声器输出。按采样率把语音降采样到单声道。
class VoiceCapture extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const { rate, seconds } = options.processorOptions;
    this.rate = rate;
    this.limit = rate * seconds;
    this.count = this.offset = this.phase = this.sum = this.length = 0;
    this.chunk = new Int16Array(2048);
    this.port.onmessage = () => this.finish();
  }

  flush() {
    if (this.length) {
      const part = this.chunk.slice(0, this.length);
      this.port.postMessage(part, [part.buffer]);
      this.length = 0;
    }
  }

  finish() {
    if (this.done) return;
    this.done = true;
    this.flush();
    this.port.postMessage(null);
  }

  process(inputs) {
    if (this.done) return false;
    const channel = inputs[0]?.[0];
    if (!channel) return true;
    for (const sample of channel) {
      this.sum += sample;
      this.count++;
      this.phase += this.rate;
      if (this.phase < sampleRate) continue;
      this.phase -= sampleRate;
      const x = Math.max(-1, Math.min(1, this.sum / this.count));
      this.sum = this.count = 0;
      this.chunk[this.length++] = Math.round(x * (x < 0 ? 32768 : 32767));
      if (this.length === this.chunk.length) this.flush();
      if (++this.offset >= this.limit) {
        this.finish();
        return false;
      }
    }
    return true;
  }
}

registerProcessor("voice-capture", VoiceCapture);
