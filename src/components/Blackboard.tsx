import { Ui, useText } from "./Ui.tsx";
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


export function Blackboard({ text, editor, trial, live = false }: {
  text: string; editor?: Editor; trial?: (value: string) => void; live?: boolean;
}) {
  const name = useText();
  const title = name("课堂黑板", "Blackboard", "Bảng lớp");
  const expandLabel = name("放大黑板", "Expand blackboard", "Phóng to bảng");
  const [large, setLarge] = useState(false);
  const write = trial ?? editor?.edit;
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
            <Gloss line={{ en: "Blackboard", vi: "Bảng lớp" }} />
          </h2>
          {trial && <Ui zh="试写 · 只在试带里显示" en="Practice only" vi="Chỉ dùng thử" />}
          {editor && (
            <span role="status">
              {text.length >= BOARD_LIMIT - 200 && <strong>{text.length} / {BOARD_LIMIT} · </strong>}
              <Ui inline {...editor.status} /> · <Ui inline zh="学员可见" en="Shared" vi="Dùng chung" />
            </span>
          )}
          {!expanded && (
            <button type="button" aria-label={expandLabel} aria-haspopup="dialog" onClick={(event) => { event.currentTarget.focus(); setLarge(true); }}>
              <Icon name="expand" /><Ui zh="放大黑板" en="Expand blackboard" vi="Phóng to bảng" />
            </button>
          )}
        </div>
        {editor || trial ? (
          <textarea data-initial-focus={expanded || undefined} ref={expanded ? field : undefined} aria-label={title} readOnly={editor?.closing}
            placeholder={name("在这里写生词、例句或改法…", "Words or examples", "Từ hoặc câu mẫu")} spellCheck={false} rows={expanded ? 7 : Math.min(text.split("\n").length, 4)}
            maxLength={BOARD_LIMIT} value={text} onChange={(event) => write?.(event.currentTarget.value)}
            onCompositionStart={() => editor?.compose(true)}
            onCompositionEnd={(event) => {
              // Firefox 可能先结束组词，再发最后一次 input。先接住整段文字，避免重绘时还原旧值。
              const value = event.currentTarget.value;
              if (value !== text) write?.(value);
              editor?.compose(false);
            }}
            onBlur={() => { if (editor && !editor.failed) void editor.flush(); }} />
        ) : (
          <div className="board-reading" role="textbox" aria-multiline="true" aria-readonly="true" aria-label={title} tabIndex={0}
            ref={expanded ? undefined : reading}>
            <Zh>{text}</Zh>
          </div>
        )}
        {editor?.other ? (
          <div className="board-warning" role="alert">
            <p><Ui zh="另一页也写了板书。请对照下方内容，再决定保留哪一份。" en="Another tab changed the board. Compare both versions before choosing." vi="Thẻ khác đã sửa bảng. Hãy so sánh rồi chọn bản cần giữ." /></p>
            <p className="board-compare">{editor.other.text || name("（空白）", "Empty", "Trống")}</p>
            <button type="button" onClick={() => editor.resolve(false)}><Ui zh="用另一页的" en="Use other tab" vi="Dùng bản ở thẻ khác" /></button>
            <button type="button" onClick={() => editor.resolve(true)}><Ui zh="保留我写的" en="Keep mine" vi="Giữ bản của tôi" /></button>
          </div>
        ) : editor?.failed && (
          <div className="board-warning" role="alert">
            <Ui zh="板书还在这里。请检查网络，保存后再收工。" en="Check your connection and save the board before finishing." vi="Kiểm tra kết nối và lưu bảng trước khi kết thúc." />
            <button type="button" onClick={() => void editor.flush()}><Ui zh="重试保存" en="Retry saving" vi="Thử lưu lại" /></button>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {panel(false)}
      {large && (
        <Overlay className="board-dialog" label={title} onClose={() => setLarge(false)}>
          {panel(true)}
        </Overlay>
      )}
    </>
  );
}

export function SavedBoard({ id, practiceTopic, anchor = "board" }: { id: string; practiceTopic?: string; anchor?: string }) {
  const [board, setBoard] = useState<Board | null>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    // 同一轮渲染里如果面板已经卸载，不再重复读取这堂课的板书。
    queueMicrotask(() => {
      if (!active) return;
      api<Board>("GET", "/sessions/" + id + "/board").then(
        (value) => { if (active) setBoard(value); },
        () => { if (active) setBoard(null); },
      );
    });
    return () => { active = false; };
  }, [id, attempt]);
  return (
    <section className="saved-board" id={anchor} tabIndex={-1}>
      {board ? <Blackboard text={board.text} /> : board === null ? (
        <button type="button" onClick={() => { setBoard(undefined); retry(attempt + 1); }}>
          <Ui zh="重新加载板书" en="Reload notes" vi="Tải lại bảng" />
        </button>
      ) : <p role="status"><Ui inline zh="正在加载板书…" en="Loading notes…" vi="Đang tải bảng…" /></p>}
      {board && practiceTopic && <Examples text={board.text} board topicId={practiceTopic} />}
    </section>
  );
}
