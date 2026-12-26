import { Ui, useText } from "./Ui.tsx";
import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { CLIPS, type ClipId, clipIds } from "../../content/clips.ts";
import { Gloss } from "./Zh.tsx";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";

const Studio = lazy(() => import("./FilmStudio.tsx").catch(() => ({ default: Unavailable })));

function Unavailable() {
  return (
    <p className="empty" role="alert">
      短片没加载好。关掉窗口，接着看图聊吧。
      <Gloss line={{ en: "Clips unavailable. Close this window to keep talking about the picture.", vi: "Chưa tải được phim. Hãy đóng cửa sổ để tiếp tục nói theo tranh." }} />
    </p>
  );
}

export function FilmButton({ clip }: { clip?: ClipId }) {
  const text = useText();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={clip ? "film-open" : "film-library"} id={clip ? "watch-clip" : "short-films"}
        aria-haspopup="dialog" onClick={() => setOpen(true)}
        aria-label={clip ? text(`看短片 ${Math.round(CLIPS[clip].seconds)} 秒`, "Watch a clip", "Xem phim") : undefined}>
        <Icon name="play" />
        {clip ? <Ui zh={`看短片 ${Math.round(CLIPS[clip].seconds)} 秒`} en="Watch a clip" vi="Xem phim" /> : (
          <span>短片接话 · {clipIds.length} 段<Gloss line={{ en: "Film clips", vi: "Phim ngắn" }} /></span>
        )}
      </button>
      {open && createPortal(
        <Overlay className="film-dialog" label={text("短片接话", "Film dialogue", "Luyện thoại phim")} onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="empty" role="status"><Ui zh="正在加载…" en="Loading…" vi="Đang tải…" /></p>}>
            <Studio initial={clip} />
          </Suspense>
        </Overlay>,
        document.body,
      )}
    </>
  );
}
