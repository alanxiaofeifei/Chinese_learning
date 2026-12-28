import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Icon } from "../components/Icon.tsx";
import type { Controls } from "./Guide.tsx";
import { words as t } from "./lang.ts";

export function Shortcuts({ lang, close, show, role }: Pick<Controls, "role" | "lang" | "close" | "show">) {
  const { pathname } = useLocation();
  // 刚登录的这一帧，旧表单可能还没卸载。只有访客才有尚未提交的登录信息。
  const [keepPage] = useState(() => pathname.startsWith("/session/") || (role === "guest" && Boolean(
    document.querySelector<HTMLInputElement>("#passcode")?.value || document.querySelector<HTMLInputElement>("#username")?.value,
  )));
  const target = keepPage ? "_blank" : undefined;
  const here = pathname === "/shadow" || pathname.startsWith("/shadow/");
  return (
    <div className="guide-paths">
      <strong>{t("快捷入口", "Shortcuts", "Lối tắt")[lang]}</strong>
      {here ? <button type="button" onClick={() => show("walk")}><Icon name="repeat" />
        {t("跟读演示", "Shadowing tour", "Cách nói đuổi")[lang]}</button>
        : <Link to="/shadow" onClick={close} target={target} rel="noopener"><Icon name="repeat" />
          {t("影子跟读", "Shadowing", "Nói đuổi")[lang]}</Link>}
      <Link to="/topics#floor-12" onClick={close} target={target} rel="noopener"><Icon name="talk" />
        {t("聊中国菜", "Chinese food", "Món Hoa")[lang]}</Link>
      <Link to="/topics/eight-cuisines#cuisine-menu" onClick={close} target={target} rel="noopener"><Icon name="book" />
        {t("八大菜系", "Eight cuisines", "8 trường phái")[lang]}</Link>
      {/* 新标签页不继承所选学员，只带上暂停共享的提醒。 */}
      {role === "coach" && <Link to={keepPage ? "/students#sharing" : "/students"} onClick={close} target={target} rel="noopener"><Icon name="people" />
        {t("学员管理", "Manage students", "Quản lý học viên")[lang]}</Link>}
    </div>
  );
}
