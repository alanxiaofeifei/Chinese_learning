import { type SubmitEvent, useState } from "react";
import { Link } from "react-router";
import { TOPICS } from "../../content/index.ts";
import { Gloss } from "../components/Zh.tsx";
import { api } from "../api.ts";
import { useData } from "../data.tsx";

export function LandingPage() {
  const { act } = useData();
  const [passcode, setPasscode] = useState("");
  const [busy, setBusy] = useState(false);

  async function logIn(e: SubmitEvent) {
    e.preventDefault();
    setBusy(true);
    await act(() => api("POST", "/login", { passcode }));
    setBusy(false);
  }

  return (
    <section className="landing">
      <div>
        <h1>
          下班六点，
          <br />
          开口聊中文。
        </h1>
        <p className="lead">每晚一个话题，真人视频聊一小时。说错的话记下来，隔几天再考一遍，直到脱口而出。</p>
        <Gloss
          line={{
            en: "One topic a night, an hour on video with a real person. Mistakes get written down and come back for review until the natural version is automatic.",
            vi: "Mỗi tối một chủ đề, một tiếng gọi video với người thật. Câu nói sai được ghi lại và ôn lại cho đến khi nói tự nhiên thành phản xạ.",
          }}
        />
        <form className="login" onSubmit={logIn}>
          <label htmlFor="passcode">口令 · Passcode · Mật khẩu</label>
          <div className="row">
            <input id="passcode" type="password" autoComplete="current-password" value={passcode} onChange={(e) => setPasscode(e.target.value)} required />
            <button type="submit" className="primary" disabled={busy}>
              进来聊
            </button>
          </div>
        </form>
        <p>
          没有口令？<Link to="/topics">先看看 {TOPICS.length} 个话题</Link>
        </p>
      </div>
      <Dusk />
    </section>
  );
}

const LIT = new Set([2, 5, 6, 9, 11, 12, 13, 15]);

function Dusk() {
  return (
    <div className="dusk" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} className={LIT.has(i) ? "on" : ""} style={{ animationDelay: `calc(var(--lamp-gap) * ${i})` }} />
      ))}
    </div>
  );
}
