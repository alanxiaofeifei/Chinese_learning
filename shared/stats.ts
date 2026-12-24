import { addDays, weekStart } from "./date.ts";
import type { Guess } from "./observations.ts";
import { reviewQueue, MASTERED } from "./review.ts";
import { starsFor } from "./rewards.ts";
import { MISTAKE_KINDS, type Mistake, type MistakeKind, type Session, type Snapshot } from "./types.ts";

const kinds = Object.keys(MISTAKE_KINDS) as MistakeKind[];

export const MIN_RATINGS = 10;
export const MIN_GUESSES = 4;
export const MIN_OBSERVATIONS = 10;
export const FIXED_DAYS = 30;

function duration(s: Session) {
  const ms = Date.parse(s.finishedAt ?? "") - Date.parse(s.startedAt);
  return ms >= 0 && ms <= 120 * 60_000 ? ms : null;
}

/** 先合计再取整，避免一晚两场各自舍掉半分钟。 */
export function talkTime(sessions: Session[]) {
  let ms = 0;
  const excluded = new Set<string>();
  for (const s of sessions) {
    const elapsed = duration(s);
    if (elapsed === null) excluded.add(s.id);
    else ms += elapsed;
  }
  return { minutes: Math.round(ms / 60_000), excluded };
}

function weekly(start: string) {
  return {
    start, end: addDays(start, 6), nights: 0, minutes: 0, excluded: 0, good: 0, ratings: 0,
    coach: 0, learner: 0, unknown: 0, passRate: null as number | null,
  };
}
function monthly(month: string) {
  return {
    month, recorded: 0, missing: 0, counts: { rare: 0, sometimes: 0, often: 0 },
    ratios: null as Record<Guess, number> | null,
  };
}

/** 只用有升级证据的评分。又犯之后重新掌握的，重新等满 30 天。 */
export function fixedDates(snap: Snapshot, through = snap.today) {
  const targets = new Set(snap.takeaways?.map((m) => m.id));
  const mastered = new Map<string, string>();
  for (const r of snap.reviews) {
    if (targets.has(r.mistakeId)) continue;
    if (r.reviewedOn > through || r.rating !== "good" || r.previousBox !== MASTERED - 1) continue;
    if ((mastered.get(r.mistakeId) ?? "") < r.reviewedOn) mastered.set(r.mistakeId, r.reviewedOn);
  }
  for (const r of snap.relapses) {
    if (r.occurredOn <= through && r.occurredOn >= (mastered.get(r.mistakeId) ?? "")) mastered.delete(r.mistakeId);
  }
  const fixed = new Map<string, string>();
  const cutoff = addDays(through, -FIXED_DAYS);
  for (const [id, date] of mastered) {
    if (date <= cutoff) fixed.set(id, addDays(date, FIXED_DAYS));
  }
  return fixed;
}

/** 截至指定日的连续 28 天。新增和每一次复发各计一次，并列时按类型表顺序。 */
export function recentFocus(snap: Snapshot, through = snap.today) {
  const from = addDays(through, -27);
  const recent = (day: string) => day >= from && day <= through;
  const groups = new Map(kinds.map((kind) => [kind, { kind, count: 0 }]));
  const byId = new Map<string, MistakeKind>();
  let count = 0;
  for (const m of [...snap.mistakes, ...snap.removed]) {
    byId.set(m.id, m.kind);
    if (recent(m.createdOn)) {
      groups.get(m.kind)!.count++;
      count++;
    }
  }
  for (const r of snap.relapses) {
    const kind = byId.get(r.mistakeId);
    if (kind && recent(r.occurredOn)) {
      groups.get(kind)!.count++;
      count++;
    }
  }
  const focus = count < MIN_OBSERVATIONS ? [] : [...groups.values()]
    .filter((g) => g.count > 0).sort((a, b) => b.count - a.count).slice(0, 2);
  return { from, count, focus, ...talkTime(snap.sessions.filter((s) => s.finishedAt && recent(s.heldOn))) };
}

/** 日期均来自服务器按课堂时区写下的当地日期，星期一到星期日算同一周。 */
export function statistics(snap: Snapshot) {
  const finished = snap.sessions.filter((s) => s.finishedAt);
  const days = new Set(finished.map((s) => s.heldOn));
  const weekMap = new Map<string, ReturnType<typeof weekly>>();
  const monthMap = new Map<string, ReturnType<typeof monthly>>();
  const starts = new Map<string, string>();
  function week(date: string) {
    if (!starts.has(date)) starts.set(date, weekStart(date));
    const start = starts.get(date)!;
    if (!weekMap.has(start)) weekMap.set(start, weekly(start));
    return weekMap.get(start)!;
  }
  for (const day of days) week(day).nights++;
  week(snap.today);
  const sessionsByWeek = new Map<string, Session[]>();
  for (const s of finished) {
    const start = week(s.heldOn).start;
    if (!sessionsByWeek.has(start)) sessionsByWeek.set(start, []);
    sessionsByWeek.get(start)!.push(s);
    const month = s.heldOn.slice(0, 7);
    if (!monthMap.has(month)) monthMap.set(month, monthly(month));
    const m = monthMap.get(month)!;
    if (s.guess) {
      m.counts[s.guess]++;
      m.recorded++;
    } else m.missing++;
  }
  for (const r of snap.reviews) {
    const w = week(r.reviewedOn);
    w.ratings++;
    w[r.ratedBy ?? "unknown"]++;
    if (r.rating === "good") w.good++;
  }
  for (const w of weekMap.values()) {
    const time = talkTime(sessionsByWeek.get(w.start) ?? []);
    w.minutes = time.minutes;
    w.excluded = time.excluded.size;
    if (w.ratings >= MIN_RATINGS) w.passRate = w.good / w.ratings;
  }
  // 空白周也要有行，折线不能跨过没有记录的区间。
  const weeks = [];
  const first = [...weekMap.keys()].sort()[0]!;
  for (let start = first; start <= snap.today; start = addDays(start, 7)) weeks.push(weekMap.get(start) ?? weekly(start));
  const months = [];
  const earliest = [...monthMap.keys()].sort()[0] ?? snap.today.slice(0, 7);
  for (let month = earliest; month <= snap.today.slice(0, 7); month = addDays(month + "-01", 31).slice(0, 7)) {
    const m = monthMap.get(month) ?? monthly(month);
    if (m.recorded >= MIN_GUESSES) {
      const { rare, sometimes, often } = m.counts;
      m.ratios = { rare: rare / m.recorded, sometimes: sometimes / m.recorded, often: often / m.recorded };
    }
    months.push(m);
  }

  const fixed = fixedDates(snap);
  const groups = new Map(kinds.map((kind) => [kind, { kind, total: 0, mastered: 0, fixed: 0 }]));
  const all = [...snap.mistakes, ...snap.removed];
  for (const m of all) {
    const group = groups.get(m.kind)!;
    group.total++;
    if (m.box >= MASTERED) group.mastered++;
    if (fixed.has(m.id)) group.fixed++;
  }
  const byKind = [...groups.values()].filter((g) => g.total > 0).sort((a, b) => b.total - a.total);
  return {
    finished, nights: days.size, ...talkTime(finished), weeks, months, byKind,
    stars: finished.reduce((n, s) => n + starsFor(s).length, 0),
    phrases: new Set(finished.flatMap((s) => s.phrasesUsed)).size,
    total: all.length, mastered: all.filter((m) => m.box >= MASTERED).length,
    fixed: fixed.size, recent: recentFocus(snap),
  };
}

export type Statistics = ReturnType<typeof statistics>;

/** 不猜教练没标出的建议，只有写了“下次注意”才能直接摘出来。 */
export function nextTip(feedback: string) {
  return feedback.match(/下次(?:要|再)?注意[ \t]*[：:，,]?[ \t]*([^\n]+)/u)?.[1]?.trim() || null;
}

export function preparation(snap: Snapshot, previous: Session | undefined, phrases: string[]) {
  const recent = recentFocus(snap);
  const latest = new Map<string, string>();
  for (const r of snap.relapses) {
    if (r.occurredAt > (latest.get(r.mistakeId) ?? "")) latest.set(r.mistakeId, r.occurredAt);
  }
  const due = reviewQueue(snap);
  const repeats = due.filter((m) => latest.has(m.id))
    .sort((a, b) => latest.get(b.id)!.localeCompare(latest.get(a.id)!));
  const focus = recent.focus.map(({ kind }) => {
    let newest = "";
    let example: Mistake | undefined;
    for (const m of snap.mistakes) {
      if (m.kind !== kind) continue;
      const at = latest.get(m.id) ?? m.createdAt;
      if (at > newest) {
        newest = at;
        example = m;
      }
    }
    return { kind, example };
  });
  return {
    dueCount: due.length, repeats, focus, minutes: recent.minutes, count: recent.count,
    tip: nextTip(previous?.feedback ?? ""),
    unused: phrases.filter((zh) => !previous?.phrasesUsed.includes(zh)),
  };
}

/** 图、表与说明共用，最多保留一位小数；样本不足不能写成 0%。 */
export function percentage(value: number | null) {
  return value === null ? "—" : Math.round(value * 1000) / 10 + "%";
}

/** 周末之前实际发生的事。之后复发，不会抹掉这周曾经保持满 30 天的事实。 */
export function weeklyNote(snap: Snapshot, week: Statistics["weeks"][number]) {
  const through = week.end < snap.today ? week.end : snap.today;
  const inWeek = (day: string) => day >= week.start && day <= through;
  const fixed = fixedDates(snap, through);
  const changed = snap.mistakes.filter((m) => inWeek(fixed.get(m.id) ?? ""))
    .sort((a, b) => fixed.get(b.id)!.localeCompare(fixed.get(a.id)!));
  const days = snap.sessions.filter((s) => s.finishedAt && inWeek(s.heldOn))
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  // 只从这一周实际用过的目标句中挑。先看教练表扬过的句子，再按出现次数、最近一次使用排序。
  const phrases = new Map<string, { zh: string; topicId: string; count: number; praised: boolean }>();
  for (const s of days) {
    for (const zh of s.phrasesUsed) {
      const phrase = phrases.get(zh) ?? { zh, topicId: s.topicId, count: 0, praised: false };
      phrase.count++;
      const clean = zh.replace(/[。！？]+$/u, "");
      const index = clean ? s.feedback.indexOf(clean) : -1;
      if (index !== -1) {
        const after = s.feedback.slice(index + clean.length).replace(/^[。！？”」"'， ]+/u, "");
        if (/^(说得|用得|讲得|听着)?(很|真|特别|挺|非常|太)?(自然|地道|好|清楚|顺)/u.test(after)) phrase.praised = true;
      }
      phrases.set(zh, phrase);
    }
  }
  const choices = [...phrases.values()].sort((a, b) => Number(b.praised) - Number(a.praised) || b.count - a.count);
  return {
    through, changed, choices, focus: week.nights ? recentFocus(snap, through).focus : [],
  };
}
