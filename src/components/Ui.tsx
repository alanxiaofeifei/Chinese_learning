import type { Line } from "../../content/types.ts";
import { useDisplay } from "../display.tsx";

/** 按钮、导航和栏目标题保留中文，译文跟着页头的两个开关走。 */
export function Ui({ zh, en, vi, inline = false }: Line & { inline?: boolean }) {
  const { display } = useDisplay();
  return (
    <span className={inline ? "ui-label inline" : "ui-label"}>
      <span lang="zh-CN">{zh}</span>
      {display.en && <> <span lang="en">{en}</span></>}
      {display.vi && <> <span lang="vi">{vi}</span></>}
    </span>
  );
}

/** 读屏名称、浏览器确认框和原生下拉选项只接受字符串。 */
export function useText() {
  const { display } = useDisplay();
  return (zh: string, en: string, vi: string) =>
    [zh, display.en && en, display.vi && vi].filter(Boolean).join(" · ");
}
