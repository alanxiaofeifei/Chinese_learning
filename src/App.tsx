import { Suspense, useLayoutEffect, useState, ViewTransition } from "react";
import { lastSeen } from "./updates.ts";
import { Link, NavLink, Route, Routes, useLocation, useNavigationType } from "react-router";
import { api } from "./api.ts";
import { useData } from "./data.tsx";
import { type Display, useDisplay } from "./display.tsx";
import { lazyPage } from "./lazyPage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { TonightPage } from "./pages/TonightPage.tsx";

const CorrectionsPage = lazyPage(() => import("./pages/CorrectionsPage.tsx").then((m) => m.CorrectionsPage));
const TopicsPage = lazyPage(() => import("./pages/TopicsPage.tsx").then((m) => m.TopicsPage));
const TopicPage = lazyPage(() => import("./pages/TopicPage.tsx").then((m) => m.TopicPage));
const SessionPage = lazyPage(() => import("./pages/SessionPage.tsx").then((m) => m.SessionPage));
const MistakesPage = lazyPage(() => import("./pages/MistakesPage.tsx").then((m) => m.MistakesPage));
const UpdatesPage = lazyPage(() => import("./pages/UpdatesPage.tsx").then((m) => m.UpdatesPage));
const GrowthPage = lazyPage(() => import("./pages/GrowthPage.tsx").then((m) => m.GrowthPage));

const TOGGLES: { key: keyof Display; label: string; name: string }[] = [
  { key: "pinyin", label: "拼音", name: "显示拼音" },
  { key: "en", label: "EN", name: "显示英文 EN" },
  { key: "vi", label: "VI", name: "显示越南语 VI" },
];

// 切换拼音或译文时只更新开关和对应文字，不重新计算备课、复习队列和图表。
function LanguageToggles() {
  const { display, toggle } = useDisplay();
  return (
    <div className="toggles">
      {TOGGLES.map((t) => (
        <button key={t.key} type="button" aria-pressed={display[t.key]} aria-label={t.name} onClick={() => toggle(t.key)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function App() {
  const { snap, error, act, clearError, retry } = useData();
  const { pathname } = useLocation();
  const fallback = <p className="empty" role="status">正在加载… · Loading… · Đang tải…</p>;
  const [seen, markSeen] = useState(lastSeen);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="wordmark">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10.5" />
            <path d="M12 5v13" />
          </svg>
          六点开聊
        </Link>
        <nav aria-label="主导航">
          {snap && <NavLink to="/">今晚</NavLink>}
          <NavLink to="/topics">闯关</NavLink>
          {snap && <NavLink to="/mistakes">错句本</NavLink>}
          {snap && <NavLink to="/growth">成长</NavLink>}
          {snap?.role === "coach" && !!snap.issues?.length && (
            <NavLink to="/corrections">待改 {snap.issues.length}</NavLink>
          )}
          {snap?.role === "coach" && (
            <NavLink to="/updates">最近更新{seen !== import.meta.env.LATEST_CHANGE && <span className="fresh">新</span>}</NavLink>
          )}
        </nav>
        <LanguageToggles />
      </header>

      {error && (snap === undefined ? (
        <div className="reconnect" role="alert">
          <p><strong>{error}</strong></p>
          <p className="muted" lang="en">Check your connection and try again.</p>
          <p className="muted" lang="vi">Kiểm tra kết nối mạng rồi thử lại.</p>
          <button type="button" className="primary" onClick={retry}>
            <span>重试 · <span lang="en">Retry</span> · <span lang="vi">Thử lại</span></span>
          </button>
        </div>
      ) : (
        <div className="error" role="alert">
          {error}
          <button type="button" className="link" onClick={clearError}>知道了</button>
        </div>
      ))}

      <Suspense fallback={fallback}>
        <ViewTransition key={pathname} enter="page" exit="page" update="none">
          <main>
            <PagePosition key={snap?.role} />
            <Routes>
              <Route path="/topics" element={<TopicsPage />} />
              <Route path="/topics/:id" element={<TopicPage />} />
              {snap && (
                <>
                  <Route path="/" element={<TonightPage snap={snap} />} />
                  <Route path="/session/:id" element={<SessionPage snap={snap} />} />
                  <Route path="/mistakes" element={<MistakesPage snap={snap} />} />
                  <Route path="/growth" element={<GrowthPage snap={snap} />} />
                  {snap.role === "coach" && <Route path="/corrections" element={<CorrectionsPage snap={snap} />} />}
                  {snap.role === "coach" && <Route path="/updates" element={<UpdatesPage seen={seen} markSeen={markSeen} />} />}
                  <Route path="*" element={<NotFound />} />
                </>
              )}
              {snap === null && <Route path="*" element={<LandingPage />} />}
              {snap === undefined && <Route path="*" element={error ? null : fallback} />}
            </Routes>
          </main>
        </ViewTransition>
      </Suspense>

      {snap && (
        <footer className="site-footer">
          <span>当前身份：{snap.role === "coach" ? "教练" : "学员"}</span>
          <button type="button" className="link" onClick={() => void act(() => api("POST", "/logout"))}>
            退出登录
          </button>
        </footer>
      )}
    </>
  );
}

// 放在 Suspense 里面，等目标页加载完再定位。轮询刷新数据时保持原位。
function PagePosition() {
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    } else if (navigation !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [location, navigation]);
  return null;
}

function NotFound() {
  return (
    <p className="empty">
      没有这个页面。<Link to="/">回到今晚</Link>
    </p>
  );
}
