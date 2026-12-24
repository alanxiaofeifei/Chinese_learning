import { useEffect, useState } from "react";
import { Link } from "react-router";
import { changes, latestChange } from "../../content/changelog.ts";
import { ReleaseNotes } from "../components/ReleaseNotes.tsx";
import { KEY } from "../updates.ts";

export function UpdatesPage({ seen, markSeen }: { seen: string | null; markSeen: (id: string) => void }) {
  // 保留进入页面时的标记，读完离开再进来才消失。
  const [firstRead] = useState(() => changes.findIndex((item) => item.id === seen));
  useEffect(() => {
    try {
      localStorage.setItem(KEY, latestChange);
    } catch {
      // 禁用存储时仍可在这次访问中记住已读。
    }
    markSeen(latestChange);
  }, [markSeen]);

  return (
    <article className="updates">
      <h1>最近更新</h1>
      <ol>
        {changes.map((item, i) => (
          <li key={item.id}>
            <time dateTime={item.date}>{item.date}</time>
            {(firstRead < 0 || i < firstRead) && <span className="fresh">新</span>}
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
            {item.id === "finish-summary" && <ReleaseNotes />}
            <Link to={item.to}>{item.action} <span aria-hidden="true">→</span></Link>
          </li>
        ))}
      </ol>
    </article>
  );
}
