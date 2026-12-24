import { Link } from "react-router";
import { FLOORS, TOPICS } from "../../content/index.ts";
import type { Topic } from "../../content/types.ts";
import { bestStars } from "../../shared/rewards.ts";
import type { Session } from "../../shared/types.ts";

interface Props {
  session: Session;
  sessions: Session[];
  topic: Topic;
  complete: () => void;
}

/** 窗格顺序和闯关大楼相同。回看某一晚时，只点亮当时聊过的窗。 */
export function EveningBuilding({ session, sessions, topic, complete }: Props) {
  const lit = bestStars(sessions.filter((s) => s.finishedAt && s.finishedAt <= session.finishedAt!));
  const roof = 209 - FLOORS.length * 29;
  const column = TOPICS.filter((t) => t.floor === topic.floor).findIndex((t) => t.id === topic.id);
  const position = { left: ((79 + column * 41) / 350 * 100) + "%", top: ((218 - topic.floor * 29) / 238 * 100) + "%" };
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
          {FLOORS.map(({ floor }) => (
            <g key={floor} transform={`translate(0 ${218 - floor * 29})`}>
              {TOPICS.filter((t) => t.floor === floor).map((t, i) => (
                <g key={t.id} transform={`translate(${79 + i * 41} 0)`}>
                  <rect width="28" height="19" rx="2" fill="#464f7a" />
                  {lit.has(t.id) && t.id !== topic.id && (
                    <rect className="lit-window"
                      width="28" height="19" rx="2" fill="var(--lamp)" />
                  )}
                  <path d="M14 0v19M0 5h28" stroke="#182141" strokeWidth="1.5" />
                </g>
              ))}
            </g>
          ))}
          <path d="M0 209q19-11 32 4t37 6h214q7-19 21-9 13-26 46-11v39H0Z" fill="#171d39" />
          <path d="M173 236v-20h10v20" fill="#424e79" />
        </svg>
        <span className="target-window" style={position}>
          <span className="lit-window tonight-light" />
          <span className="window-pulse" onAnimationEnd={complete} />
        </span>
      </span>
      <span>{topic.floor} 楼 · {topic.title.zh} <span aria-hidden="true">→</span></span>
      <span className="sr-only" lang="en">Floor {topic.floor} · {topic.title.en}</span>
      <span className="sr-only" lang="vi">Tầng {topic.floor} · {topic.title.vi}</span>
    </Link>
  );
}
