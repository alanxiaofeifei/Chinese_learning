import { Ui } from "./Ui.tsx";
import { useLayoutEffect, useRef, useState } from "react";
import { CLIPS, type ClipId, clipIds } from "../../content/clips.ts";
import { FILMS } from "../../content/films.ts";
import { LanguageToggles } from "../display.tsx";
import { Icon } from "./Icon.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import { ClipPlayer } from "./ClipPlayer.tsx";
import "../cinema.css";

export default function FilmStudio({ initial }: { initial?: ClipId }) {
  const [clip, setClip] = useState(initial);
  const last = useRef(initial ?? clipIds[0]!);
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const area = panel.current!;
    area.scrollTop = 0;
    const selector = clip ? ".film-action" : "#clip-" + last.current;
    area.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true });
    if (!clip) area.querySelector(selector)?.scrollIntoView({ block: "nearest" });
  }, [clip]);

  return (
    <div className="studio">
      <div className="studio-tools">
        {clip ? (
          <button type="button" className="clip-back" onClick={() => setClip(undefined)}>
            <Icon name="previous" /><Ui zh="换短片" en="More clips" vi="Đổi phim" />
          </button>
        ) : <h2><Ui zh="短片接话" en="Film dialogue" vi="Luyện thoại phim" /></h2>}
        <LanguageToggles />
      </div>
      <div className="studio-body" ref={panel}>
        {clip ? <ClipPlayer key={clip} id={clip} /> : (
          <>
            <p className="film-invite">
              挑一段默片。画面停下时先猜一猜，看完两个人轮流配对白。
              <Gloss line={{
                en: "Pick a silent clip. Guess what happens next, then take turns voicing the characters.",
                vi: "Chọn một đoạn phim câm. Đoán xem chuyện gì xảy ra tiếp theo rồi thay nhau lồng tiếng.",
              }} />
            </p>
            <div className="film-list">
              {clipIds.map((id) => {
                const { title } = FILMS[id];
                return (
                  <button type="button" className="film-card" id={"clip-" + id} key={id}
                    onClick={() => { last.current = id; setClip(id); }}>
                    <span className="film-still">
                      <img src={"/cinema/" + id + ".webp"} alt="" width="490" height="360" loading="lazy" />
                      <span><Icon name="play" />0:{String(Math.round(CLIPS[id].seconds)).padStart(2, "0")}</span>
                    </span>
                    <span><Zh>{title.zh}</Zh><Gloss line={title} /></span>
                  </button>
                );
              })}
            </div>
          </>
        )}
        <p className="film-source">
          <a href="https://commons.wikimedia.org/wiki/File:Laborer%27s_Love_(1922).webm"
            target="_blank" rel="noreferrer">《劳工之爱情》</a> · 张石川 · 1922 · 公有领域
          <Gloss line={{ en: "Laborer's Love · Zhang Shichuan · Public domain", vi: "Tình yêu của người lao động · Trương Thạch Xuyên · Phạm vi công cộng" }} />
        </p>
      </div>
    </div>
  );
}
