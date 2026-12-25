import { type SubmitEvent, useState } from "react";
import { Link } from "react-router";
import { SceneArt } from "../components/SceneArt.tsx";
import { Icon } from "../components/Icon.tsx";
import { TOPICS } from "../previews.ts";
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
      <div className="welcome">
        <h1>
          下班六点，
          <br />
          开口聊<span>中文。</span>
        </h1>
        <p className="lead">每晚一个话题，视频聊一小时。看图聊生活，也练工作中用得上的中文。</p>
        <Gloss
          line={{
            en: "One topic, one hour together on video. Talk about the pictures and practise real Chinese for life and work.",
            vi: "Mỗi tối một chủ đề, một giờ gọi video. Cùng xem tranh và luyện nói tiếng Trung cho đời sống và công việc.",
          }}
        />
        <form className="login" onSubmit={logIn}>
          <label htmlFor="passcode">口令 · Passcode · Mật khẩu</label>
          <div className="row">
            <input id="passcode" type="password" autoComplete="current-password" value={passcode} onChange={(e) => setPasscode(e.target.value)} required />
            <button type="submit" className="primary" disabled={busy}>
              {busy ? "登录中…" : "进来聊"}<Icon name="arrow" />
            </button>
          </div>
        </form>
        <Link className="browse-link" to="/topics">
          <Icon name="book" />免登录，先看 {TOPICS.length} 个话题
          <Gloss line={{ en: "Browse without signing in", vi: "Xem chủ đề không cần đăng nhập" }} />
        </Link>
      </div>
      <div className="welcome-picture"><SceneArt id="conversation" /></div>
    </section>
  );
}
