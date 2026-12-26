import { Ui, useText } from "./Ui.tsx";
import { memo, useCallback, useLayoutEffect, useRef, useState } from "react";
import { TOPICS } from "../../content/index.ts";
import { badgeName, starLabel, starNames, starRules } from "../../content/rewardCopy.ts";
import type { Topic } from "../../content/types.ts";
import { badgesFrom, starsFor, STARS, type StarKind } from "../../shared/rewards.ts";
import type { Session, Snapshot } from "../../shared/types.ts";
import { EveningBuilding } from "./EveningBuilding.tsx";
import { Gloss } from "./Zh.tsx";

const keys = Object.keys(STARS) as StarKind[];

const shape = "M46 9Q50 0 54 9L67 34 94 38Q102 40 96 46L76 66 81 92Q82 99 74 95L50 82 26 95Q18 99 19 92L24 66 4 46Q-2 40 6 38L33 34Z";

function Star({ kind, on }: { kind: StarKind; on: boolean }) {
  return (
    <li className={on ? "on" : ""}>
      <span className="award-star" aria-hidden="true">
        <svg viewBox="0 0 100 100"><path d={shape} /></svg>
        {on && (
          <span className="star-fill">
            <svg viewBox="0 0 100 100"><path d={shape} /></svg>
          </span>
        )}
      </span>
      <strong>{STARS[kind].name}<span className="sr-only">{on ? "，已获得" : "，这次没拿到"}</span></strong>
      <Gloss line={starNames[kind]} />
    </li>
  );
}

interface Props {
  snap: Snapshot;
  topic: Topic;
  session: Session;
  autoPlay: boolean;
}

export function Celebration({ snap, topic, session, autoPlay }: Props) {
  const [playing, setPlaying] = useState(() => autoPlay && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const panel = useRef<HTMLElement>(null);
  const stars = starsFor(session);
  const finish = useCallback(() => setPlaying(false), []);
  useLayoutEffect(() => {
    if (autoPlay && panel.current) {
      // 手机在屏幕下方点收工，优先把庆祝面板完整移到视口内。
      const rect = panel.current.getBoundingClientRect();
      window.scrollTo(0, rect.bottom + window.scrollY < window.innerHeight ? 0 : rect.top + window.scrollY - 12);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    reduced.addEventListener("change", finish);
    return () => reduced.removeEventListener("change", finish);
  }, [autoPlay, finish]);

  const text = useText();
  return (
    <section ref={panel} className={"celebration" + (playing ? " playing" : "")} aria-labelledby="night-result">
      <div className="night-head">
        <h1 id="night-result" aria-live="polite">
          <Ui zh={stars.length === 3 ? "三颗星，满分！" : `今晚拿了 ${stars.length} 颗星`}
            en={stars.length === 3 ? "All three stars!" : starLabel(stars.length).en}
            vi={stars.length === 3 ? "Đủ ba sao rồi!" : starLabel(stars.length).vi} />
        </h1>
        <button className="celebrate-toggle" type="button" onClick={() => setPlaying(!playing)}>
          <span aria-hidden={!playing}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l10 7L5 19zM19 5v14" /></svg>
            {text("跳过", "Skip", "Bỏ qua")}
          </span>
          <span aria-hidden={playing}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 0 5M4 4v6h6" /></svg>
            {text("重看", "Replay", "Xem lại")}
          </span>
        </button>
      </div>
      <Achievements snap={snap} topic={topic} session={session} complete={finish} />
    </section>
  );
}

// 跳过、重看与自然结束只切换外层动画，避免重新计算徽章和重画整栋楼。
const Achievements = memo(function Achievements({ snap, topic, session, complete }:
  Omit<Props, "autoPlay"> & { complete: () => void }) {
  const stars = starsFor(session);
  const text = useText();
  const label = starLabel(stars.length);
  const awards = badgesFrom(snap, session, TOPICS);
  return (
    <>
      <div className="night-panel">
        <div>
          <ul className="star-list" aria-label={text("今晚获得 " + label.zh, label.en, label.vi)}>
            {keys.map((kind) => <Star key={kind} kind={kind} on={stars.includes(kind)} />)}
          </ul>
          {awards.length > 0 && (
            <div className="new-badges">
              <span className="sr-only">新徽章</span>
              {awards.map((b) => (
                <div key={b.id}>
                  <strong>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 13 5 23l7-4 7 4-2-10" fill="currentColor" />
                      <circle cx="12" cy="9" r="7" fill="var(--lamp)" stroke="currentColor" strokeWidth="2" />
                      <path d="m8 9 3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    {b.name}
                  </strong>
                  <Gloss line={badgeName(b.id, topic.floor)} />
                </div>
              ))}
            </div>
          )}
        </div>
        <EveningBuilding session={session} topic={topic} sessions={snap.sessions} complete={complete} />
      </div>
      <details className="star-guide">
        <summary><Ui inline zh="这三颗星怎么算" en="Stars" vi="Cách tính sao" /></summary>
        {keys.map((kind) => (
          <div key={kind}>
            <strong>{stars.includes(kind) ? "✓ " : ""}{STARS[kind].name}</strong> · {STARS[kind].rule}
            <Gloss line={starRules[kind]} />
          </div>
        ))}
      </details>
    </>
  );
});
