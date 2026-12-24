import type { TopicPreview } from "../content/types.ts";

// 由 Vite 从完整话题自动生成，避免出现两套不同的标题或目标句。
export const TOPICS: TopicPreview[] = import.meta.env.TOPIC_PREVIEWS;
export const topicById = new Map(TOPICS.map((topic) => [topic.id, topic]));
