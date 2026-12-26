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
      这一页没加载好。<span lang="en">Page unavailable.</span> <span lang="vi">Chưa tải được trang.</span>{" "}
      <Link to="/">回今晚 · Home · Tối nay</Link>{" "}
      <button type="button" className="page-retry" onClick={() => location.reload()}>刷新 · Retry · Tải lại</button>
    </p>
  );
}
