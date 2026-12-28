import { ClassroomBar } from "./components/ClassroomBar.tsx";
import { Ui, useText } from "./components/Ui.tsx";
import { Suspense, useCallback, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import { lastSeen } from "./updates.ts";
import { Link, NavLink, Route, Routes, useLocation, useMatch, useNavigationType } from "react-router";
import { api } from "./api.ts";
import { useData } from "./data.tsx";
import { LanguageToggles, siteNames, useDisplay } from "./display.tsx";
import { lazyPage } from "./lazyPage.tsx";
import { Guide } from "./guide/Guide.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { TonightPage } from "./pages/TonightPage.tsx";

const CorrectionsPage = lazyPage(() => import("./pages/CorrectionsPage.tsx").then((m) => m.CorrectionsPage));
const Shadow = lazyPage(() => import("./shadow/Shadow.tsx").then((m) => m.Shadow));
const ListeningPage = lazyPage(() => import("./listening/Listening.tsx").then((m) => m.ListeningPage));
const TopicsPage = lazyPage(() => import("./pages/TopicsPage.tsx").then((m) => m.TopicsPage));
const TopicPage = lazyPage(() => import("./pages/TopicPage.tsx").then((m) => m.TopicPage));
const SessionPage = lazyPage(() => import("./pages/SessionPage.tsx").then((m) => m.SessionPage));
const MistakesPage = lazyPage(() => import("./pages/MistakesPage.tsx").then((m) => m.MistakesPage));
const UpdatesPage = lazyPage(() => import("./pages/UpdatesPage.tsx").then((m) => m.UpdatesPage));
const StudentsPage = lazyPage(() => import("./pages/StudentsPage.tsx").then((m) => m.StudentsPage));
const GrowthPage = lazyPage(() => import("./pages/GrowthPage.tsx").then((m) => m.GrowthPage));

export function App() {
  const { snap, error, act, clearError, retry } = useData();
  const { pathname, key } = useLocation();
  const managing = useMatch("/students");
  const { locale } = useDisplay();
  const text = useText();
  const message = error === "口令不对" ? text(error, "Incorrect passcode", "Mật khẩu không đúng")
    : error === "请核对登录信息" ? text(error, "Check your sign-in details.", "Kiểm tra thông tin đăng nhập.")
    : error === "账号或密码不对" ? text(error, "Incorrect username or password", "Tên đăng nhập hoặc mật khẩu không đúng")
    : error === "试太多次了，一分钟后再试" ? text(error, "Try again in a minute.", "Hãy thử lại sau một phút.")
    : error === "网络断了，检查一下再试" ? text(error, "Check your connection and try again.", "Kiểm tra kết nối mạng rồi thử lại.")
    : error === "出错了，请重试" ? text(error, "Please try again.", "Vui lòng thử lại.") : error;
  const fallback = <p className="empty" role="status"><Ui inline zh="正在加载…" en="Loading…" vi="Đang tải…" /></p>;
  const [seen, markSeen] = useState(lastSeen);
  const [ready, setReady] = useState(false);
  // 新手弹窗在首个页面就绪后再自动打开，避免 WebKit 在加载正文时吞掉第一次点击。
  const firstPage = useCallback((main: HTMLElement | null) => { if (main) setReady(true); }, []);

  // 上课时，当前学员和管理入口放在记错句栏，留出黑板和换题按钮的空间。
  const inLesson = pathname.startsWith("/session/") &&
    snap?.sessions.some((session) => !session.finishedAt && pathname === "/session/" + session.id);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="wordmark">
          <img src="/favicon.svg" width="36" height="36" alt="" />
          <span>{siteNames[locale ?? "zh"]}</span>
        </Link>
        <nav aria-label={text("主导航", "Main navigation", "Điều hướng chính")}>
          {snap && <NavLink to="/"><Ui zh="今晚" en="Tonight" vi="Tối nay" /></NavLink>}
          <NavLink to="/topics" title={text("选话题，点亮闯关地图", "Choose a topic", "Chọn chủ đề")}>
            <Ui zh="话题" en="Topics" vi="Chủ đề" />
          </NavLink>
          {snap && <NavLink to="/mistakes"><Ui zh={snap.role === "learner" ? "复习" : "错句本"} en="Review" vi="Ôn tập" /></NavLink>}
          {snap && <NavLink to="/shadow"><Ui zh="跟读" en="Shadow" vi="Nói đuổi" /></NavLink>}
          {snap && <NavLink to="/growth"><Ui zh="成长" en="Progress" vi="Tiến bộ" /></NavLink>}
          {snap?.role === "coach" && !!snap.issues?.length && (
            <NavLink to="/corrections"><Ui zh={"待改 " + snap.issues.length} en="Reports" vi="Báo lỗi" /></NavLink>
          )}
          {snap?.role === "coach" && (
            <NavLink to="/updates"><Ui zh="最近更新" en="Updates" vi="Cập nhật" />{seen !== import.meta.env.LATEST_CHANGE && <span className="fresh" aria-label={text("新", "New", "Mới")}>新</span>}</NavLink>
          )}
        </nav>
        {snap !== undefined && <Guide ready={ready} key={snap?.role ?? "guest"} role={snap?.role ?? "guest"} />}
        <LanguageToggles />
      </header>

      {error && (snap === undefined ? (
        <div className="reconnect" role="alert">
          <p><strong>{message}</strong></p>
          <p className="muted"><Ui zh="检查网络后再试。" en="Check your connection and try again." vi="Kiểm tra kết nối mạng rồi thử lại." /></p>
          <button type="button" className="primary" onClick={retry}>
            <Ui inline zh="重试" en="Retry" vi="Thử lại" />
          </button>
        </div>
      ) : (
        <div className="error" role="alert">
          {message}
          <button type="button" className="link" onClick={clearError}><Ui zh="知道了" en="Got it" vi="Đã hiểu" /></button>
        </div>
      ))}

      <Suspense fallback={fallback}>
        {/* 直达页异步就绪时，不把正文的过渡层盖到已打开的新手指引上。 */}
        {/* 离开学员管理时不保留名单的过渡画面，避免切回共享页面时仍能看到其他学员。 */}
        <ViewTransition key={pathname} enter={key === "default" ? "none" : "page"} exit={managing ? "none" : "page"} update="none">
          <main ref={snap === undefined || ready ? undefined : firstPage}>
            {snap?.role === "coach" && !managing && !inLesson && <ClassroomBar />}
            <PagePosition key={snap?.role} />
            <Routes key={snap?.student?.id}>
              <Route path="/shadow/:passage?" element={<Shadow />} />
              <Route path="/listening/:lesson?" element={<ListeningPage />} />
              <Route path="/topics" element={<TopicsPage />} />
              <Route path="/topics/:id" element={<TopicPage />} />
              {snap && (
                <>
                  <Route path="/" element={<TonightPage snap={snap} />} />
                  <Route path="/session/:id" element={<SessionPage snap={snap} />} />
                  <Route path="/mistakes" element={<MistakesPage snap={snap} />} />
                  <Route path="/shadow/text/:text" element={<Shadow />} />
                  <Route path="/shadow/lesson/:topic" element={<Shadow />} />
                  <Route path="/growth" element={<GrowthPage snap={snap} />} />
                  {snap.role === "coach" && <Route path="/corrections" element={<CorrectionsPage snap={snap} />} />}
                  {snap.role === "coach" && <Route path="/students" element={<StudentsPage snap={snap} />} />}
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
          {snap.role === "coach" ? <Ui inline zh="当前身份：教练" en="Coach" vi="Người hướng dẫn" />
            : <Ui inline zh="当前身份：学员" en="Learner" vi="Học viên" />}
          {snap.role === "learner" && snap.student && <bdi>{snap.student.name}</bdi>}
          <button type="button" className="link" onClick={() => void act(() => api("POST", "/logout"))}>
            <Ui zh="退出登录" en="Sign out" vi="Đăng xuất" />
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
  const positioned = useRef<typeof location | null>(null);
  useLayoutEffect(() => {
    // 过渡结束时布局效果可能重跑。不要抢走已经移到楼层里某张图上的焦点。
    if (positioned.current === location) return;
    positioned.current = location;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      if (target.contains(document.activeElement) && target !== document.activeElement) return;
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
      <Ui zh="没有这个页面。" en="Page not found." vi="Không tìm thấy trang." /> <Link to="/"><Ui zh="回到今晚" en="Home" vi="Trang chủ" /></Link>
    </p>
  );
}
