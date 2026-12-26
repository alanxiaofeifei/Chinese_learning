import { Ui } from "./Ui.tsx";
import { Link } from "react-router";
import { FLOORS, TOPICS } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { bestStars, bossUnlocked, TOPICS_TO_UNLOCK_BOSS } from "../../shared/rewards.ts";
import type { Session } from "../../shared/types.ts";
import { needsCheck } from "./FlagLine.tsx";
import { SceneArt } from "./SceneArt.tsx";
import { Gloss } from "./Zh.tsx";
import { Stars } from "./Stars.tsx";
import { UnlockDoor } from "./UnlockDoor.tsx";
import { useData } from "../data.tsx";

/** 闯关地图：一栋傍晚的楼，从一楼往上爬，聊完一个话题亮一扇窗。 */
export function Building({ sessions, nextId }: { sessions: Session[]; nextId?: string | undefined }) {
  const best = bestStars(sessions);
  return (
    <ol className="building" reversed>
      {FLOORS.toReversed().map(({ floor, name }) => {
        const topics = TOPICS.filter((t) => t.floor === floor);
        const lit = topics.filter((t) => best.has(t.id)).length;
        return (
          <li key={floor} id={"floor-" + floor} tabIndex={-1} className="floor">
            <div className="floor-label">
              <strong><Ui zh={floor + " 楼"} en={"Floor " + floor} vi={"Tầng " + floor} /></strong>
              <span>{name.zh}</span>
              <Gloss line={name} />
              <span className="floor-count">
                <Ui inline zh="亮灯" en="Lit" vi="Đã sáng" /> {lit} / {topics.length}
              </span>
            </div>
            <div className="windows">
              {topics.map((t) => (
                <Window
                  key={t.id}
                  topic={t}
                  stars={best.get(t.id)}
                  locked={Boolean(t.boss) && !bossUnlocked(floor, TOPICS, best)}
                  next={t.id === nextId}
                />
              ))}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Window(props: { topic: Topic; stars: number | undefined; locked: boolean; next: boolean }) {
  const { topic, stars, locked, next } = props;
  const { snap } = useData();
  const unlock = <Ui zh={`聊完本层 ${TOPICS_TO_UNLOCK_BOSS} 个话题解锁`} en={`Finish ${TOPICS_TO_UNLOCK_BOSS} here to unlock`}
    vi={`Học xong ${TOPICS_TO_UNLOCK_BOSS} chủ đề để mở khóa`} />;
  const state = stars !== undefined ? "lit" : locked ? "locked" : "dark";
  return (
    <Link to={`/topics/${topic.id}`} className={`window ${state}${topic.boss ? " boss" : ""}${next ? " next" : ""}`}>
      {snap && topic.boss && !locked && stars === undefined && (
        <UnlockDoor floor={topic.floor} role={snap.role} />
      )}
      <span className="window-art"><SceneArt id={topic.id} small /></span>
      <span className="window-kind">
        {next ? <Ui zh="下一个聊" en="Up next" vi="Tiếp theo" /> : topic.boss ? <Ui zh="闯关任务" en="Challenge" vi="Thử thách" />
          : topic.kind === "work" ? <Ui zh="工作" en="Work" vi="Công việc" /> : <Ui zh="生活" en="Life" vi="Đời sống" />}
      </span>
      <span className="window-title"><Ui {...topic.title} /></span>
      {needsCheck(topic, snap) && (
        <span className="proof-badge"><Ui zh="还没校对" en="Not proofread" vi="Chưa kiểm tra" /></span>
      )}
      {stars !== undefined ? (
        <Stars count={stars} />
      ) : (
        topic.boss && <span className="window-lock">
          {/* 两种状态占同一格，译文换行时开门也不会挪走手指下的链接。 */}
          <span className="unlock-size" aria-hidden={!locked}>{unlock}</span>
          {!locked && <Ui zh="已解锁" en="Open" vi="Đã mở" />}
        </span>
      )}
    </Link>
  );
}
