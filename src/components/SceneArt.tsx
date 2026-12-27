import { Ui, useText } from "./Ui.tsx";
import { lazy as lazyImport, type ReactNode, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import type { Topic } from "../../content/types.ts";
import { clipForTopic } from "../../content/clips.ts";
import { FilmButton } from "./FilmButton.tsx";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Gloss, Zh } from "./Zh.tsx";

type Subject = Pick<Topic, "id" | "title" | "scene">;

const PictureTalk = lazyImport(() => import("./PictureTalk.tsx").catch(() => ({ default: SimpleScene })));

/** 缩略图按需加载。首屏图片优先级低于入口和课堂数据。 */
export function SceneArt({ id, small = false, full = false, lazy = small, alt = "", fallback }: {
  id: string; small?: boolean; full?: boolean; lazy?: boolean; alt?: string; fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState("");
  const file = "/scenes/" + (small ? "small/" : "") + id + ".webp";
  if (failed === file) return fallback ?? <span className="art-fallback" aria-hidden="true"><Icon name="talk" /></span>;
  const image = (
    <img className="scene-art" src={file} alt={alt} width={small ? 324 : 756} height={small ? 216 : 504}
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

/** 即使互动题目下载失败，也能放大原图，照着原话题说。 */
export function SimpleScene({ topic }: { topic: Subject }) {
  return (
    <div className="simple-scene">
      <SceneArt id={topic.id} full />
      <p><Zh>{topic.scene.zh}</Zh><Gloss line={topic.scene} /></p>
    </div>
  );
}

export function ScenePicture({ topic, lazy = false }: { topic: Subject; lazy?: boolean }) {
  const [open, setOpen] = useState(false);
  const clip = clipForTopic(topic.id);
  const text = useText();
  return (
    <div className="scene-picture">
      <button type="button" className="scene-open" id="picture-talk" aria-haspopup="dialog"
        aria-label={text("看图说话", "Picture talk", "Nói theo tranh") + " · 放大场景 · " + topic.title.zh}
        onClick={() => setOpen(true)}>
        <SceneArt id={topic.id} lazy={lazy} />
        <span><Icon name="expand" /><Ui zh="看图说话" en="Picture talk" vi="Nói theo tranh" /></span>
      </button>
      {clip && <FilmButton clip={clip} />}
      {open && createPortal(
        <Overlay className="scene-dialog" label={text(topic.title.zh, topic.title.en, topic.title.vi)} onClose={() => setOpen(false)}>
          <Suspense fallback={<SimpleScene topic={topic} />}>
            <PictureTalk key={topic.id} topic={topic} />
          </Suspense>
        </Overlay>,
        document.body,
      )}
    </div>
  );
}
