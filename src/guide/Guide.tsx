import { lazy, type ReactNode, Suspense, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { createPortal } from "react-dom";
import { Ui } from "../components/Ui.tsx";
import { Invitation, playFromGuide } from "../intro/Intro.tsx";
import { Icon } from "../components/Icon.tsx";
import { languages, type Language, useDisplay } from "../display.tsx";
import { type Audience, labels, preferred, skipKey, skipped, words } from "./lang.ts";
import { Shortcuts } from "./Shortcuts.tsx";
import "./guide.css";

const Walk = lazy(() => import("./Walk.tsx").catch(() => ({ default: LostWalk })));
const Directory = lazy(() => import("./Directory.tsx").catch(() => ({ default: Notice })));
type Panel = "hello" | "walk" | "list";

export interface Controls {
  role: Audience;
  lang: Language;
  close: () => void;
  show: (panel: Panel) => void;
  tools: ReactNode;
  reminder: ReactNode;
}

const welcome = {
  guest: {
    title: words("先认识一下这里", "Welcome to Chat at 6:30", "Cùng làm quen nhé"),
    description: words("有学员账号就填账号和密码。只有口令就留空账号。没登录也能看图练习。", "Enter your username and password, or leave the username blank if you only have a passcode. Try a picture lesson as a guest.", "Nhập tên đăng nhập và mật khẩu. Nếu chỉ có mật khẩu, để trống tên đăng nhập. Bạn có thể luyện nói theo tranh trước khi đăng nhập."),
  },
  learner: {
    title: words("学习、复习，从哪儿进？", "Where do I learn and review?", "Học và ôn bài ở đâu?"),
    description: words("顶部可以切换页面。回到「今晚」，蓝色入口学新课，绿色入口复习。跟着亮起来的地方点一点。", "Use the top menu to get around. On Tonight, blue opens lessons and green opens Review. Follow the spotlight to try both.", "Thanh trên cùng giúp bạn chuyển trang. Ở mục Tối nay, ô xanh dương để học, ô xanh lá để ôn. Hãy bấm theo vùng được tô sáng."),
  },
  coach: {
    title: words("第一堂课怎么带？", "Ready to teach?", "Dạy buổi đầu thế nào?"),
    description: words("顶部切换页面，回到「今晚」备课。先跟着亮起来的地方走一遍，可以试写黑板，不会创建真实课堂。", "The menu takes you to each page. Start on Tonight for lesson prep. Follow the spotlight to try the board without starting a class.", "Chọn trang ở thanh trên cùng. Vào Tối nay để soạn bài. Bấm theo vùng sáng để viết thử lên bảng mà không mở lớp thật."),
  },
};

function Dialog({ children, lang, close }: Pick<Controls, "lang" | "close"> & { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} lang={lang} className="guide-modal" aria-label={labels.title[lang]}
      onCancel={(event) => { event.preventDefault(); close(); }}>
      {children}
    </dialog>
  );
}

// 目录已有弹窗，加载失败时只替换内容。再开一个弹窗会让外层遮住关闭按钮。
function Notice({ lang, tools, reminder, loading = false }: Controls & { loading?: boolean }) {
  return (
    <>
      {tools}
      <p className="guide-notice" role="status">{(loading ? labels.loading : labels.unavailable)[lang]}</p>
      {reminder}
    </>
  );
}

function LostWalk(controls: Controls) {
  return <Dialog {...controls}><Notice {...controls} /></Dialog>;
}

function Welcome({ role, lang, close, show, tools, reminder, watch }: Controls & { watch?: () => void }) {
  return (
    <Dialog lang={lang} close={close}>
      {tools}
      <div className="guide-welcome">
        {watch ? (
          <button type="button" className="intro-cover guide-cover" onClick={watch}>
            <Invitation lang={lang} />
          </button>
        ) : <div className="guide-art" aria-hidden="true">
          <svg viewBox="0 0 360 82" fill="none">
            <path d="M-6 66C39 31 66 82 123 48S195 9 243 38s63 23 125-12" stroke="#ffb35e" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 7" />
            <path d="M121 8v12m-6-6h12m105 42v14m-7-7h14M24 15v8m-4-4h8m286 1v6m-3-3h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <span><Icon name="book" /></span><span><Icon name="talk" /></span><span><Icon name="repeat" /></span>
        </div>}
        <p>{labels.title[lang]}</p>
        <h2 tabIndex={-1}>{welcome[role].title[lang]}</h2>
        <p>{welcome[role].description[lang]}</p>
        <div className="guide-actions">
          <button className="primary" type="button" onClick={() => show("walk")}>{labels.hand[lang]} <Icon name="arrow" /></button>
          <button type="button" onClick={() => show("list")}><Icon name="book" />{labels.list[lang]}</button>
        </div>
        <Shortcuts role={role} lang={lang} close={close} show={show} />
      </div>
      {reminder}
    </Dialog>
  );
}

/** 每个身份首次进入时决定是否弹窗。站内导航和定时同步都不会重置当前步骤。 */
export function Guide({ role, ready }: { role: Audience; ready: boolean }) {
  const { display, locale, choose } = useDisplay();
  const [ignore, setIgnore] = useState(() => skipped(role));
  const [page, change] = useState<Panel | null>(ignore ? null : "hello");
  const [failed, setFailed] = useState(false);
  const [language, select] = useState(() => preferred(role, display, locale));
  const lang = locale ?? language;
  const button = useRef<HTMLButtonElement>(null);
  const restore = useRef<"guide" | "intro" | null>(null);
  const { hash, key, pathname, search } = useLocation();
  const navigate = useNavigate();
  const [handled, markHandled] = useState<string>();
  const entry = key + hash;
  const panel = hash === "#guide" && entry !== handled ? "hello" : page;
  function show(next: Panel | null) {
    markHandled(entry);
    change(next);
    // 手动入口只用一次，刷新不再覆盖“下次不再提醒”。
    if (hash === "#guide") void navigate({ pathname, search }, { replace: true });
  }
  // 关闭时在同一次更新里归还焦点。下一帧再聚焦会抢走刚点进的口令框。
  useLayoutEffect(() => {
    if (panel !== null || !restore.current) return;
    const target = restore.current;
    restore.current = null;
    if (target === "intro") playFromGuide();
    else button.current?.focus({ preventScroll: true });
  }, [panel]);
  function close() {
    restore.current = "guide";
    show(null);
  }
  function watch() {
    restore.current = "intro";
    show(null);
  }
  function remember(checked: boolean) {
    try {
      if (checked) localStorage.setItem(skipKey(role), "1");
      else localStorage.removeItem(skipKey(role));
      setFailed(false);
    } catch { setFailed(true); }
    setIgnore(checked);
  }

  const tools = (
    <div className="guide-tools">
      <div role="group" aria-label={labels.language[lang]}>
        {(Object.keys(languages) as Language[]).map((key) => (
          <button type="button" key={key} lang={key} aria-pressed={lang === key}
            onClick={() => { select(key); if (locale) choose(key); }}>{languages[key]}</button>
        ))}
      </div>
      <button type="button" className="guide-close" aria-label={labels.close[lang]} onClick={close}><Icon name="close" /></button>
    </div>
  );
  const reminder = (
    <div className="guide-reminder">
      <label><input type="checkbox" checked={ignore} onChange={(e) => remember(e.target.checked)} />{labels.ignore[lang]}</label>
      {failed && <small role="status">{labels.notSaved[lang]}</small>}
    </div>
  );
  const controls = { role, lang, close, show, tools, reminder };
  return (
    <>
      <button type="button" ref={button} id="guide" className="guide-launch" aria-haspopup="dialog"
        onClick={() => { select(preferred(role, display, locale)); show("hello"); }}>
        <span aria-hidden="true">?</span> <Ui {...labels.title} />
      </button>
      {panel && (ready || handled === entry) && createPortal(
        <Suspense fallback={<Dialog {...controls}><Notice {...controls} loading /></Dialog>}>
          {panel === "hello" ? <Welcome {...controls} watch={locale ? watch : undefined} />
            : panel === "walk" ? <Walk {...controls} />
              : <Dialog {...controls}><Directory {...controls} /></Dialog>}
        </Suspense>,
        document.body,
      )}
    </>
  );
}
