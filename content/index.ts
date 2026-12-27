import type { Line, Topic } from "./types.ts";
import { floor1 } from "./topics/floor1.ts";
import { floor2 } from "./topics/floor2.ts";
import { floor3 } from "./topics/floor3.ts";
import { floor4 } from "./topics/floor4.ts";
import { floor5 } from "./topics/floor5.ts";
import { floor6 } from "./topics/floor6.ts";
import { floor7 } from "./topics/floor7.ts";
import { floor8 } from "./topics/floor8.ts";
import { floor9 } from "./topics/floor9.ts";
import { floor10 } from "./topics/floor10.ts";
import { floor11 } from "./topics/floor11.ts";
import { floor12 } from "./topics/floor12.ts";

export const FLOORS: { floor: Topic["floor"]; name: Line }[] = [
  { floor: 1, name: { zh: "下班进门", en: "Coming home", vi: "Về đến nhà" } },
  { floor: 2, name: { zh: "跟人热乎起来", en: "Warming up to people", vi: "Bắt chuyện, làm quen" } },
  { floor: 3, name: { zh: "有主见", en: "Speaking your mind", vi: "Có chính kiến" } },
  { floor: 4, name: { zh: "像个本地人", en: "Like a local", vi: "Như người bản xứ" } },
  { floor: 5, name: { zh: "会来事儿", en: "Handling social situations", vi: "Khéo léo trong giao tiếp" } },
  { floor: 6, name: { zh: "聊得深", en: "Deeper conversations", vi: "Trò chuyện sâu hơn" } },
  { floor: 7, name: { zh: "老传统新生活", en: "Traditions today", vi: "Nếp xưa trong đời nay" } },
  { floor: 8, name: { zh: "兴趣圈子", en: "Fandoms and trends", vi: "Hội cùng sở thích" } },
  { floor: 9, name: { zh: "科技数码", en: "Everyday tech", vi: "Công nghệ đời thường" } },
  { floor: 10, name: { zh: "新闻与世界", en: "World in the news", vi: "Thế giới qua tin tức" } },
  { floor: 11, name: { zh: "听清再确认", en: "Listen and confirm", vi: "Nghe kỹ rồi xác nhận" } },
  { floor: 12, name: { zh: "聊中国菜", en: "Chinese food", vi: "Chuyện món Hoa" } },
];

export const TOPICS: Topic[] = [...floor1, ...floor2, ...floor3, ...floor4, ...floor5, ...floor6, ...floor7, ...floor8, ...floor9, ...floor10, ...floor11, ...floor12];

export const topicById = new Map(TOPICS.map((t) => [t.id, t]));
