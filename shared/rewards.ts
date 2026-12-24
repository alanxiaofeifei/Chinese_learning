import type { Topic } from "../content/types.ts";
import { addDays, weekStart } from "./date.ts";
import { MASTERED } from "./review.ts";
import type { Session, Snapshot } from "./types.ts";

/** 星星、徽章、楼层进度全部从记录里算出来，不单独存，改规则不用迁移数据。 */

export const PHRASES_FOR_STAR = 3;
export const WEEKLY_GOAL = 4;
/** 一层里聊完几个普通话题，才解锁这层的闯关任务。 */
export const TOPICS_TO_UNLOCK_BOSS = 3;

export type StarKind = "talk" | "natural" | "review";

export const STARS: Record<StarKind, { name: string; rule: string }> = {
  talk: { name: "开口星", rule: "聊完一场" },
  natural: { name: "地道星", rule: `用上 ${PHRASES_FOR_STAR} 句今晚的地道说法` },
  review: { name: "温故星", rule: "完成今天的复习" },
};

type StarInput = Pick<Session, "finishedAt" | "phrasesUsed" | "reviewsCleared">;

export function starsFor(s: StarInput): StarKind[] {
  if (!s.finishedAt) return [];
  const stars: StarKind[] = ["talk"];
  if (s.phrasesUsed.length >= PHRASES_FOR_STAR) stars.push("natural");
  if (s.reviewsCleared) stars.push("review");
  return stars;
}

/** 每个话题的最好成绩（0–3 星）。没聊过的话题不在表里。 */
export function bestStars(sessions: Session[]): Map<string, number> {
  const best = new Map<string, number>();
  for (const s of sessions) {
    if (!s.finishedAt) continue;
    best.set(s.topicId, Math.max(best.get(s.topicId) ?? 0, starsFor(s).length));
  }
  return best;
}

type MapTopic = Pick<Topic, "floor" | "boss" | "id">;

export function bossUnlocked(floor: number, topics: MapTopic[], best: Map<string, number>): boolean {
  const done = topics.filter((t) => t.floor === floor && !t.boss && best.has(t.id)).length;
  return done >= TOPICS_TO_UNLOCK_BOSS;
}

/** 推荐今晚聊什么：按楼层顺序第一个没聊过、且已解锁的；全聊过就挑星最少的。 */
export function recommendTopic<T extends MapTopic>(topics: T[], sessions: Session[]): T | undefined {
  const best = bestStars(sessions);
  const open = topics.filter((t) => !t.boss || bossUnlocked(t.floor, topics, best));
  return (
    open.find((t) => !best.has(t.id)) ??
    open.toSorted((a, b) => (best.get(a.id) ?? 0) - (best.get(b.id) ?? 0))[0]
  );
}

const finishedDays = (sessions: Session[]) =>
  new Set(sessions.filter((s) => s.finishedAt).map((s) => s.heldOn));

export interface WeekProgress {
  days: { date: string; done: boolean }[];
  done: number;
  /** 连续达标的周数。本周还没达标不会断，只是还没加上。 */
  streak: number;
}

export function weekProgress(sessions: Session[], today: string): WeekProgress {
  const done = finishedDays(sessions);
  const countFrom = (monday: string) =>
    Array.from({ length: 7 }, (_, i) => addDays(monday, i)).filter((d) => done.has(d)).length;

  const monday = weekStart(today);
  const thisWeek = countFrom(monday);
  let streak = thisWeek >= WEEKLY_GOAL ? 1 : 0;
  for (let w = addDays(monday, -7); countFrom(w) >= WEEKLY_GOAL; w = addDays(w, -7)) streak++;

  return {
    days: Array.from({ length: 7 }, (_, i) => {
      const date = addDays(monday, i);
      return { date, done: done.has(date) };
    }),
    done: thisWeek,
    streak,
  };
}

/** 历史最长的连续达标周数。徽章用它，拿到了就不会因为断了一周而丢。 */
export function longestStreak(sessions: Session[]): number {
  const perWeek = new Map<string, number>();
  for (const day of finishedDays(sessions)) {
    const monday = weekStart(day);
    perWeek.set(monday, (perWeek.get(monday) ?? 0) + 1);
  }
  const met = (monday: string) => (perWeek.get(monday) ?? 0) >= WEEKLY_GOAL;
  let longest = 0;
  for (const monday of perWeek.keys()) {
    if (!met(monday) || met(addDays(monday, -7))) continue;
    let run = 0;
    for (let w = monday; met(w); w = addDays(w, 7)) run++;
    longest = Math.max(longest, run);
  }
  return longest;
}

export interface Badge {
  id: string;
  name: string;
  rule: string;
  have: number;
  need: number;
}

interface BadgeHistory {
  sessions: Session[];
  mistakes: { id: string; box: number }[];
  removed?: Snapshot["removed"];
  relapses?: Snapshot["relapses"];
  reviewCount: number;
}

export function badges(snap: BadgeHistory, topics: Topic[]): Badge[] {
  const finished = snap.sessions.filter((s) => s.finishedAt);
  const best = bestStars(finished);
  const phrases = finished.reduce((n, s) => n + s.phrasesUsed.length, 0);
  const all = [...snap.mistakes, ...(snap.removed ?? [])];
  // 掌握后又犯，当前等级回到一级，曾经拿过的徽章仍然保留。
  const once = new Set(snap.relapses?.filter((r) => r.previousBox >= MASTERED).map((r) => r.mistakeId));
  const mastered = all.filter((m) => m.box >= MASTERED || once.has(m.id)).length;
  const perfect = finished.filter((s) => starsFor(s).length === 3).length;
  const streak = longestStreak(finished);

  const list: Badge[] = [
    { id: "first-light", name: "第一盏灯", rule: "聊完第一场", have: finished.length, need: 1 },
    { id: "ten-talks", name: "老朋友", rule: "聊完 10 场", have: finished.length, need: 10 },
    { id: "thirty-talks", name: "停不下来", rule: "聊完 30 场", have: finished.length, need: 30 },
    { id: "perfect-night", name: "满分之夜", rule: "一场拿满三颗星", have: perfect, need: 1 },
    { id: "four-weeks", name: "雷打不动", rule: `连续 4 周，每周聊够 ${WEEKLY_GOAL} 场`, have: streak, need: 4 },
    { id: "phrases-30", name: "地道担当", rule: "用上 30 句地道说法", have: phrases, need: 30 },
    { id: "mistakes-20", name: "不怕出错", rule: "攒下 20 个错句", have: all.length, need: 20 },
    { id: "reviews-50", name: "温故知新", rule: "复习 50 次", have: snap.reviewCount, need: 50 },
    { id: "mastered-1", name: "改过来了", rule: "彻底掌握 1 个错句", have: mastered, need: 1 },
    { id: "mastered-20", name: "脱胎换骨", rule: "彻底掌握 20 个错句", have: mastered, need: 20 },
  ];
  for (const boss of topics.filter((t) => t.boss)) {
    list.push({
      id: `boss-${boss.id}`,
      name: `${boss.floor} 楼通关`,
      rule: `完成闯关任务“${boss.title.zh}”`,
      have: best.has(boss.id) ? 1 : 0,
      need: 1,
    });
  }
  return list.map((b) => ({ ...b, have: Math.min(b.have, b.need) }));
}

/** 只比较这一场开始前和收工时的成绩，绝不让未来的记录改变当晚的“新徽章”。 */
export function badgesFrom(snap: Snapshot, session: Session, topics: Topic[]) {
  const finish = session.finishedAt;
  if (!finish) return [];
  const past = snap.sessions.filter((s) => s.finishedAt && s.finishedAt < finish);
  const records = [...snap.mistakes, ...snap.removed];
  function earned(at: string, sessions: Session[]) {
    // 没记时刻的旧评分只在日期早于这场时计入，不猜当天的先后。
    const reviews = snap.reviews.filter((r) => r.reviewedAt ? r.reviewedAt <= at : r.reviewedOn < session.heldOn);
    const mastered = new Set(reviews.filter((r) => r.rating === "good" && r.previousBox === MASTERED - 1).map((r) => r.mistakeId));
    const mistakes = records.filter((m) => m.createdAt <= at)
      .map((m) => ({ id: m.id, box: mastered.has(m.id) ? MASTERED : 0 }));
    return badges({ sessions, mistakes, reviewCount: reviews.length }, topics).filter((b) => b.have >= b.need);
  }
  const had = new Set(earned(session.startedAt, past).map((b) => b.id));
  return earned(finish, [...past, session]).filter((b) => !had.has(b.id));
}

/** 列出删除一场后实际会少掉的星星和徽章，不动原始记录。 */
export function deletionImpact(snap: Snapshot, session: Session, topics: Topic[]) {
  const remaining = snap.sessions.filter((s) => s.id !== session.id);
  const keep = new Set(badges({ ...snap, sessions: remaining }, topics)
    .filter((b) => b.have >= b.need).map((b) => b.id));
  const lost = badges(snap, topics).filter((b) => b.have >= b.need && !keep.has(b.id));
  return {
    stars: starsFor(session).map((k) => STARS[k].name),
    badges: lost.map((b) => b.name),
    best: bestStars(remaining).get(session.topicId) ?? 0,
  };
}
