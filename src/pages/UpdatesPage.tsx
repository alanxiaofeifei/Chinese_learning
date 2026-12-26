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
            {item.id === "5.10" && <BoardGuide />}
            {item.id === "finish-summary" && <ReleaseNotes />}
            <Link to={item.to}>{item.action} <span aria-hidden="true">→</span></Link>
          </li>
        ))}
      </ol>
    </article>
  );
}

function BoardGuide() {
  const [open, setOpen] = useState(false);
  return (
    <details className="board-guide" onToggle={(event) => {
      const panel = event.currentTarget;
      if (!panel.open) panel.querySelector("video")?.pause();
      setOpen(panel.open);
    }}>
      <summary>看 26 秒演示 · 从板书到复习</summary>
      {open && (
        <video controls playsInline muted preload="none" width={1280} height={940}
          poster="/guides/blackboard.webp" aria-label="课堂黑板和学员复习的无声演示" aria-describedby="board-guide-steps">
          <source src="/guides/blackboard.webm" type='video/webm; codecs="vp9"' />
          <source src="/guides/blackboard.mp4" type="video/mp4" />
        </video>
      )}
      <p id="board-guide-steps">教练在共享的标签页写黑板。点“放大”继续写，按 Esc 回到原题。等到“已保存”再关页。学员从首页点“回看课堂黑板”，选一句，点“换一句”或“问 AI”。</p>
    </details>
  );
}
