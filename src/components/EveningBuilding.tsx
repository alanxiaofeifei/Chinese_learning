import { Link } from "react-router";
import { FLOORS, TOPICS } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { bestStars } from "../../shared/rewards.ts";
import type { Session } from "../../shared/types.ts";

// 窗框和未点亮的玻璃整栋只各画一次。楼层增加时，不必为每个暗窗再建一组三个节点。
// 车道上方给窗户留出 174 个单位。楼层增加时等比压缩窗高和间距，屋顶仍在画面里。
const pitch = Math.min(29, 174 / FLOORS.length);
const height = pitch * 19 / 29;
const roof = 209 - FLOORS.length * pitch;
const windows = FLOORS.flatMap(({ floor }) => TOPICS.filter((t) => t.floor === floor)
  .map((t, i) => ({ id: t.id, x: 79 + i * 41, y: 209 - floor * pitch + pitch * 9 / 29 })));
const glass = windows.map(({ x, y }) =>
  `M${x + 2} ${y}h24q2 0 2 2v${height - 4}q0 2-2 2H${x + 2}q-2 0-2-2V${y + 2}q0-2 2-2Z`).join("");
const frames = windows.map(({ x, y }) => `M${x + 14} ${y}v${height}M${x} ${y + height * 5 / 19}h28`).join("");

interface Props {
  session: Session;
  sessions: Session[];
  topic: Topic;
  complete: () => void;
}

/** 窗格顺序和闯关大楼相同。回看某一晚时，只点亮当时聊过的窗。 */
export function EveningBuilding({ session, sessions, topic, complete }: Props) {
  const lit = bestStars(sessions.filter((s) => s.finishedAt && s.finishedAt <= session.finishedAt!));
  const current = windows.find((w) => w.id === topic.id)!;
  const position = { left: current.x / 350 * 100 + "%", top: current.y / 238 * 100 + "%", height: height / 238 * 100 + "%" };
  return (
    <Link className="night-view" to="/topics">
      <span className="street" aria-hidden="true">
        <svg viewBox="0 0 350 238" aria-hidden="true">
          <defs>
            <linearGradient id="twilight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#283462" />
              <stop offset="68%" stopColor="#605e9c" />
              <stop offset="100%" stopColor="#bd819a" />
            </linearGradient>
            <linearGradient id="front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#303a69" />
              <stop offset="100%" stopColor="#151c38" />
            </linearGradient>
          </defs>
          <rect width="350" height="238" fill="url(#twilight)" rx="10" />
          <path d="M310 28a17 17 0 1 0 15 24 19 19 0 0 1-15-24Z" fill="#edeaff" />
          <path d="M0 119h24V88h28v54h21v51h218v-71h15V96h19v42h25v88H0Z" fill="#484777" />
          <path d="M0 170h30v-16h26v43h232v-11h30v-31h32v72H0Z" fill="#35395f" />
          <g transform={`translate(0 ${roof})`}>
            <path d="M95 0v-17h43V0m69 0v-8h45v8" fill="#20294e" />
            <path d="M115 -17v-16m-7 5 14-4m-14 10 14-4" stroke="#20294e" strokeWidth="3" />
            <path d="M62 0h226" stroke="#101931" strokeWidth="7" />
          </g>
          <rect x="66" y={roof} width="218" height={226 - roof} fill="url(#front)" />
          <path d={glass} fill="#464f7a" />
          {windows.filter((w) => lit.has(w.id) && w.id !== topic.id).map(({ id, x, y }) => (
            <rect key={id} className="lit-window" x={x} y={y} width="28" height={height} rx="2" fill="var(--lamp)" />
          ))}
          <path d={frames} stroke="#182141" strokeWidth="1.5" />
          <path d="M0 209q19-11 32 4t37 6h214q7-19 21-9 13-26 46-11v39H0Z" fill="#171d39" />
          <path d="M173 236v-20h10v20" fill="#424e79" />
        </svg>
        <span className="target-window" style={position}>
          <span className="lit-window tonight-light" />
          <span className="window-pulse" onAnimationEnd={complete} />
        </span>
      </span>
      <span className="night-caption">{topic.floor} 楼 · {topic.title.zh} <span aria-hidden="true">→</span></span>
      <span className="sr-only" lang="en">Floor {topic.floor} · {topic.title.en}</span>
      <span className="sr-only" lang="vi">Tầng {topic.floor} · {topic.title.vi}</span>
    </Link>
  );
}
