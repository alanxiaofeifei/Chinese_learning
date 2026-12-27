import { useEffect, useState } from "react";
import { Ui } from "./Ui.tsx";
import { Link } from "react-router";
import { topicById } from "../previews.ts";
import { preparation } from "../../shared/stats.ts";
import { MISTAKE_KINDS, type Session, type Snapshot } from "../../shared/types.ts";

export function PrepCard({ snap, last }: { snap: Snapshot; last?: Session }) {
  const topic = snap.role === "coach" && last ? topicById.get(last.topicId) : undefined;
  const [phrases, setPhrases] = useState<Record<string, string[]> | null>();
  useEffect(() => {
    if (!topic) return;
    let active = true;
    import("../prepPhrases.ts").then(
      ({ byTopic }) => { if (active) setPhrases(byTopic); },
      () => { if (active) setPhrases(null); },
    );
    return () => { active = false; };
  }, [topic]);
  if (snap.role !== "coach") return null;
  const plan = preparation(snap, last, topic ? phrases?.[topic.id] ?? [] : []);
  if (!last && !plan.count && !plan.dueCount) {
    return (
      <section id="prep" tabIndex={-1} className="prep first-class" aria-labelledby="prep-heading">
        <h2 id="prep-heading"><Ui inline zh="第一堂课怎么带" en="Your first lesson" vi="Buổi học đầu tiên" /></h2>
        <ol>
          <li><Ui zh="热身复习 · 今天没有到期的句子，直接开聊。" en="Warm up · Nothing due. Start talking." vi="Khởi động · Chưa có câu cần ôn. Bắt đầu trò chuyện." /></li>
          <li><Ui zh="开聊 · 照着问，听到目标句就勾上。" en="Talk · Ask a question and tick each phrase you hear." vi="Trò chuyện · Đặt câu hỏi và đánh dấu câu mẫu vừa nghe." /></li>
          <li><Ui zh="纠错 · 先记原话，聊完一起改。" en="Correct · Note the original wording, then correct it together." vi="Sửa câu · Ghi lại câu gốc, rồi cùng sửa." /></li>
          <li><Ui zh="收工 · 写一句反馈，点「收工，看星星」。" en="Wrap up · Write a short comment and finish." vi="Kết thúc · Viết nhận xét ngắn rồi kết thúc." /></li>
        </ol>
      </section>
    );
  }
  return (
    <section id="prep" tabIndex={-1} className="prep" aria-labelledby="prep-heading">
      <div className="live-head">
        <h2 id="prep-heading"><Ui inline zh="今晚备课" en="Lesson prep" vi="Soạn bài" /></h2>
        {plan.dueCount ? (
          <Link to="/mistakes"><Ui inline zh={`${plan.dueCount} 句到期了，去复习 →`} en={`Review ${plan.dueCount}`} vi={`Ôn ${plan.dueCount} câu`} /></Link>
        ) : <span className="muted"><Ui inline zh="今天没有要复习的句子了" en="All done today" vi="Hôm nay đã ôn xong" /></span>}
      </div>
      <div className="prep-grid">
        <div>
          <h3><Ui zh="又犯过，今晚复习" en="Repeat errors" vi="Lỗi lặp lại" /></h3>
          {plan.repeats.length ? (
            <>
              <p>{plan.repeats[0]!.better}</p>
              {plan.repeats.length > 1 && (
                <details>
                  <summary><Ui inline zh={`看其余 ${plan.repeats.length - 1} 句`} en="Show more" vi="Xem thêm" /></summary>
                  <ul>{plan.repeats.slice(1).map((m) => <li key={m.id}>{m.better}</li>)}</ul>
                </details>
              )}
            </>
          ) : <p className="muted">没有，可以直接热身。</p>}
        </div>
        <div>
          <h3><Ui zh="今晚留意" en="Focus" vi="Cần chú ý" /></h3>
          {plan.focus.length ? (
            <ul>
              {plan.focus.map(({ kind, example }) => (
                <li key={kind}>
                  <strong>{MISTAKE_KINDS[kind]}</strong>{" "}
                  {example ? <><s>{example.said}</s> → {example.better}</> : "这类原句已删除"}
                </li>
              ))}
            </ul>
          ) : <p className="muted">还看不出来，先随意聊。</p>}
          <small>近四周聊了 {plan.minutes} 分钟，新增和复发共 {plan.count} 次。</small>
        </div>
        <div>
          <h3><Ui zh="上次的提醒" en="Last feedback" vi="Nhận xét trước" /></h3>
          {last?.feedback ? (
            <>
              <p className="prep-feedback">{plan.tip ?? last.feedback}</p>
              <Link to={`/session/${last.id}`}>{plan.tip ? <Ui inline zh="看完整反馈" en="Full feedback" vi="Xem nhận xét" /> : <Ui inline zh="回顾上一场" en="Last lesson" vi="Buổi trước" />}</Link>
            </>
          ) : <p className="muted">还没留下反馈。</p>}
        </div>
        <div>
          <h3><Ui zh="上次没用上的话" en="Phrases to revisit" vi="Câu chưa dùng" /></h3>
          {!topic ? <p className="muted">聊完一场后，这里会给你提个醒。</p>
            : phrases === undefined ? <p role="status"><Ui zh="正在找上次的句子…" en="Finding phrases…" vi="Đang tìm câu…" /></p>
            : !phrases?.[topic.id] ? <Link to={"/topics/" + topic.id}>
              <Ui zh="没加载好，去上次的话题看目标句" en="Open the last lesson for phrases" vi="Mở bài trước để xem câu mẫu" />
            </Link>
            : !plan.unused.length ? <p>上次的目标句都用上了。</p>
            : (
              <>
                <ul>{plan.unused.slice(0, 3).map((text) => <li key={text}>{text}</li>)}</ul>
                {plan.unused.length > 3 && (
                  <details>
                    <summary><Ui inline zh={`再看 ${plan.unused.length - 3} 句`} en="Show more" vi="Xem thêm" /></summary>
                    <ul>{plan.unused.slice(3).map((text) => <li key={text}>{text}</li>)}</ul>
                  </details>
                )}
                <Link to={`/topics/${topic.id}`}><Ui zh={`回看“${topic.title.zh}”`} en={topic.title.en} vi={topic.title.vi} /></Link>
              </>
            )}
        </div>
      </div>
    </section>
  );
}
