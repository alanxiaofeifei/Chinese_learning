import { useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Icon } from "../components/Icon.tsx";
import { useDisplay, type Language } from "../display.tsx";
import type { Controls } from "./Guide.tsx";
import { labels, words } from "./lang.ts";
import { tour, type Step } from "./route.ts";
import { position } from "./position.ts";
import "./walk.css";

const find = (step: Step) => document.querySelector<HTMLElement>(step.target) ?? undefined;

/** 只让亮起的链接或练习按钮接收交互。恢复时保留应用自己设为 inert 的元素。 */
function isolate(allowed?: HTMLElement) {
  const root = document.getElementById("root")!;
  const changed: HTMLElement[] = [];
  const pause = (el: Element) => {
    if (el instanceof HTMLElement && !el.inert) {
      el.inert = true;
      changed.push(el);
    }
  };
  if (!allowed) pause(root);
  else {
    for (let node: HTMLElement = allowed; node !== root && node.parentElement; node = node.parentElement) {
      for (const child of node.parentElement.children) if (child !== node) pause(child);
    }
  }
  return () => { for (const node of changed) node.inert = false; };
}

function Sample({ lang }: { lang: Language }) {
  const [answer, flip] = useState(false);
  return (
    <div className="walk-example">
      <div lang="zh-CN">{answer ? "我在家吃饭。" : "我吃饭在家。"}</div>
      <button type="button" aria-expanded={answer} onClick={() => flip(!answer)}>
        {answer ? words("再试", "Retry", "Thử lại")[lang] : words("看答案", "Show answer", "Xem đáp án")[lang]}
      </button>
      {answer && <p role="status">{words("正式复习时再选「没想起来」「提示后说对」或「脱口而出」。评错可以撤销。",
        "In Review, choose Forgot, With help or Easy. You can undo the last rating.",
        "Khi ôn thật, chọn Quên, Cần gợi ý hoặc Nói ngay. Có thể hoàn tác lần đánh giá vừa rồi.")[lang]}</p>}
    </div>
  );
}

export default function Walk({ role, lang, show, close, tools, reminder }: Controls) {
  const pathname = useLocation().pathname.replace(/\/+$/, "") || "/";
  const navigate = useNavigate();
  const { locale } = useDisplay();
  const [steps] = useState(() => tour(role, pathname, Boolean(locale),
    Boolean(document.querySelector<HTMLInputElement>("#passcode")?.value || document.querySelector<HTMLInputElement>("#username")?.value),
    Boolean(document.querySelector(".student-shield"))));
  const [index, jump] = useState(0);
  const [exploring, explore] = useState(false);
  const [anchor, setAnchor] = useState<{ step: Step; element?: HTMLElement }>();
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = steps[index]!;
  const end = index === steps.length - 1;
  const returnHome = role === "learner" && steps[0]?.path === "/" && pathname !== "/";
  const ready = !exploring && anchor?.step === step && pathname === step.path;
  const target = ready ? anchor.element : undefined;
  const action = target && step.try ? target : undefined;

  // 真实导航后，等目标页和按需加载的组件就绪。没有入口时保留说明和返回路径。
  useLayoutEffect(() => {
    if (exploring || pathname !== step.path) return;
    function locate(missing = false) {
      const element = find(step);
      if (element?.getClientRects().length || missing) {
        setAnchor((old) => old?.step === step && old.element === element ? old : { step, element });
      }
    }
    locate();
    const observer = new MutationObserver(() => locate());
    observer.observe(document.getElementById("root")!, { subtree: true, childList: true });
    const timer = setTimeout(() => locate(true), 4200);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [step, pathname, exploring]);

  // 看图和试带使用网站自己的弹窗。关掉它就接着走，不拦截它的键盘或焦点。
  useLayoutEffect(() => {
    if (!exploring) return;
    let opened = false;
    function changed() {
      if (document.querySelector("dialog.overlay[open]")) opened = true;
      else if (opened) {
        explore(false);
        jump(index + 1);
      }
    }
    const observer = new MutationObserver(changed);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    changed();
    const timer = setTimeout(() => { if (!opened) explore(false); }, 1500);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, [exploring, index]);

  useLayoutEffect(() => {
    if (exploring) return;
    const container = card.current!;
    const move = () => position(frame.current!, container, target);
    const resize = new ResizeObserver(move);
    resize.observe(container);
    resize.observe(document.getElementById("root")!);
    if (target) resize.observe(target);
    window.addEventListener("resize", move);
    window.visualViewport?.addEventListener("resize", move);
    window.addEventListener("scroll", move);
    move();
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", move);
      window.visualViewport?.removeEventListener("resize", move);
      window.removeEventListener("scroll", move);
    };
  }, [target, exploring, lang]);

  useLayoutEffect(() => {
    if (exploring) return;
    card.current!.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [index, exploring, ready]);

  useLayoutEffect(() => {
    if (exploring) return;
    const restore = isolate(action);
    function follow(event: MouseEvent) {
      if (!action || !(event.target instanceof Node) || !action.contains(event.target)) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (step.try?.opens === "dialog") explore(true);
      else jump(index + 1);
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (event.key !== "Tab") return;
      event.preventDefault();
      const controls = Array.from(card.current!.querySelectorAll<HTMLElement>("button:not(:disabled),input"));
      if (action) controls.push(action);
      const n = controls.findIndex((c) => c === document.activeElement);
      const next = n < 0 ? (event.shiftKey ? controls.length - 1 : 0) : (n + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
      controls[next]?.focus({ preventScroll: true });
      if (controls[next] !== action) controls[next]?.scrollIntoView({ block: "nearest" });
    }
    // 浏览器的后退优先，避免步骤指向已经离开的页面。
    window.addEventListener("popstate", close);
    document.addEventListener("click", follow, true);
    document.addEventListener("keydown", key, true);
    return () => {
      restore();
      window.removeEventListener("popstate", close);
      document.removeEventListener("click", follow, true);
      document.removeEventListener("keydown", key, true);
    };
  }, [step, action, index, close, exploring]);

  function move(next: number) {
    const destination = steps[next];
    if (!destination) {
      if (returnHome) void navigate("/");
      return close();
    }
    if (destination.path !== pathname) void navigate(destination.path);
    jump(next);
  }
  if (exploring) return null;
  return (
    <div className="walk" lang={lang}>
      <div ref={frame} className={target ? "walk-light" : "walk-light dimmed"} aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="walk-heading" aria-describedby="walk-body"
        className="walk-card" ref={card} data-step={index + 1}>
        {tools}
        <div className="walk-content">
          <div className="walk-status">
            <span>{labels.progress[lang]} {index + 1} / {steps.length}</span>
            <div><span style={{ width: (index + 1) * 100 / steps.length + "%" }} /></div>
          </div>
          <div className="walk-instruction" key={index}>
            <h2 tabIndex={-1} ref={heading} id="walk-heading">{step.title[lang]}</h2>
            <p id="walk-body">{step.detail[lang]}</p>
            {!ready && <small role="status">{labels.loading[lang]}</small>}
            {ready && !target && <small role="status">{labels.unavailable[lang]}</small>}
            {step.demo && <Sample lang={lang} />}
          </div>
          <div className="walk-nav">
            <button className="walk-back" type="button" aria-label={labels.back[lang]}
              onClick={() => index === 0 ? show("hello") : move(index - 1)}><Icon name="previous" /></button>
            {(step.try?.opens === "dialog" || step.try?.opens === "sample") && <button type="button" className="link" onClick={() => move(index + 1)}>{labels.skip[lang]}</button>}
            {end && <button type="button" className="link" onClick={() => show("list")}>{labels.list[lang]}</button>}
            <button className="primary" type="button" disabled={!ready}
              onClick={() => action ? action.click() : move(index + 1)}>
              {(end ? (returnHome ? words("回到今晚", "Tonight", "Tối nay") : labels.done) : action && step.try ? step.try.label : labels.next)[lang]}
              <Icon name={end ? "check" : "arrow"} />
            </button>
          </div>
        </div>
        {reminder}
      </div>
    </div>
  );
}
