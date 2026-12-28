import { type SubmitEvent, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import type { Snapshot } from "../../shared/types.ts";
import { maxName, maxPassword, usernamePattern, validName, validPassword, type StudentInfo } from "../../shared/students.ts";
import { api, ApiError } from "../api.ts";
import { Icon } from "../components/Icon.tsx";
import { Overlay } from "../components/Overlay.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { useData } from "../data.tsx";
import "./students.css";

export function StudentsPage({ snap }: { snap: Snapshot }) {
  const lesson = snap.sessions.find((s) => !s.finishedAt);
  const sharedTab = useLocation().hash === "#sharing";
  const guard = sharedTab ? "sharing" : lesson?.id;
  const [released, release] = useState<string>();
  // 共享 Chrome 标签页上课时，确认前不加载其他学员的姓名或进度。
  if (guard && released !== guard) return (
    <section className="student-shield">
      <Icon name="lock" />
      <h1><Ui zh="请先暂停共享屏幕" en="Pause screen sharing" vi="Tạm dừng chia sẻ màn hình" /></h1>
      <p>{sharedTab ? <Ui zh="课堂仍留在原标签页。这里会显示其他学员的账号和进度，暂停共享后再查看。"
        en="Your lesson stays in the original tab. Pause sharing before viewing other students’ usernames and progress."
        vi="Buổi học vẫn ở thẻ cũ. Hãy tạm dừng chia sẻ trước khi xem tài khoản và tiến độ của học viên khác." />
        : <Ui zh="还有一堂课没结束。名单里有其他学员的账号和进度，暂停共享后再查看。"
        en="There’s a lesson in progress. The list shows other students’ usernames and progress."
        vi="Một buổi học chưa kết thúc. Danh sách sẽ hiển thị tài khoản và tiến độ của học viên khác." />}</p>
      <div className="row">
        {!sharedTab && lesson && <Link className="button" to={"/session/" + lesson.id}>
          <Ui zh="回到课堂" en="Back to class" vi="Quay lại lớp" /></Link>}
        <button type="button" className="primary" onClick={() => release(guard)}>
          <Ui zh="查看学员名单" en="Show students" vi="Xem danh sách" /></button>
      </div>
    </section>
  );
  return <Roster snap={snap} />;
}

function Roster({ snap }: { snap: Snapshot }) {
  const { selectStudent, retry } = useData();
  const navigate = useNavigate();
  const [students, setStudents] = useState<StudentInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<"list" | "switch" | null>(null);
  const [query, setQuery] = useState("");
  const [edit, setEdit] = useState<StudentInfo | "new" | null>(null);
  const [saved, setSaved] = useState<"login" | "profile" | null>(null);
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0);
  const active = useRef<AbortSignal | null>(null);
  function reload() {
    setLoading(true);
    setError(null);
    setVersion((v) => v + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    active.current = signal;
    api<StudentInfo[]>("GET", "/students", undefined, { signal }).then((list) => {
      if (!signal.aborted) setStudents(list);
    }).catch((e: unknown) => {
      if (signal.aborted) return;
      if (e instanceof ApiError && e.status === 401) retry();
      setError("list");
    }).finally(() => {
      if (!signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [retry, version]);

  async function open(student: StudentInfo, path: "/" | "/growth") {
    const signal = active.current;
    if (!signal || signal.aborted) return;
    setBusy(true);
    setSaved(null);
    try {
      await selectStudent(student.id, signal);
      void navigate(path);
    } catch (e) {
      if (signal.aborted) return;
      setError("switch");
      if (e instanceof ApiError && e.status === 401) retry();
      setBusy(false);
    }
  }

  const filter = query.trim().toLowerCase();
  const matches = students.filter((s) => !filter || s.name.toLowerCase().includes(filter) || s.username?.includes(filter));
  return (
    <section className="students">
      <div className="student-heading">
        <h1><Ui inline zh="学员管理" en="Manage students" vi="Quản lý học viên" /></h1>
        <button type="button" className="primary student-add" disabled={busy} onClick={() => setEdit("new")}>
          <Icon name="add" /><Ui inline zh="添加学员" en="Add student" vi="Thêm học viên" />
        </button>
      </div>
      <p className="student-privacy"><Icon name="lock" /><Ui inline
        zh="仅教练可见。管理账号时，请先暂停共享屏幕。"
        en="Coach only. Pause screen sharing before managing accounts."
        vi="Chỉ dành cho người hướng dẫn. Hãy tạm dừng chia sẻ màn hình trước khi quản lý tài khoản." /></p>
      <div className="student-tools">
        <h2><Ui zh="我的学员" en="My students" vi="Học viên của tôi" /> {!!students.length && <span>{students.length}</span>}</h2>
        {students.length > 4 && <label><Ui inline zh="搜索" en="Find" vi="Tìm" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>}
        <button type="button" className="link" disabled={busy || loading} onClick={() => reload()}>
          <Icon name="repeat" /><Ui inline zh="刷新进度" en="Refresh" vi="Cập nhật" />
        </button>
      </div>
      {saved && <p role="status" className="student-saved"><Icon name="check" />{saved === "login"
        ? <Ui inline zh="已保存。请私下把登录信息告诉学员。" en="Saved. Share login details privately." vi="Đã lưu. Hãy gửi riêng thông tin đăng nhập." />
        : <Ui inline zh="学员资料已更新。" en="Student details updated." vi="Đã cập nhật thông tin học viên." />}</p>}
      {loading && <p role="status"><Ui inline zh="正在读取进度…" en="Loading progress…" vi="Đang tải tiến độ…" /></p>}
      {error && <p role="alert" className="student-error">{error === "list"
        ? <Ui inline zh="没能更新名单，请刷新进度。" en="Could not update the list. Refresh to try again." vi="Không tải được danh sách. Hãy cập nhật lại." />
        : <Ui inline zh="没能切换学员，请重试。" en="Could not switch students. Try again." vi="Không chuyển được học viên. Hãy thử lại." />}</p>}
      {!loading && !error && !matches.length && <p className="empty"><Ui inline zh="没有匹配的学员。" en="No matches." vi="Không tìm thấy học viên." /></p>}
      <ul className="student-list" aria-busy={loading}>
        {matches.map((s) => (
          <li key={s.id} className={s.id === snap.student?.id ? "current" : undefined}>
            <div className="student-identity">
              <span className="student-avatar" aria-hidden="true">{[...s.name][0]}</span>
              <div>
                <h3><bdi>{s.name}</bdi></h3>
                <p className="muted">{s.username ? <bdi>@{s.username}</bdi>
                  : <Ui zh="口令登录" en="Passcode only" vi="Chỉ dùng mật khẩu" />}</p>
              </div>
              <div className="student-state">
                {s.id === snap.student?.id && <Ui zh="当前学员" en="Selected" vi="Đang chọn" />}
                {!s.enabled && <strong><Ui inline zh="已停用" en="Paused" vi="Đã tạm khóa" /></strong>}
                {s.live && <Ui inline zh="课堂未结束" en="In class" vi="Đang học" />}
              </div>
            </div>
            <dl>
              <div><dt><Ui zh="已上课" en="Lessons" vi="Buổi học" /></dt><dd>{s.completed}</dd></div>
              <div><dt><Ui zh="话题" en="Topics" vi="Chủ đề" /></dt><dd>{s.topics}</dd></div>
              <div><dt><Ui zh="复习次数" en="Reviews" vi="Lượt ôn" /></dt><dd>{s.reviews}</dd></div>
              <div><dt><Ui zh="待复习" en="Due" vi="Cần ôn" /></dt><dd>{s.due}</dd></div>
            </dl>
            <p className="student-date"><Icon name="calendar" />{s.lastDate
              ? <><Ui inline zh="上次课" en="Last class" vi="Buổi gần nhất" /> <time>{s.lastDate}</time></>
              : <Ui inline zh="还没有上完的课" en="No completed lessons yet" vi="Chưa hoàn thành buổi nào" />}</p>
            <div className="student-actions">
              <button type="button" className="primary" disabled={busy} onClick={() => void open(s, "/")}>
                <Icon name="talk" /><Ui zh="进入课堂" en="Classroom" vi="Vào lớp" /></button>
              <button type="button" disabled={busy} onClick={() => void open(s, "/growth")}>
                <Icon name="trend" /><Ui zh="学习进度" en="Progress" vi="Tiến bộ" /></button>
              <button type="button" className="link" disabled={busy} onClick={() => setEdit(s)}>
                <Icon name="note" /><Ui zh="账号设置" en="Account" vi="Tài khoản" /></button>
            </div>
          </li>
        ))}
      </ul>
      {edit && <StudentForm student={edit === "new" ? null : edit} close={() => setEdit(null)} saved={(credentials) => {
        setEdit(null);
        setQuery("");
        setSaved(credentials ? "login" : "profile");
        reload();
        retry();
      }} />}
    </section>
  );
}

function StudentForm({ student, close, saved }: {
  student: StudentInfo | null; close: () => void; saved: (credentials: boolean) => void;
}) {
  const text = useText();
  const title = student ? text("账号设置", "Account settings", "Cài đặt tài khoản")
    : text("添加学员", "Add student", "Thêm học viên");
  const [name, setName] = useState(student?.name ?? "");
  const [username, setUsername] = useState(student?.username ?? "");
  const [reset, setReset] = useState(!student);
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [enabled, setEnabled] = useState(student?.enabled ?? true);
  const [aiEnabled, setAi] = useState(student?.aiEnabled ?? false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const legacy = student && !student.username;
  const validate = () => {
    if (!validName(name.trim())) return text("请填写显示名。", "Enter a display name.", "Nhập tên hiển thị.");
    if ((!legacy || reset) && !usernamePattern.test(username.trim())) {
      return text("请检查账号格式。", "Check the username format.", "Kiểm tra định dạng tên đăng nhập.");
    }
    if (reset && !validPassword(password)) {
      return text("密码须为 12–128 个字符，首尾不能有空格。", "Use 12–128 characters without leading or trailing spaces.", "Nhập 12–128 ký tự, không có dấu cách ở hai đầu.");
    }
    if (reset && password !== repeat) return text("两次密码不一致。", "Passwords don’t match.", "Mật khẩu không khớp.");
    return "";
  };
  async function submit(e: SubmitEvent) {
    e.preventDefault();
    if (busy) return;
    const reason = validate();
    setError(reason);
    if (reason) return;
    setBusy(true);
    try {
      await api(student ? "PUT" : "POST", student ? "/students/" + student.id : "/students", {
        name: name.trim(), username: username.trim(), password: reset ? password : undefined,
        enabled, aiEnabled, revision: student?.revision,
      });
      saved(reset || username.trim().toLowerCase() !== (student?.username ?? ""));
    } catch (e) {
      const status = e instanceof ApiError ? e.status : 0;
      setError(status === 409 ? text("账号已被使用，或名单有变化。请换个账号或刷新进度。", "Username taken or list changed. Try another name or refresh.", "Tên đăng nhập đã có hoặc danh sách đã thay đổi. Hãy đổi tên hoặc cập nhật lại.")
        : status === 400 ? text("请核对账号，使用独立密码。", "Check the username and use a separate password.", "Kiểm tra tên đăng nhập và dùng mật khẩu riêng.")
        : text("无法确认是否保存，请刷新名单后核对。", "Save not confirmed. Refresh the list to check.", "Chưa xác nhận được. Hãy cập nhật danh sách để kiểm tra."));
      setBusy(false);
    }
  }
  return (
    <Overlay className="student-dialog" label={title} onClose={() => { if (!busy) close(); }}>
      <form onSubmit={submit} noValidate>
        <h2>{student ? <Ui inline zh="账号设置" en="Account settings" vi="Cài đặt tài khoản" />
          : <Ui inline zh="添加学员" en="Add student" vi="Thêm học viên" />}</h2>
        <label><Ui inline zh="显示名" en="Display name" vi="Tên hiển thị" />
          <input id="student-name" data-initial-focus autoComplete="off" value={name} onChange={(e) => setName(e.target.value)}
            maxLength={maxName} required /></label>
        {legacy && <p className="student-hint"><Ui inline
          zh="目前用原口令登录。改用账号和密码后，原口令失效，学习记录保留。"
          en="Currently uses a passcode. Switching to a username and password retires that passcode and keeps all progress."
          vi="Đang dùng mật khẩu cũ. Khi đổi sang tài khoản riêng, mật khẩu cũ hết hiệu lực và tiến độ được giữ nguyên." /></p>}
        {(!legacy || reset) && <label><Ui inline zh="学员账号" en="Student username" vi="Tên đăng nhập học viên" />
          <input id="student-username" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="off" value={username}
            onChange={(e) => setUsername(e.target.value)} maxLength={32} required aria-describedby="username-hint" />
          <small id="username-hint"><Ui inline zh="3–32 位，以字母或数字开头，可用英文、数字和 . _ -，不分大小写。"
            en="3–32 characters. Start with a letter or number. Use a–z, 0–9 and . _ - in either case."
            vi="3–32 ký tự, bắt đầu bằng chữ hoặc số. Dùng a–z, 0–9 và . _ - không phân biệt hoa thường." /></small></label>}
        {student && <label className="student-choice">
          <input type="checkbox" checked={reset} onChange={(e) => {
            setReset(e.target.checked);
            if (legacy) setUsername("");
            setPassword("");
            setRepeat("");
            setError("");
          }} />{legacy ? <Ui inline zh="改用账号和密码" en="Switch to a username and password" vi="Đổi sang tên đăng nhập và mật khẩu" />
            : <Ui inline zh="重设密码" en="Reset password" vi="Đặt lại mật khẩu" />}
        </label>}
        {reset && <div className="student-password">
          <label><Ui inline zh="新密码" en="New password" vi="Mật khẩu mới" />
            <input id="student-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)}
              maxLength={maxPassword} required aria-describedby="password-hint" /></label>
          <label><Ui inline zh="确认密码" en="Confirm password" vi="Nhập lại mật khẩu" />
            <input id="student-repeat" type="password" autoComplete="new-password" value={repeat} onChange={(e) => setRepeat(e.target.value)}
              maxLength={maxPassword} required /></label>
          <small id="password-hint"><Ui inline zh="至少 12 个字符。保存后只能重设，无法查看。"
            en="Use at least 12 characters. Passwords can only be reset, never viewed."
            vi="Từ 12 ký tự. Chỉ có thể đặt lại, không thể xem mật khẩu đã lưu." /></small>
        </div>}
        <label className="student-choice"><input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
          <Ui inline zh="允许学员登录" en="Allow sign-in" vi="Cho phép đăng nhập" /></label>
        {student && <small><Ui inline zh="停用、改账号或重设密码会让旧登录失效，记录保留。"
          en="Pausing access or changing login details signs the student out. Progress stays."
          vi="Tạm khóa hoặc đổi thông tin đăng nhập sẽ đăng xuất học viên. Tiến độ vẫn được lưu." /></small>}
        <label className="student-choice"><input type="checkbox" checked={aiEnabled} onChange={(e) => setAi(e.target.checked)} />
          <Ui inline zh="允许 AI 短建议（按量计费）" en="Allow AI tips (pay per use)" vi="Cho phép gợi ý AI (tính phí theo lượt)" /></label>
        {error && <p className="student-error" role="alert">{error}</p>}
        <div className="row">
          <button type="button" disabled={busy} onClick={close}><Ui inline zh="取消" en="Cancel" vi="Hủy" /></button>
          <button type="submit" className="primary" disabled={busy}>{busy
            ? <Ui inline zh="保存中…" en="Saving…" vi="Đang lưu…" />
            : <Ui inline zh="保存" en="Save" vi="Lưu" />}</button>
        </div>
      </form>
    </Overlay>
  );
}
