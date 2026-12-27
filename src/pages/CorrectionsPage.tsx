import { Ui } from "../components/Ui.tsx";
import { useState } from "react";
import { Link } from "react-router";
import { menuLine } from "../../content/cuisines.ts";
import { expressionLine } from "../../content/expressions.ts";
import { topicById } from "../../content/index.ts";
import { issueParts, PRIVATE_NOTE, sourceLine, type ContentIssue, type Source } from "../../shared/proofread.ts";
import type { Snapshot } from "../../shared/types.ts";
import { api } from "../api.ts";
import { MistakeForm } from "../components/MistakeForm.tsx";
import { useData } from "../data.tsx";
import { annotate } from "../pinyin.ts";

const places: Record<string, string> = {
  title: "标题", scene: "场景", background: "背景", homework: "睡前作业", opener: "开场问题", follow: "追问",
  term: "口语卡说法", cue: "口语卡情境", spoken: "口语卡例句", usage: "口语卡用法", retell: "换个听众",
  hear: "听辨原话", clue: "听辨提示", reply: "接话示例",
  cuisine: "菜系", dish: "菜名", taste: "做法与口味", ask: "饭桌提问", answer: "饭桌接话",
  phrase: "目标句", from: "原话", to: "地道说法",
};

function describe(issue: ContentIssue, snap: Snapshot) {
  if (issue.topicId === PRIVATE_NOTE) {
    const note = snap.mistakes.find((m) => m.id === issue.lineKey);
    const label = "错句本 · " + issueParts[issue.part].zh;
    const reading = note && issue.part === "pinyin" && annotate(note.better).map((s) => s.reading ?? s.char).join(" ");
    return { label, note, example: [note?.better, reading].filter(Boolean).join("\n"), text: label + "（私人内容，请在站内核对）" };
  }
  const topic = topicById.get(issue.topicId);
  const line: Source | undefined = topic && (sourceLine(topic, issue.lineKey) ?? expressionLine(topic.id, issue.lineKey) ?? menuLine(topic.id, issue.lineKey));
  const [key, index] = issue.lineKey.split("-");
  const place = (places[key!] ?? key) + (index ? " " + (Number(index) + 1) : "");
  const label = (topic?.title.zh ?? issue.topicId) + " · " + place + " · " + issueParts[issue.part].zh;
  const detail = line && (issue.part === "pinyin"
    ? line.sound ?? annotate(line.zh).map((s) => s.reading ?? s.char).join(" ")
    : issue.part !== "zh" && line[issue.part]);
  const example = [line?.zh, detail].filter(Boolean).join("\n");
  return { label, example, note: undefined, text: [label, issue.topicId, example].join("\n") };
}

export function CorrectionsPage({ snap }: { snap: Snapshot }) {
  const { act } = useData();
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const [manual, setManual] = useState(false);
  const [editing, setEditing] = useState("");
  const list = (snap.issues ?? []).map((issue) => ({ issue, ...describe(issue, snap) }));
  const text = list.map((r) => r.text).join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setManual(false);
    } catch {
      setManual(true);
    }
  }

  async function resolve(id: string) {
    setBusy(true);
    await act(() => api("POST", "/issues/" + id + "/resolve", {}));
    setBusy(false);
  }

  return (
    <section className="corrections">
      <h1><Ui inline zh="待改清单" en="Reports" vi="Danh sách lỗi" /></h1>
      <p className="muted">复制时包含话题编号、待改位置和教材原文。私人错句只在这里显示。核对并改好后，点“已改好”。</p>
      {list.length ? (
        <>
          <div className="row">
            <button type="button" className="primary" onClick={copy}><Ui zh={`复制全部 ${list.length} 处`} en="Copy all" vi="Sao chép tất cả" /></button>
            <span role="status">{text && copied === text && "已复制"}</span>
          </div>
          {manual && (
            <label>浏览器不允许直接复制，请选中以下文字。
              <textarea readOnly rows={6} onFocus={(e) => e.currentTarget.select()} value={text} />
            </label>
          )}
          <ol>
            {list.map(({ issue, label, example, note }) => (
              <li key={issue.id}>
                <h2>{label}</h2>
                <p>{example}</p>
                {note && editing === issue.id && <MistakeForm mistake={note} onDone={() => setEditing("")} />}
                <div className="row">
                  {note
                    ? <button type="button" className="link" onClick={() => setEditing(issue.id)}><Ui zh="修改错句" en="Edit note" vi="Sửa câu" /></button>
                    : <Link to={"/topics/" + issue.topicId}><Ui zh="核对话题" en="Check topic" vi="Kiểm tra chủ đề" /></Link>}
                  <button type="button" disabled={busy || editing === issue.id} onClick={() => resolve(issue.id)}><Ui zh="已改好" en="Resolved" vi="Đã sửa" /></button>
                </div>
              </li>
            ))}
          </ol>
        </>
      ) : <p className="empty" role="status">没有待改项。<Link to="/topics"><Ui zh="回闯关看话题" en="Topics" vi="Chủ đề" /></Link></p>}
    </section>
  );
}
