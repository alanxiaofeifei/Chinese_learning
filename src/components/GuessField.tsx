import { GUESSES, type Guess } from "../../shared/observations.ts";
import { Gloss } from "./Zh.tsx";

export function GuessField({ value, onChange }: { value: Guess | null; onChange: (next: Guess | null) => void }) {
  return (
    <fieldset className="guess">
      <legend>今晚听她说话，我要猜多少？（可不选）</legend>
      <p className="muted">只记自己的听感，不影响星星。两个人都看得到。</p>
      <div className="chips">
        {(Object.keys(GUESSES) as Guess[]).map((key) => (
          <button key={key} type="button" className="chip-button" aria-pressed={value === key}
            onClick={() => onChange(value === key ? null : key)}>
            {GUESSES[key].zh}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function GuessResult({ value }: { value: Guess | null }) {
  const entry = value ? GUESSES[value] : { zh: "没记录", en: "Not recorded", vi: "Chưa ghi nhận" };
  return (
    <section>
      <h2>听的人要猜多少</h2>
      <p>{entry.zh} · 不影响星星</p>
      <Gloss line={{
        en: `How much the listener had to guess: ${entry.en}. No effect on stars.`,
        vi: `Người nghe cần đoán bao nhiêu: ${entry.vi}. Không ảnh hưởng đến số sao.`,
      }} />
    </section>
  );
}
