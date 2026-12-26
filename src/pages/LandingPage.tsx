import { Ui } from "../components/Ui.tsx";
import { type SubmitEvent, useState } from "react";
import { Link } from "react-router";
import { SceneArt } from "../components/SceneArt.tsx";
import { Icon } from "../components/Icon.tsx";
import { TOPICS } from "../previews.ts";
import { useDisplay } from "../display.tsx";
import { api } from "../api.ts";
import { useData } from "../data.tsx";

export function LandingPage() {
  const { act } = useData();
  const { locale } = useDisplay();
  const language = locale ?? "zh";
  const [passcode, setPasscode] = useState("");
  const [busy, setBusy] = useState(false);

  async function logIn(e: SubmitEvent) {
    e.preventDefault();
    setBusy(true);
    await act(() => api("POST", "/login", { passcode }));
    setBusy(false);
  }

  return (
    <section className="landing" lang={language === "zh" ? "zh-CN" : language}>
      <div className="welcome">
        <h1>{{
          zh: <>晚上六点半，<br />开口聊<span>中文。</span></>,
          en: <>Let’s speak<br /><span>Chinese.</span></>,
          vi: <>Cùng trò chuyện<br /><span>bằng tiếng Trung.</span></>,
        }[language]}</h1>
        <p className="lead">{{
          zh: "每晚一个话题，视频聊一小时。看图聊生活，也练工作中用得上的中文。",
          en: "Join your coach on a video call at 6:30 pm. Spend an hour talking about pictures, everyday life and work.",
          vi: "Hẹn nhau lúc 6 giờ rưỡi tối. Cùng gọi video một tiếng, xem tranh và luyện nói tiếng Trung về cuộc sống và công việc.",
        }[language]}</p>
        <form className="login" onSubmit={logIn}>
          <label htmlFor="passcode"><Ui inline zh="口令" en="Passcode" vi="Mật khẩu" /></label>
          <div className="row">
            <input id="passcode" type="password" autoComplete="current-password" value={passcode} onChange={(e) => setPasscode(e.target.value)} required />
            <button type="submit" className="primary" disabled={busy}>
              {busy ? <Ui zh="登录中…" en="Signing in…" vi="Đang vào…" /> : <Ui zh="进来聊" en="Sign in" vi="Đăng nhập" />}<Icon name="arrow" />
            </button>
          </div>
        </form>
        <Link className="browse-link" to="/topics">
          <Icon name="book" /><Ui zh={`免登录，先看 ${TOPICS.length} 个话题`}
            en={`Browse ${TOPICS.length} topics without signing in`} vi={`Xem ${TOPICS.length} chủ đề không cần đăng nhập`} />
        </Link>
      </div>
      <div className="welcome-picture"><SceneArt id="conversation" /></div>
    </section>
  );
}
