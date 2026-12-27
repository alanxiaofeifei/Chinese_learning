import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Ui, useText } from "./Ui.tsx";

const Deck = lazy(() => import("../listening/Listening.tsx").catch(() => ({ default: Unavailable })));

function Unavailable() {
  return <p className="empty" role="alert"><Ui zh="听力练习没加载好。关掉窗口可以接着聊。" en="Listening is unavailable. Close to keep talking." vi="Chưa tải được bài nghe. Đóng cửa sổ để tiếp tục trò chuyện." /></p>;
}

/** 话题地图可以直达整套练习。预习和上课在原页听，保留板书、题号和草稿。 */
export function ListeningButton({ topicId }: { topicId?: string }) {
  const [open, setOpen] = useState(false);
  const text = useText();
  const label = <><Icon name="volume" /><Ui zh="听真人说" en="Real voices" vi="Nghe người thật" /></>;
  if (!topicId) return <Link className="button listen-entry" to="/listening">{label}</Link>;
  return (
    <>
      <button type="button" className="listen-entry" id="real-voices" aria-haspopup="dialog" onClick={() => setOpen(true)}>{label}</button>
      {open && createPortal(
        <Overlay className="listen-dialog" label={text("听真人说", "Real voices", "Nghe người thật")} onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="empty" role="status"><Ui zh="正在加载…" en="Loading…" vi="Đang tải…" /></p>}>
            <Deck topicId={topicId} />
          </Suspense>
        </Overlay>,
        document.body,
      )}
    </>
  );
}
