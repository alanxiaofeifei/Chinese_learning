import type { Line, Topic } from "./types.ts";
import { floor1 } from "./topics/floor1.ts";
import { floor2 } from "./topics/floor2.ts";
import { floor3 } from "./topics/floor3.ts";
import { floor4 } from "./topics/floor4.ts";

export const FLOORS: { floor: Topic["floor"]; name: Line }[] = [
  { floor: 1, name: { zh: "下班进门", en: "Coming home", vi: "Về đến nhà" } },
  { floor: 2, name: { zh: "跟人热乎起来", en: "Warming up to people", vi: "Bắt chuyện, làm quen" } },
  { floor: 3, name: { zh: "有主见", en: "Speaking your mind", vi: "Có chính kiến" } },
  { floor: 4, name: { zh: "像个本地人", en: "Like a local", vi: "Như người bản xứ" } },
];

export const TOPICS: Topic[] = [...floor1, ...floor2, ...floor3, ...floor4];

export const topicById = new Map(TOPICS.map((t) => [t.id, t]));
