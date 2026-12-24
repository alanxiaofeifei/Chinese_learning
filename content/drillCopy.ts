import type { MistakeKind } from "../shared/types.ts";
import type { Line } from "./types.ts";

export const variations = {
  order: {
    zh: "换个时间或地点，照刚才的顺序再说一遍。",
    en: "Change the time or place and use the same word order.",
    vi: "Đổi thời gian hoặc địa điểm rồi nói lại theo trật tự vừa dùng.",
  },
  measure: {
    zh: "把数量改成三，再问对方要多少。",
    en: "Change the quantity to three, then ask how many the other person wants.",
    vi: "Đổi số lượng thành ba rồi hỏi người kia muốn bao nhiêu.",
  },
  complement: {
    zh: "换个动作，试着说清结果或程度。",
    en: "Use another action and describe its result or degree.",
    vi: "Đổi sang một hành động khác, nói rõ kết quả hoặc mức độ.",
  },
  aspect: {
    zh: "换个人做这件事，说清做到哪一步了。",
    en: "Change the person and say how far they got.",
    vi: "Đổi người thực hiện và nói rõ việc đã đến đâu rồi.",
  },
  function: {
    zh: "换个人或东西，再用一次同样的句式。",
    en: "Use the same pattern with a different person or object.",
    vi: "Thay người hoặc vật rồi dùng lại cùng một mẫu câu.",
  },
  word: {
    zh: "留住改好的词，讲另一件小事。",
    en: "Keep the corrected word and tell a different short story.",
    vi: "Giữ từ đã sửa và kể một chuyện nhỏ khác.",
  },
  tone: {
    zh: "改过的字先慢读，再放进一句新话里说。",
    en: "Say the corrected sound slowly, then use it in a new sentence.",
    vi: "Đọc chậm âm đã sửa rồi dùng trong một câu mới.",
  },
  natural: {
    zh: "想象在给朋友发语音，用这个说法聊件别的事。",
    en: "Use this expression in a voice message to a friend about something else.",
    vi: "Tưởng tượng bạn nhắn thoại cho bạn bè, dùng cách nói này kể chuyện khác.",
  },
} satisfies Record<MistakeKind, Line>;
