import { useState } from "react";
import type { Topic } from "../../content/types.ts";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Gloss } from "./Zh.tsx";

type Subject = Pick<Topic, "id" | "title" | "scene">;

/** 缩略图按需加载。首屏图片优先级低于入口和课堂数据。 */
export function SceneArt({ id, small = false, full = false, lazy = small }: {
  id: string; small?: boolean; full?: boolean; lazy?: boolean;
}) {
  const [failed, setFailed] = useState("");
  const file = "/scenes/" + (small ? "small/" : "") + id + ".webp";
  if (failed === file) return <span className="art-fallback" aria-hidden="true"><Icon name="talk" /></span>;
  const image = (
    <img className="scene-art" src={file} alt="" width={small ? 324 : 756} height={small ? 216 : 504}
      loading={lazy ? "lazy" : "eager"} decoding="async" fetchPriority="low" onError={() => setFailed(file)} />
  );
  if (small || full) return image;
  return (
    <picture>
      <source media="(max-width: 32rem)" srcSet={"/scenes/mobile/" + id + ".webp"} />
      {image}
    </picture>
  );
}

export function ScenePicture({ topic, lazy = false }: { topic: Subject; lazy?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="scene-picture">
      <button type="button" className="scene-open" aria-haspopup="dialog"
        aria-label={"放大场景 · Enlarge scene · Phóng to hình · " + topic.title.zh}
        onClick={() => setOpen(true)}>
        <SceneArt id={topic.id} lazy={lazy} />
        <span><Icon name="expand" /></span>
      </button>
      {open && (
        <Overlay className="scene-dialog" label={[topic.title.zh, topic.title.en, topic.title.vi].join(" · ")} onClose={() => setOpen(false)}>
          <SceneArt id={topic.id} full />
          <p>{topic.scene.zh}<Gloss line={topic.scene} /></p>
        </Overlay>
      )}
    </div>
  );
}
