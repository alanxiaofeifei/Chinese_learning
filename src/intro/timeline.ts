import type { Language } from "../display.tsx";

// 每种配音的逐句时间点，与片中字幕一致。首句前有 0.55 秒片头，末句后留出收尾时间。
const offsets: Record<Language, number[]> = {
  zh: [0, 0.55, 1.3, 2.98, 4.6, 6, 8.27, 10.91, 12.41, 13.91, 16.34, 17.95, 19.37, 21.34, 23.3, 25.52, 27.78, 30.17, 32.59, 35.62, 37.38, 39.48, 42.18, 43.46],
  en: [0, 0.55, 1.53, 3.27, 5.22, 6.2, 8.06, 10.73, 12.4, 14.03, 17.18, 18.58, 20.51, 22.93, 25.23, 27.2, 29.03, 31.82, 34.1, 37.7, 39.08, 40.89, 42.94, 44.21],
  vi: [0, 0.55, 1.64, 3.4, 4.95, 5.58, 7.65, 9.73, 10.89, 12.71, 15.43, 16.79, 18.3, 20.31, 22.3, 23.68, 25.98, 28.46, 30.59, 33.29, 34.3, 36.32, 37.92, 39.21],
};

export function lengthOf(lang: Language) {
  return offsets[lang].at(-1)!;
}

/** 不同配音语速不同，切换后仍停在同一句的相同位置。 */
export function matchTime(time: number, from: Language, to: Language) {
  if (!Number.isFinite(time) || time <= 0) return 0;
  const a = offsets[from];
  const b = offsets[to];
  const i = a.findIndex((point) => point > time);
  if (i < 1) return lengthOf(to);
  const fraction = (time - a[i - 1]!) / (a[i]! - a[i - 1]!);
  return b[i - 1]! + fraction * (b[i]! - b[i - 1]!);
}

export function clock(seconds: number) {
  const time = Math.max(0, Math.floor(seconds));
  return Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");
}

const turns = [0, 2, 5, 7, 10, 12, 15, 17, 20];
const script: Record<Language, string[]> = {
  zh: [
    "六点半啦！今天咱们聊点儿什么？",
    "先接通视频。点「学习」，挑张图，咱们边看边聊。",
    "哇，这只猫也太大了吧！这照片是真的吗？",
    "看不出来吧？这就叫「真假难辨」。我给你写在黑板上。",
    "我想开着拼音，翻译只看越南语，行吗？",
    "行，关掉英文就好。下了课，点「复习」，板书和改过的句子都在这儿。",
    "那我先自己说一遍，再看答案。还能问 AI 要个例句吗？",
    "能啊，选一句，确认了再发。点「成长」，还能听听上个月的自己。",
    "好，那就从这只猫开始聊吧！",
  ],
  en: [
    "It’s six thirty! What are we talking about tonight?",
    "Let’s get on a video call. Tap Learn and pick a picture to talk about.",
    "Whoa, that cat is huge! Is that a real photo?",
    "Hard to tell, right? In Chinese, that’s 真假难辨. I’ll put it on the board.",
    "Can I keep the pinyin and see just the Vietnamese translation?",
    "Sure. Turn English off. After class, tap Review to find your notes and corrections.",
    "I’ll try it out loud before I check the answer. Can I ask AI for an example?",
    "Yes. Choose a sentence, then confirm to send it. Tap Progress to hear how you sounded last month.",
    "All right, let’s start with that cat!",
  ],
  vi: [
    "Sáu rưỡi rồi! Tối nay mình nói chuyện gì nhỉ?",
    "Mình gọi video nhé. Bấm Học rồi chọn một bức tranh để cùng trò chuyện.",
    "Ôi, con mèo này to thế! Ảnh thật đấy à?",
    "Khó biết thật hay giả nhỉ? Tiếng Trung gọi là 真假难辨. Mình ghi lên bảng nhé.",
    "Mình muốn xem phiên âm và chỉ giữ bản dịch tiếng Việt thôi, được không?",
    "Được chứ, tắt tiếng Anh là được. Học xong, vào Ôn tập để xem lại bảng và các câu đã sửa nhé.",
    "Mình sẽ thử nói trước rồi mới xem đáp án. Mình hỏi AI thêm một ví dụ được không?",
    "Được. Chọn một câu rồi xác nhận gửi. Bấm Tiến bộ còn nghe lại được giọng mình tháng trước đấy.",
    "Vậy bắt đầu với chú mèo này nhé!",
  ],
};

export function transcript(lang: Language) {
  return turns.map((cue, i) => ({ at: offsets[lang][cue + 1]!, text: script[lang][i]! }));
}
