/** 首页只要知道哪些话题有短片。打开短片后才读台词，点击播放才传视频。 */
export const CLIPS = {
  melon: { seconds: 16.4, pauseAt: 4.32, topics: ["what-to-eat", "explain-improvement"] },
  parcel: { seconds: 19.4, pauseAt: 8.72, topics: ["online-shopping", "wechat-tone"] },
  glasses: { seconds: 10.2, pauseAt: 4.12, topics: ["embarrassing-story", "clear-up-a-misunderstanding"] },
  gift: { seconds: 11.2, pauseAt: 4.8, topics: ["polite-words", "different-customs", "festivals"] },
  dream: { seconds: 17.6, pauseAt: 8.2, topics: ["how-was-today", "childhood-back-home", "weekend"] },
  clock: { seconds: 7.8, pauseAt: 3.6, topics: ["when-stressed", "at-home", "say-no-kindly"] },
  toast: { seconds: 12.8, pauseAt: 4.6, topics: ["boss-client-dinner", "small-talk"] },
  clinic: { seconds: 7.68, pauseAt: 3.72, topics: ["see-a-doctor"] },
  crowd: { seconds: 15, pauseAt: 5, topics: ["ask-for-a-favor", "shift-handover"] },
};

export type ClipId = keyof typeof CLIPS;
export const clipIds = Object.keys(CLIPS) as ClipId[];

export function clipForTopic(topicId: string) {
  return clipIds.find((id) => CLIPS[id].topics.includes(topicId));
}
