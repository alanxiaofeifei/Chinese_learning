import { Ui } from "./components/Ui.tsx";
import { lazy, type ComponentType } from "react";
import { Link } from "react-router";

/** 更新时旧包中的页面文件可能已换名。保留导航和手动刷新入口。 */
export function lazyPage<P extends object>(load: () => Promise<ComponentType<P>>) {
  return lazy<ComponentType<P>>(async () => {
    try {
      return { default: await load() };
    } catch {
      return { default: MissingPage };
    }
  });
}

function MissingPage() {
  return (
    <p className="empty" role="status">
      <Ui inline zh="这一页没加载好。" en="Page unavailable." vi="Chưa tải được trang." />{" "}
      <Link to="/"><Ui inline zh="回今晚" en="Home" vi="Tối nay" /></Link>{" "}
      <button type="button" className="page-retry" onClick={() => location.reload()}><Ui inline zh="刷新" en="Retry" vi="Tải lại" /></button>
    </p>
  );
}
