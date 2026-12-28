import { useData } from "../data.tsx";
import { Ui } from "./Ui.tsx";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { Practice } from "../../shared/examples.ts";
import type { Mistake } from "../../shared/types.ts";

const Card = lazy(() => import("./PracticeCard.tsx")
  .then(({ PracticeCard }) => ({ default: PracticeCard }))
  .catch(() => ({ default: () => <p className="muted"><Ui zh="例句暂时没加载好" en="Examples unavailable" vi="Chưa tải được ví dụ" /></p> })));

/** 首页滚到反馈时才加载。翻答案、打开板书等主动操作立即加载，方便键盘导航。 */
export function Examples({ defer = false, ...props }: Practice & { defer?: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(!defer);
  useEffect(() => {
    const target = container.current;
    if (!target || ready) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setReady(true);
    }, { rootMargin: "60px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div ref={container}>
      {ready && <Suspense fallback={null}><Card {...props} /></Suspense>}
    </div>
  );
}

export function NoteExamples({ mistake, topicId }: { mistake: Mistake; topicId?: string }) {
  const { snap } = useData();
  const [open, setOpen] = useState(false);
  return (
    <details className="note-examples" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{snap?.tipsAllowed === false
        ? <Ui inline zh="练例句" en="Examples" vi="Ví dụ" />
        : <Ui inline zh="练例句 / 问 AI" en="Examples & AI" vi="Ví dụ & AI" />}</summary>
      {open && <Examples corrections={[mistake]} topicId={topicId} />}
    </details>
  );
}
