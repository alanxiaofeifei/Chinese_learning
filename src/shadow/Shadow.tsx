import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { foodClips } from "../../content/foodClips.ts";
import { passages } from "../../content/shadow.ts";
import type { TextInfo, PrivateText } from "../../shared/shadow.ts";
import type { Topic } from "../../content/types.ts";
import { api, ApiError } from "../api.ts";
import { useData } from "../data.tsx";
import { Icon } from "../components/Icon.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { Overlay } from "../components/Overlay.tsx";
import { SceneArt } from "../components/SceneArt.tsx";
import { Practice } from "./Player.tsx";
import { cover, importedDeck, lessonDeck, nativeDeck, type Deck } from "./deck.ts";
import "./shadow.css";

const ImportText = lazy(() => import("./ImportText.tsx").then((m) => ({ default: m.ImportText })));
const AddVoice = lazy(() => import("./AddVoice.tsx").then((m) => ({ default: m.AddVoice })));
const WholeVoice = lazy(() => import("./AddVoice.tsx").then((m) => ({ default: m.WholeVoice })));

function Shelf({ close, create }: { close: () => void; create: () => void }) {
  const { snap } = useData();
  const text = useText();
  const [items, setItems] = useState<TextInfo[]>();
  const [failed, warn] = useState(false);
  const [reload, retry] = useState(0);
  useEffect(() => {
    if (!snap?.role) return;
    const controller = new AbortController();
    api<TextInfo[]>("GET", "/shadow", undefined, { signal: controller.signal })
      .then(setItems, () => { if (!controller.signal.aborted) warn(true); });
    return () => controller.abort();
  }, [snap?.role, reload]);

  return (
    <Overlay className="shadow-dialog shadow-shelf" label={text("换课文", "Switch text", "Đổi bài")} onClose={close}>
      {snap && <section>
        <h2><Ui zh="两个人的课文" en="Shared texts" vi="Bài của hai người" /></h2>
        <button type="button" className="link" onClick={create}><Icon name="note" /><Ui inline zh="导入课文" en="Import text" vi="Nhập bài" /></button>
        {failed ? <button type="button" onClick={() => { warn(false); retry(reload + 1); }}><Ui inline zh="重试" en="Retry" vi="Thử lại" /></button> :
          items ? <ul>{items.map((book) =>
            <li key={book.id}><Link to={"/shadow/text/" + book.id} onClick={close}>
              <span>{book.title}</span><small>{book.count} <Icon name="arrow" /></small>
            </Link></li>)}</ul> : <Loading />}
      </section>}
      <h2 data-initial-focus tabIndex={-1}><Ui zh="真人原声" en="Real voices" vi="Giọng thật" /></h2>
      <ul>{passages.map((p) => <li key={p.id}>
        <Link to={"/shadow/" + p.id} onClick={close}>
          <SceneArt id={cover(p)} small />
          <Ui {...p.title} />
          <small>{p.lines.length} <Icon name="arrow" /></small>
        </Link>
      </li>)}</ul>
    </Overlay>
  );
}

function Loading() {
  return <p role="status"><Ui inline zh="正在加载…" en="Loading…" vi="Đang tải…" /></p>;
}

type Panel = "shelf" | "import" | "whole" | number;
function Reader({ deck, refresh }: { deck: Deck; refresh?: () => Promise<void> }) {
  const { snap } = useData();
  const text = useText();
  const navigate = useNavigate();
  const [panel, show] = useState<Panel>();
  const [removing, setRemoving] = useState(false);
  const [failed, warn] = useState(false);
  const { book, lesson } = deck;
  const from: unknown = useLocation().state?.foodTopic;
  const linked = !book && typeof from === "string" && foodClips.get(from)?.some((id) => id === deck.lines[0]?.source?.id);
  const back = lesson ? "/topics/" + lesson : linked ? "/topics/" + from + "#food-voices" : undefined;
  const close = () => show(undefined);
  const create = () => show("import");
  const pick = () => show("shelf");

  async function remove() {
    if (!book || removing || !window.confirm(text("确定删除这篇课文？双方都会看不到。", "Delete this text for both of you?", "Xóa bài này cho cả hai người?"))) return;
    setRemoving(true);
    try {
      await api("DELETE", "/shadow/" + book.id);
      void navigate("/shadow", { replace: true });
    } catch {
      warn(true); setRemoving(false); await refresh?.();
    }
  }

  return (
    <article className="shadow-page">
      <div className="shadow-title">
        <h1><Ui zh="影子跟读" en="Shadowing" vi="Nói đuổi" /></h1>
        {snap ? <button type="button" className="shadow-import" aria-haspopup="dialog" onClick={create}>
          <Icon name="note" /><Ui zh="导入课文" en="Import text" vi="Nhập bài" />
        </button> : <Link className="button shadow-import" to="/"><Ui zh="登录后导入" en="Sign in to import" vi="Đăng nhập để nhập bài" /></Link>}
      </div>
      {back && <Link className="shadow-back" to={back}>
        <Icon name="previous" /><Ui inline zh="回到本课" en="Back to lesson" vi="Quay lại bài học" />
      </Link>}
      {book && book.lines.length > 1 && book.recordings.length < book.lines.length && <button type="button" className="shadow-whole" onClick={() => show("whole")}>
        <Icon name="volume" /><Ui inline zh="给整篇配音" en="Split a recording" vi="Tách bản ghi cả bài" />
      </button>}
      <Practice deck={deck} open={panel !== undefined} pick={pick} edit={show} />
      <div className="shadow-bottom">
        <Link to="/topics"><Icon name="book" /><Ui inline zh="看图选课" en="Topics" vi="Chủ đề" /></Link>
        <Link to="/listening"><Icon name="volume" /><Ui inline zh="听真人说" en="Listening" vi="Luyện nghe" /></Link>
        {book && book.owner === snap?.role && (book.recordings.length ?
          <p><Ui inline zh="删除课文前，请先由录音者逐句移除录音。" en="To delete this text, have each uploader remove their recordings first." vi="Trước khi xóa bài, người tải lên cần xóa từng bản ghi của mình." /></p>
          : <button type="button" className="link danger" disabled={removing} onClick={remove}>
            <Ui inline zh="删除课文" en="Delete text" vi="Xóa bài" />
          </button>)}
        {failed && <p role="alert"><Ui zh="删除未确认，请检查连接和录音状态。" en="Deletion not confirmed. Check your connection and recordings." vi="Chưa xác nhận xóa. Hãy kiểm tra mạng và bản ghi." /></p>}
      </div>
      {panel === "shelf" && <Shelf close={close} create={create} />}
      {snap && panel !== undefined && panel !== "shelf" && (
        <Suspense fallback={<Loading />}>
          {panel === "import" ? <ImportText close={close} saved={(id) => { close(); void navigate("/shadow/text/" + id); }} />
            : panel === "whole" ? <WholeVoice deck={deck} refresh={refresh} close={close} />
            : <AddVoice deck={deck} role={snap.role} index={panel} select={show} refresh={refresh} close={close} />}
        </Suspense>
      )}
    </article>
  );
}

function NotAvailable({ retry }: { retry?: () => void }) {
  return <div className="shadow-page"><h1><Ui zh="暂时打不开这篇课文" en="Text unavailable" vi="Chưa mở được bài này" /></h1>
    {retry && <button type="button" onClick={retry}><Ui zh="重试" en="Retry" vi="Thử lại" /></button>}
    <Link className="button" to="/shadow"><Ui zh="回到影子跟读" en="Back to shadowing" vi="Về phần nói đuổi" /></Link></div>;
}

function SharedText({ id }: { id: string }) {
  const [data, update] = useState<PrivateText>();
  const [status, set] = useState<"read" | "missing" | "offline">("read");
  const pending = useRef<AbortController | null>(null);
  const read = useCallback(async () => {
    pending.current?.abort();
    const controller = pending.current = new AbortController();
    try {
      const next = await api<PrivateText>("GET", "/shadow/" + encodeURIComponent(id), undefined, { signal: controller.signal });
      if (controller.signal.aborted) return;
      update((prev) => prev && JSON.stringify(prev.recordings) === JSON.stringify(next.recordings) ? prev : next);
      set("read");
    } catch (e) {
      if (!controller.signal.aborted) set(e instanceof ApiError && e.status === 404 ? "missing" : "offline");
    }
  }, [id]);
  useEffect(() => {
    void read();
    const sync = () => { if (!document.hidden) void read(); };
    const timer = window.setInterval(sync, 15000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer); document.removeEventListener("visibilitychange", sync); pending.current?.abort();
    };
  }, [read]);
  if (status === "missing") return <NotAvailable />;
  if (!data) return status === "offline" ? <NotAvailable retry={read} /> : <Loading />;
  return <>
    {status === "offline" && <button type="button" onClick={read}><Ui zh="同步失败，重试" en="Retry sync" vi="Thử đồng bộ lại" /></button>}
    <Reader deck={importedDeck(data)} refresh={read} />
  </>;
}

function Lesson({ id }: { id: string }) {
  const { snap } = useData();
  const [topic, pick] = useState<Topic | null>();
  useEffect(() => {
    void import("../../content/index.ts").then((m) => pick(m.topicById.get(id) ?? null), () => pick(null));
  }, [id]);
  if (topic === undefined) return <Loading />;
  return topic ? <Reader deck={lessonDeck(topic, snap?.recordings ?? [])} /> : <NotAvailable />;
}

export function Shadow() {
  const { passage, text, topic } = useParams();
  if (text) return <SharedText key={text} id={text} />;
  if (topic) return <Lesson key={topic} id={topic} />;
  const p = passage ? passages.find((p) => p.id === passage) : passages[0];
  return p ? <Reader deck={nativeDeck(p)} key={p.id} /> : <NotAvailable />;
}
