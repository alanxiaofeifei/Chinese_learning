import { Link } from "react-router";
import { useData } from "../data.tsx";
import { Icon } from "./Icon.tsx";
import { Ui } from "./Ui.tsx";

export function ClassroomBar() {
  const { snap } = useData();
  if (snap?.role !== "coach") return null;
  return (
    <div className="classroom-bar">
      <span><Ui inline zh="当前学员" en="Student" vi="Học viên" /> <bdi>{snap.student?.name ?? "原学员"}</bdi>
        {snap.student?.enabled === false && <Ui inline zh="已停用" en="Paused" vi="Đã tạm khóa" />}</span>
      <Link to="/students"><Icon name="people" /><Ui inline zh="学员管理" en="Manage students" vi="Quản lý học viên" /><Icon name="arrow" /></Link>
    </div>
  );
}
