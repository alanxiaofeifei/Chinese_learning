import { kindNames } from "../../content/statsCopy.ts";
import { useState } from "react";
import { isDue } from "../../shared/review.ts";
import { findNotes, SEARCH_THRESHOLD } from "../../shared/search.ts";
import { MISTAKE_KINDS, type Mistake, type MistakeKind, type Snapshot } from "../../shared/types.ts";
import { MistakeCard } from "./MistakeCard.tsx";
import { Gloss } from "./Zh.tsx";

const PAGE = 24;
const categories = { all: { zh: "全部", en: "All", vi: "Tất cả" }, ...kindNames };

function List({ notes }: { notes: Mistake[] }) {
  const [count, setCount] = useState(PAGE);
  return (
    <>
      <ul className="mistakes">
        {notes.slice(0, count).map((m) => <MistakeCard key={m.id} mistake={m} />)}
      </ul>
      {count < notes.length && (
        <button className="more-notes" type="button" onClick={() => setCount(count + PAGE)}>
          再看 {Math.min(PAGE, notes.length - count)} 句 · More · Xem thêm
        </button>
      )}
    </>
  );
}

function HiddenNotes({ notes }: { notes: Mistake[] }) {
  const [show, setShow] = useState(false);
  return (
    <div className="hidden-notes">
      <button type="button" aria-expanded={show} onClick={() => setShow(!show)}>
        {show ? "收起到期句 · Hide · Ẩn" : "还有 " + notes.length + " 句到期，展开会看到答案"}
        {!show && <Gloss line={{
          en: notes.length + " due. Show answers",
          vi: notes.length + " câu đến hạn. Hiện đáp án",
        }} />}
      </button>
      {show && <List notes={notes} />}
    </div>
  );
}

export function Notebook({ snap }: { snap: Snapshot }) {
  const [kind, setKind] = useState<MistakeKind | "all">("all");
  const [query, setQuery] = useState("");
  const enabled = snap.mistakes.length >= SEARCH_THRESHOLD;
  const kinds = (Object.keys(MISTAKE_KINDS) as MistakeKind[]).filter((k) =>
    snap.mistakes.some((m) => m.kind === k && (enabled || !isDue(m.dueOn, snap.today))));
  const active = kind !== "all" && kinds.includes(kind) ? kind : "all";
  const { searching, visible, due } = findNotes(snap.mistakes, snap.today, query, active);
  const total = visible.length + due.length;
  const category = categories[active];
  const key = active + "/" + query;

  return (
    <>
      {enabled && (
        <div role="search" className="notebook-search">
          <label htmlFor="note-search">搜原话、改法或说明
            <Gloss line={{ en: "Search original, correction or note", vi: "Tìm câu gốc, cách sửa hoặc ghi chú" }} />
          </label>
          <div className="search-field">
            <input id="note-search" type="search" autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={500} value={query}
              onChange={(e) => setQuery(e.target.value)} />
            <button type="button" disabled={!query} onClick={() => {
              setQuery("");
              document.getElementById("note-search")?.focus();
            }}>清空 · Clear · Xóa</button>
          </div>
        </div>
      )}
      {kinds.length > 1 && (
        <div className="chips note-filters" role="group" aria-label="按类型筛选 · Category · Loại lỗi">
          {(["all", ...kinds] as const).map((k) => (
            <button key={k} type="button" className="chip-button" aria-pressed={active === k}
              title={categories[k].en + " · " + categories[k].vi} onClick={() => setKind(k)}>
              {categories[k].zh}
              <span className="sr-only" lang="en"> {categories[k].en}</span>
              <span className="sr-only" lang="vi"> {categories[k].vi}</span>
            </button>
          ))}
          {!searching && active !== "all" && <Gloss line={category} />}
        </div>
      )}
      {searching && (
        <p className="search-count" role="status">
          {active !== "all" && category.zh + " · "}{total ? "找到 " + total + " 句" : "没找到。试试改法里的一个词，或换个类型。"}
          <Gloss line={{
            en: category.en + " · " + (total ? total + (total === 1 ? " match" : " matches") : "No matches. Try another word or category."),
            vi: category.vi + " · " + (total ? "Tìm thấy " + total + " câu" : "Không tìm thấy. Thử từ hoặc loại lỗi khác."),
          }} />
        </p>
      )}
      {!!due.length && <HiddenNotes notes={due} key={"due/" + key} />}
      {!!visible.length && <List notes={visible} key={key} />}
      {!snap.mistakes.length && <p className="empty">还没有错句。聊天时听到不对的，记在这里，第二天开始复习。
        <Gloss line={{ en: "No notes yet. Corrections from a chat are ready to review the next day.",
          vi: "Chưa có câu sai nào. Câu được sửa trong buổi trò chuyện sẽ bắt đầu ôn từ hôm sau." }} />
      </p>}
      {!searching && !visible.length && !!snap.mistakes.length && (
        <p className="muted">这里的句子都到期了，先做今天的复习。
          <Gloss line={{ en: "All these notes are due. Start with today's reviews.", vi: "Các câu này đều đến hạn. Hãy ôn phần hôm nay trước." }} />
        </p>
      )}
    </>
  );
}
