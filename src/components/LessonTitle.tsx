import { useLayoutEffect, useRef, ViewTransition } from "react";
import type { Topic } from "../../content/types.ts";
import { topicById } from "../previews.ts";
import { Zh } from "./Zh.tsx";

interface Position {
  id: string;
  left: number;
  top: number;
  size: number;
}

let previous: Position | undefined;

/** 只记录位置，不在过渡里逐帧改标题宽高，长标题按新页面的行宽排版。 */
export function LessonTitle({ topic }: { topic: Pick<Topic, "id" | "title"> }) {
  const title = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const node = title.current!;
    const measure = (): Position => {
      const { left, top } = node.getBoundingClientRect();
      return { id: topic.id, left, top, size: parseFloat(getComputedStyle(node).fontSize) };
    };
    const style = document.documentElement.style;
    if (previous?.id === topic.id) {
      const next = measure();
      style.setProperty("--title-x", (previous.left - next.left) + "px");
      style.setProperty("--title-y", (previous.top - next.top) + "px");
      style.setProperty("--title-scale", String(previous.size / next.size));
    }
    previous = undefined;
    return () => {
      previous = measure();
      style.removeProperty("--title-x");
      style.removeProperty("--title-y");
      style.removeProperty("--title-scale");
    };
  }, [topic.id]);

  const readings = topicById.get(topic.id)?.titlePinyin;
  const preset = readings && Array.from(topic.title.zh, (char, i) => ({ char, reading: readings[i] ?? null }));
  return (
    <ViewTransition name={"topic-" + topic.id} enter="none" exit="none" update="none" share="shared-topic">
      <h1 ref={title} className="lesson-title"><Zh preset={preset}>{topic.title.zh}</Zh></h1>
    </ViewTransition>
  );
}
