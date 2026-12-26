import { Ui, useText } from "./Ui.tsx";
import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { Gloss } from "./Zh.tsx";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";

const Deck = lazy(() => import("./ExpressionDeck.tsx").catch(() => ({ default: Unavailable })));

function Unavailable() {
  return (
    <p className="empty" role="alert">
      口语卡没加载好。关掉窗口，可以接着聊。
      <Gloss line={{ en: "Cards unavailable. Close this window to keep talking.", vi: "Chưa tải được thẻ. Hãy đóng cửa sổ để tiếp tục trò chuyện." }} />
    </p>
  );
}

/** 只在主动打开后加载例句。课内只练当下这节课，不占用开场题号。 */
export function ExpressionButton({ topicId }: { topicId?: string }) {
  const text = useText();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="expression-button" id="natural-expressions" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="swap" />
        <span>{topicId ? "练一句地道说法" : "地道说法"}
          <Gloss line={topicId
            ? { en: "Try a phrase", vi: "Thử nói một câu" }
            : { en: "Expressions", vi: "Cách nói tự nhiên" }} />
        </span>
      </button>
      {open && createPortal(
        <Overlay className="expression-dialog" label={text("地道说法", "Expressions", "Cách nói tự nhiên")} onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="empty" role="status"><Ui zh="正在加载…" en="Loading…" vi="Đang tải…" /></p>}>
            <Deck topicId={topicId} />
          </Suspense>
        </Overlay>,
        document.body,
      )}
    </>
  );
}
