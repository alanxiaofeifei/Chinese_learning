import { TOPICS } from "../content/index.ts";
import { addDays, weekStart } from "../shared/date.ts";
import { firstReview, isDue, nextReview } from "../shared/review.ts";

// 固定为前六层，保留演示库已有的课堂、目标句和重复练习记录。
const demoTopics = TOPICS.filter((topic) => topic.floor <= 6);
const examples = [
  ["order", "我吃饭在家。", "我在家吃饭。", "地点放在动作前面。"],
  ["measure", "买了两个衣服。", "买了两件衣服。", "衣服用“件”。"],
  ["complement", "我已经看这本书完了。", "这本书我已经看完了。", "把“看完”放在一起。"],
  ["aspect", "我没去过了。", "我没去过。", "说没有过这种经历。"],
  ["function", "我给他打了一个的电话。", "我给他打了个电话。", "这里不用“的”。"],
  ["word", "我开了灯以后关了门锁。", "我开了灯，顺手把门锁上了。", "说清两个动作。"],
  ["tone", "我要一碗糖。", "我要一碗汤。", "汤是一声，糖是二声。"],
  ["natural", "我十分想念那道菜的味道。", "我还挺想吃那道菜的。", "和朋友聊天，语气可以轻一点。"],
  ["order", "我去上班明天早上。", "我明天早上去上班。", "先说时间。"],
  ["complement", "雨下很大。", "雨下得很大。", "动词后面用“得”。"],
  ["order", "我下班在六点。", "我六点下班。", "先说时间，再说下班。"],
  ["measure", "给我一个纸。", "给我一张纸。", "纸用“张”。"],
];
const daysPerWeek = [4, 1, 5, 2, 0, 5, 6, 3, 4, 4, 4, 4, 2, 5];
const instant = (date, minute) => new Date(Date.parse(date + "T11:00:00Z") + minute * 60_000).toISOString();

// 固定输入得到固定结果。所有句子均为编造示例。
export function demo(today) {
  const sessions = [], mistakes = [], reviews = [], relapses = [];
  const start = addDays(today, -90);
  let week = -1;
  for (let date = start; date < today; date = addDays(date, 1)) {
    const monday = weekStart(date);
    if (date === start || date === monday) week++;
    const talk = date < addDays(monday, daysPerWeek[week]) || date === start || date === addDays(today, -1);
    const due = mistakes.filter((m) => isDue(m.due_on, date));
    const cards = due.slice(0, talk ? 10 : 4);
    for (const [i, m] of cards.entries()) {
      const n = reviews.length;
      const rating = n % 17 === 0 ? "again" : n % 5 === 0 ? "hint" : "good";
      reviews.push({ id: "demo-r" + n, mistake_id: m.id, rating, reviewed_on: date, rated_by: talk ? "coach" : "learner",
        reviewed_at: instant(date, i + 1), previous_box: m.box, previous_due_on: m.due_on });
      const next = nextReview(m.box, rating, date);
      m.box = next.box;
      m.due_on = next.dueOn;
    }
    if (!talk) continue;
    const n = sessions.length;
    const topic = demoTopics[n % demoTopics.length];
    const id = "demo-s" + n;
    sessions.push({ id, topic_id: topic.id, held_on: date, started_at: instant(date, 0),
      finished_at: instant(date, 40 + (n * 7) % 23), phrases_used: JSON.stringify(topic.phrases.slice(0, 1 + n % 5).map((p) => p.zh)),
      reviews_cleared: Number(due.length === cards.length), feedback: "“" + topic.phrases[0].zh + "”说得很自然。下次注意：先说时间和地点。",
      guess: ["often", "sometimes", "rare", null, "sometimes"][n % 5] });
    if (n && n % 4 === 0) {
      const old = mistakes[n - 1];
      relapses.push({ id: "demo-a" + n, mistake_id: old.id, session_id: id, occurred_on: date, occurred_at: instant(date, 18), previous_box: old.box });
      old.box = 0;
      old.due_on = addDays(date, 1);
    }
    for (let i = 0; i < 3; i++) {
      const num = mistakes.length;
      const [kind, said, better, note] = examples[num % examples.length];
      mistakes.push({ id: "demo-m" + num, session_id: id, said, better, kind, note, box: 0,
        due_on: firstReview(date).dueOn, created_on: date, created_at: instant(date, 20 + i * 5) });
    }
  }
  return { sessions, mistakes, reviews, relapses };
}

// 只供 Playwright 隔离库使用。建库和进入课堂可能分处午夜两侧。
// 保留三张原本到期的卡，其余今天或明天到期的卡推到后天，整轮测试的队列一致。
export function browserDemo(today) {
  const data = demo(today);
  const ready = new Set(data.mistakes.filter((m) => isDue(m.due_on, today)).slice(0, 3));
  const tomorrow = addDays(today, 1);
  const later = addDays(today, 2);
  for (const m of data.mistakes) {
    if (!ready.has(m) && isDue(m.due_on, tomorrow)) m.due_on = later;
  }
  return data;
}
