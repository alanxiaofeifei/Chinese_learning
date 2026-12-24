import { readFileSync } from "node:fs";
import { compileFunction } from "node:vm";
import { strict as assert } from "node:assert";
import test from "node:test";
import { VOICE_RATE } from "../../shared/voice.ts";

const register = compileFunction(readFileSync("src/capture-worklet.js", "utf8"),
  ["sampleRate", "AudioWorkletProcessor", "registerProcessor"]);

for (const [sampleRate, seconds] of [[44100, 30], [48000, 120], [44100, 180]]) {
  test(`采集时钟 ${sampleRate} Hz，达到 ${seconds} 秒的样本数立即停，尾段不丢`, () => {
    let recorder;
    let length = 0;
    let ended = 0;
    register(sampleRate,
      class {
        port = {
          postMessage(data) {
            if (data === null) ended++;
            else length += data.length;
          },
        };
      },
      (name, Processor) => {
        assert.equal(name, "voice-capture");
        recorder = new Processor({ processorOptions: { rate: VOICE_RATE, seconds } });
      },
    );
    const empty = [[new Float32Array(128)]];
    const blocks = Math.ceil(sampleRate * seconds / 128);
    for (let i = 0; i < blocks - 1; i++) assert.equal(recorder.process(empty), true);
    assert.equal(ended, 0);
    assert.equal(recorder.process(empty), false);
    assert.equal(length, VOICE_RATE * seconds);
    recorder.port.onmessage();
    assert.equal(recorder.process(empty), false);
    assert.equal(ended, 1);
  });
}
