import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { inputIssue, isReviewTip, QUESTION_MAX, SENTENCE_MAX, type ReviewTip, type TipRequest } from "../../shared/reviewTip.ts";
import { api, ApiError } from "../api.ts";
import { useDisplay } from "../display.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../tip.css";

const notices = {
  checking: { zh: "正在检查…", en: "Checking…", vi: "Đang kiểm tra…" },
  disabled: { zh: "AI 暂未开启，可以继续练例句。", en: "AI is off. You can still practice.", vi: "AI chưa bật. Bạn vẫn có thể luyện câu." },
  failed: { zh: "暂时没拿到建议，可以继续练例句。", en: "No reply. You can keep practicing.", vi: "Chưa có phản hồi. Bạn vẫn có thể luyện câu." },
  offline: { zh: "暂时连不上，可以继续练例句。", en: "No connection. You can still practice.", vi: "Mất kết nối. Bạn vẫn có thể luyện câu." },
  login: { zh: "请重新登录学员账号。", en: "Sign in again as a learner.", vi: "Hãy đăng nhập lại với vai trò học viên." },
  sentence: { zh: "请只留一句中文，最多 200 字。", en: "Use one Chinese sentence, up to 200 characters.", vi: "Chỉ giữ một câu tiếng Trung, tối đa 200 ký tự." },
  question: { zh: "问题限一行，最多 120 字。", en: "One line, up to 120 characters.", vi: "Một dòng, tối đa 120 ký tự." },
  contact: { zh: "请去掉联系方式和网址。", en: "Remove contact details and links.", vi: "Hãy bỏ thông tin liên hệ và đường dẫn." },
  sending: { zh: "正在等回答…", en: "Waiting for a reply…", vi: "Đang chờ trả lời…" },
};

function Notice({ name }: { name: keyof typeof notices }) {
  const line = notices[name];
  return <p className="tip-notice" role={name === "sending" || name === "checking" ? "status" : "alert"}>
    {line.zh}<Gloss line={line} />
  </p>;
}

function problem(error: unknown) {
  if (error instanceof ApiError) {
    if ([401, 403].includes(error.status)) return "login";
    if (error.status === 503) return "disabled";
    if (error.status === 0) return "offline";
  }
  return "failed";
}

function ButtonText({ zh, en, vi }: { zh: string; en: string; vi: string }) {
  const { display } = useDisplay();
  return <span>{zh}{display.en && <span lang="en"> · {en}</span>}{display.vi && <span lang="vi"> · {vi}</span>}</span>;
}

interface Props { source: string; example?: string; close: () => void }

export function TipDialog({ source, example, close }: Props) {
  const [state, setState] = useState<"checking" | "ready" | "disabled" | "offline" | "login" | "failed">("checking");
  const [attempt, retry] = useState(0);
  const [reply, setReply] = useState<ReviewTip>();
  // 两句分别临时编辑。切回原句时保留学员已经去掉的私人信息。
  const [useExample, selectExample] = useState(false);
  const [originalDraft, editOriginal] = useState(source);
  const [exampleDraft, editExample] = useState(example ?? "");
  const sentence = useExample ? exampleDraft : originalDraft;
  const [question, ask] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState<ReturnType<typeof problem>>();
  const pending = useRef<AbortController | null>(null);
  const field = useId();
  const notice = useId();
  const panel = useRef<HTMLElement>(null);
  const issue = inputIssue(sentence, question);

  useEffect(() => {
    const status = new AbortController();
    api<{ available: boolean }>("GET", "/review-tip", undefined, {
      signal: AbortSignal.any([status.signal, AbortSignal.timeout(7000)]),
    }).then((data) => {
      if (!status.signal.aborted) setState(data.available === true ? "ready" : "disabled");
    }, (error) => {
      if (!status.signal.aborted) setState(problem(error));
    });
    return () => {
      status.abort();
      pending.current?.abort();
    };
  }, [attempt]);

  useLayoutEffect(() => {
    panel.current?.closest("dialog")?.scrollTo(0, 0);
    panel.current?.querySelector("h2")?.focus({ preventScroll: true });
  }, [reply]);

  // 只有确认按钮可以调用。关闭弹窗、切换例句、按回车和网络恢复都不发问。
  async function send() {
    if (state !== "ready" || issue || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setSending(true);
    setFailed(undefined);
    try {
      const request: TipRequest = { sentence: sentence.trim(), question: question.trim(), confirmed: true };
      const data = await api<unknown>("POST", "/review-tip", request, {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(23_000)]),
      });
      if (!isReviewTip(data)) throw new Error();
      if (!controller.signal.aborted) setReply(data);
    } catch (error) {
      if (!controller.signal.aborted) setFailed(problem(error));
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setSending(false);
    }
  }

  return (
    <section className="tip-content" ref={panel}>
      <h2 tabIndex={-1}>
        {reply ? <>AI 短建议<Gloss line={{ en: "AI tip", vi: "Gợi ý từ AI" }} /></>
          : <>问 AI<Gloss line={{ en: "Ask AI", vi: "Hỏi AI" }} /></>}
      </h2>
      {state !== "ready" ? (
        <>
          <Notice name={state} />
          {(state === "offline" || state === "failed") && (
            <button type="button" onClick={() => { setState("checking"); retry(attempt + 1); }}><ButtonText zh="重试" en="Retry" vi="Thử lại" /></button>
          )}
        </>
      ) : reply ? (
        <>
          <div className="tip-result" aria-live="polite">
            <div className="practice-card sample-body">
              <p><Zh>{reply.example.zh}</Zh></p>
              <Gloss line={reply.example} />
            </div>
            <p>{reply.tip.zh}<Gloss line={reply.tip} /></p>
          </div>
          <p className="muted"><ButtonText zh="仅供参考" en="AI may be wrong" vi="Chỉ tham khảo" /></p>
          <div className="tip-buttons">
            <button type="button" onClick={() => { ask(""); setReply(undefined); }}><ButtonText zh="再问" en="Ask" vi="Hỏi tiếp" /></button>
            <button type="button" className="primary" onClick={close}><ButtonText zh="继续练" en="Practice" vi="Luyện tiếp" /></button>
          </div>
        </>
      ) : (
        <>
          <div className="tip-field">
            <div className="tip-line">
              <label htmlFor={field}>发这句<Gloss line={{ en: "Sentence", vi: "Câu muốn hỏi" }} /></label>
              {example && example !== source && (
                <button type="button" disabled={sending}
                  onClick={() => { selectExample(!useExample); setFailed(undefined); }}>
                  {useExample ? <ButtonText zh="用原句" en="Original" vi="Câu gốc" />
                    : <ButtonText zh="用例句" en="Example" vi="Ví dụ" />}
                </button>
              )}
            </div>
            <textarea id={field} className="tip-sentence" autoComplete="off" spellCheck={false}
              aria-describedby={notice} rows={2} maxLength={SENTENCE_MAX} value={sentence} disabled={sending}
              onChange={(event) => {
                if (useExample) editExample(event.target.value);
                else editOriginal(event.target.value);
                setFailed(undefined);
              }} />
          </div>
          <label className="tip-field">
            <span>问题（选填）<Gloss line={{ en: "Question (optional)", vi: "Câu hỏi (nếu có)" }} /></span>
            <input className="tip-question" autoComplete="off" spellCheck={false} value={question}
              aria-describedby={notice} disabled={sending} maxLength={QUESTION_MAX}
              onChange={(event) => { ask(event.target.value); setFailed(undefined); }} />
          </label>
          <div id={notice}>
            {issue ? <Notice name={issue} /> : (
              <p className="muted">只发这句和问题给 OpenAI，按量计费。请去掉私人信息。
                <Gloss line={{
                  en: "Only these fields go to OpenAI. Paid per use. Remove private details.",
                  vi: "Chỉ gửi hai mục trên cho OpenAI. Tính phí theo mức dùng. Hãy xóa thông tin riêng.",
                }} />
              </p>
            )}
          </div>
          {(sending || failed) && <Notice name={sending ? "sending" : failed!} />}
          <div className="tip-buttons">
            <button type="button" onClick={close}>{sending ? <ButtonText zh="关闭" en="Close" vi="Đóng" />
              : <ButtonText zh="取消" en="Cancel" vi="Hủy" />}</button>
            <button type="button" className="primary tip-send" disabled={!!issue || sending}
              onClick={() => void send()}><ButtonText zh="确认发送" en="Send" vi="Gửi" /></button>
          </div>
        </>
      )}
    </section>
  );
}
