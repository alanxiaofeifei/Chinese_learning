import { useState } from "react";
import { Icon } from "../components/Icon.tsx";
import type { Controls } from "./Guide.tsx";
import { labels, words } from "./lang.ts";
import { lookup } from "./manual.ts";
import { Shortcuts } from "./Shortcuts.tsx";
import "./directory.css";

export default function Directory({ role, lang, show, close, tools, reminder }: Controls) {
  const [value, set] = useState("");
  const sections = lookup(role, value);
  const active = value.trim() !== "";
  const count = sections.reduce((acc, section) => acc + section.items.length, 0);
  return (
    <>
      {tools}
      <div className="guide-directory">
        <div className="guide-directory-head">
          <button type="button" aria-label={labels.back[lang]} onClick={() => show("hello")}><Icon name="previous" /></button>
          <h2 tabIndex={-1}>{labels.list[lang]}</h2>
        </div>
        <div className="guide-search">
          <input type="search" value={value} onChange={(e) => set(e.target.value)}
            aria-label={words("用三种语言搜按钮", "Search in any of the three languages", "Tìm bằng một trong ba ngôn ngữ")[lang]}
            placeholder={words("试试「复习」或「黑板」", "Try Review or Blackboard", "Thử tìm Ôn tập hoặc Bảng")[lang]} />
          {active && <button className="link" type="button" onClick={() => set("")}>{words("清空", "Clear", "Xóa")[lang]}</button>}
        </div>
        {!active && <Shortcuts role={role} lang={lang} close={close} show={show} />}
        <div className="guide-results" role="status">
          {count ? words(count + " 条说明", count + " tips", count + " mục")[lang]
            : words("没找到。试试更短的词，或换一种语言。", "Try a shorter word or a different language.", "Thử từ ngắn hơn hoặc ngôn ngữ khác.")[lang]}
        </div>
        {sections.map(({ title, items }) => (
          <details key={title.zh + active} open={active}>
            <summary>{title[lang]}</summary>
            <dl>
              {items.map(({ name, how }) => (
                <div key={name.zh}>
                  <dt>{name[lang]}</dt>
                  <dd>{how[lang]}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
        <button className="primary" type="button" onClick={() => show("walk")}>{labels.hand[lang]} <Icon name="arrow" /></button>
      </div>
      {reminder}
    </>
  );
}
