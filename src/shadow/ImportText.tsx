import { useRef, useState } from "react";
import { MAX_CHARACTERS, MAX_LINES, MAX_TITLE, separate, textProblem } from "../../shared/shadow.ts";
import { api } from "../api.ts";
import { Ui, useText } from "../components/Ui.tsx";
import { Overlay } from "../components/Overlay.tsx";
import { matchVoice } from "../../content/shadow.ts";
import { Icon } from "../components/Icon.tsx";

export function ImportText({ close, saved }: { close: () => void; saved: (id: string) => void }) {
  const text = useText();
  const input = useRef<HTMLInputElement>(null);
  const [title, name] = useState("");
  const [raw, write] = useState("");
  const [auto, toggle] = useState(true);
  const [busy, wait] = useState(false);
  const [failed, warn] = useState<"file" | "save">();
  const lines = separate(raw, auto);
  const issue = textProblem(lines);
  const matched = issue ? 0 : lines.filter((l) => matchVoice(l)).length;
  const cancel = () => {
    if (busy) return;
    if (!(raw || title) || window.confirm(text("放弃未保存的课文？", "Discard this unsaved text?", "Bỏ bài chưa lưu?"))) close();
  };

  async function select(file: File) {
    if (raw && !window.confirm(text("用这个文件替换输入框里的课文？", "Replace the text in the box?", "Thay nội dung trong ô bằng tệp này?"))) return;
    wait(true);
    warn(undefined);
    try {
      if (file.size > 100_000) throw new Error();
      const value = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
      if (!value.trim() || value.includes("\0")) throw new Error();
      write(value);
      if (!title) name(file.name.replace(/\.txt$/i, "").slice(0, MAX_TITLE));
    } catch { warn("file"); } finally { wait(false); }
  }

  async function save() {
    if (issue || busy) return;
    wait(true);
    warn(undefined);
    try {
      const result = await api<{ id: string }>("POST", "/shadow", { title: title.trim() || lines[0]!.slice(0, 24), lines });
      saved(result.id);
    } catch { warn("save"); wait(false); }
  }

  return (
    <Overlay className="shadow-dialog" label={text("导入中文课文", "Import Chinese text", "Nhập bài tiếng Trung")} onClose={cancel}>
      <h2 data-initial-focus tabIndex={-1}><Ui zh="导入中文课文" en="Import Chinese text" vi="Nhập bài tiếng Trung" /></h2>
      <p><Ui zh="粘贴中文或选 TXT。拼音自动标注，匹配不到的句子可自己录或选真人录音。" en="Paste Chinese or choose a TXT file. Pinyin is automatic. Record or attach a voice for lines without a match." vi="Dán tiếng Trung hoặc chọn tệp TXT. Hệ thống thêm phiên âm. Câu chưa có tiếng thì thu hoặc chọn bản ghi thật." /></p>
      <div className="shadow-inputs">
        <label><Ui inline zh="标题（可选）" en="Title (optional)" vi="Tiêu đề (tùy chọn)" />
          <input type="text" maxLength={MAX_TITLE} value={title} disabled={busy} onChange={(e) => name(e.target.value)} /></label>
        <label><Ui inline zh="课文" en="Text" vi="Bài đọc" />
          <textarea rows={5} value={raw} placeholder={"今天吃点儿什么？\n来一碗牛肉面吧。"} disabled={busy}
            onChange={(e) => { write(e.target.value); warn(undefined); }} /></label>
        <div className="row">
          <input ref={input} type="file" accept=".txt,text/plain" hidden onChange={(e) => {
            const f = e.target.files?.[0]; if (f) void select(f); e.target.value = "";
          }} />
          <button type="button" disabled={busy} onClick={() => input.current?.click()}><Icon name="book" />TXT</button>
          <label className="shadow-check"><input type="checkbox" checked={auto} disabled={busy} onChange={(e) => toggle(e.target.checked)} />
            <Ui zh="按标点分句" en="Split at punctuation" vi="Tách theo dấu câu" /></label>
        </div>
        {auto && !!lines.length && <button type="button" className="link" disabled={busy} onClick={() => {
          write(lines.join("\n")); toggle(false);
        }}><Ui inline zh="手动调整分句" en="Edit line breaks" vi="Chỉnh chỗ ngắt câu" /></button>}
        {!auto && <p><Ui zh="每行一句，按回车换句。" en="One sentence per line. Press Enter to split." vi="Mỗi dòng một câu. Nhấn Enter để tách." /></p>}
      </div>
      <p role="status"><Ui inline zh={lines.length + " 句 · 匹配到 " + matched + " 句原声"}
        en={lines.length + " lines · " + matched + " audio matches"} vi={lines.length + " câu · " + matched + " câu có sẵn giọng đọc"} /></p>
      {issue === "long" && <p className="danger" role="alert"><Ui zh={"请分篇导入。每篇最多 " + MAX_LINES + " 句、" + MAX_CHARACTERS + " 个字符。"}
        en="Split this text into parts of up to 300 lines and 12,000 characters." vi="Chia thành nhiều bài, mỗi bài tối đa 300 câu và 12.000 ký tự." /></p>}
      {issue === "punctuation" && <p role="alert"><Ui zh="有一句只含符号，请调整分句。" en="A line contains only symbols. Adjust the breaks." vi="Có dòng chỉ gồm ký hiệu. Hãy chỉnh lại chỗ ngắt." /></p>}
      {failed && <p role="alert" className="danger">{failed === "file"
        ? <Ui zh="没读到课文。请选 UTF-8 纯文本或直接粘贴。" en="Choose a UTF-8 text file or paste the text." vi="Chọn tệp văn bản UTF-8 hoặc dán trực tiếp." />
        : <Ui zh="保存未确认，课文仍在这里。请检查网络。" en="Save not confirmed. Your text is still here. Check your connection." vi="Chưa xác nhận lưu. Nội dung vẫn còn ở đây. Hãy kiểm tra mạng." />}</p>}
      <p className="shadow-notice"><Ui zh="保存后只有这间课堂的教练和学员能看到，导入者可删除。请用获准分享的内容，避开私人信息。" en="Only your coach and learner can see the saved text. The importer can delete it. Share only permitted material, without private details." vi="Chỉ hai người trong lớp xem được bài đã lưu. Người nhập có thể xóa. Chỉ dùng nội dung được phép chia sẻ, không ghi thông tin riêng tư." /></p>
      <div className="row">
        <button type="button" className="primary" disabled={!!issue || busy} onClick={save}><Ui zh="保存并练习" en="Save & practise" vi="Lưu và luyện" /></button>
        <button type="button" className="link" onClick={cancel} disabled={busy}><Ui zh="取消" en="Cancel" vi="Hủy" /></button>
      </div>
    </Overlay>
  );
}
