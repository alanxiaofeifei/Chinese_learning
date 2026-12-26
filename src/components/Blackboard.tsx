import { Examples } from "./Examples.tsx";
import { useEffect, useRef, useState } from "react";
import { BOARD_LIMIT, type Board } from "../../shared/types.ts";
import { api } from "../api.ts";
import type { useBoard } from "../useBoard.ts";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../board.css";

type Editor = Pick<ReturnType<typeof useBoard>, "status" | "failed" | "closing" | "other" | "compose" | "edit" | "flush" | "resolve">;
const title = "课堂黑板 · Blackboard · Bảng lớp";
const expandLabel = "放大黑板 · Expand blackboard · Phóng to bảng";

export function Blackboard({ text, editor, trial, live = false }: {
  text: string; editor?: Editor; trial?: (value: string) => void; live?: boolean;
}) {
  const [large, setLarge] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const reading = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (large && field.current) {
      field.current.setSelectionRange(field.current.value.length, field.current.value.length);
    }
  }, [large]);

  useEffect(() => {
    const body = reading.current;
    if (live && body) body.scrollTop = body.scrollHeight;
  }, [live, text]);

  function panel(expanded: boolean) {
    return (
      <div className="blackboard">
        <div className="board-bar">
          <h2><Icon name="note" />课堂黑板
            {!editor && !trial && <Gloss line={{ en: "Blackboard", vi: "Bảng lớp" }} />}
          </h2>
          {trial && <span>试写 · 只在试带里显示</span>}
          {editor && (
            <span role="status">
              {text.length >= BOARD_LIMIT - 200 && <strong>{text.length} / {BOARD_LIMIT} · </strong>}
              {editor.status} · 学员可见
            </span>
          )}
          {!expanded && (
            <button type="button" aria-label={editor || trial ? "放大黑板" : expandLabel} aria-haspopup="dialog" onClick={(event) => { event.currentTarget.focus(); setLarge(true); }}>
              <Icon name="expand" />放大
            </button>
          )}
        </div>
        {editor || trial ? (
          <textarea data-initial-focus={expanded || undefined} ref={expanded ? field : undefined} aria-label="课堂黑板" readOnly={editor?.closing}
            placeholder="在这里写生词、例句或改法…" spellCheck={false} rows={expanded ? 7 : Math.min(text.split("\n").length, 4)}
            maxLength={BOARD_LIMIT} value={text} onChange={(event) => trial ? trial(event.target.value) : editor?.edit(event.target.value)}
            onCompositionStart={() => editor?.compose(true)} onCompositionEnd={() => editor?.compose(false)}
            onBlur={() => { if (editor && !editor.failed) void editor.flush(); }} />
        ) : (
          <div className="board-reading" role="textbox" aria-multiline="true" aria-readonly="true" aria-label={title} tabIndex={0}
            ref={expanded ? undefined : reading}>
            <Zh>{text}</Zh>
          </div>
        )}
        {editor?.other ? (
          <div className="board-warning" role="alert">
            <p>另一页也写了板书。请对照下方内容，再决定保留哪一份。</p>
            <p className="board-compare">{editor.other.text || "（空白）"}</p>
            <button type="button" onClick={() => editor.resolve(false)}>用另一页的</button>
            <button type="button" onClick={() => editor.resolve(true)}>保留我写的</button>
          </div>
        ) : editor?.failed && (
          <div className="board-warning" role="alert">
            板书还在这里。请检查网络，保存后再收工。
            <button type="button" onClick={() => void editor.flush()}>重试保存</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {panel(false)}
      {large && (
        <Overlay className="board-dialog" label={editor || trial ? "课堂黑板" : title} onClose={() => setLarge(false)}>
          {panel(true)}
        </Overlay>
      )}
    </>
  );
}

export function SavedBoard({ id, practiceTopic }: { id: string; practiceTopic?: string }) {
  const [board, setBoard] = useState<Board | null>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    api<Board>("GET", "/sessions/" + id + "/board").then(
      (value) => { if (active) setBoard(value); },
      () => { if (active) setBoard(null); },
    );
    return () => { active = false; };
  }, [id, attempt]);
  return (
    <section className="saved-board" id="board" tabIndex={-1}>
      {board ? <Blackboard text={board.text} /> : board === null ? (
        <button type="button" onClick={() => { setBoard(undefined); retry(attempt + 1); }}>
          重新加载板书 · Reload notes · Tải lại bảng
        </button>
      ) : <p role="status">正在加载板书… · Loading notes… · Đang tải bảng…</p>}
      {board && practiceTopic && <Examples text={board.text} board topicId={practiceTopic} />}
    </section>
  );
}
