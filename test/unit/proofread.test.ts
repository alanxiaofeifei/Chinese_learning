import { describe, expect, it } from "vitest";
import { AI_PROOFREAD_META, AI_PROOFREAD_TOPICS, isAiProofread } from "../../content/aiProofread.ts";
import { TOPICS } from "../../content/index.ts";
import type { ContentIssue } from "../../shared/proofread.ts";
import type { Snapshot } from "../../shared/types.ts";
import { needsCheck } from "../../src/components/FlagLine.tsx";

function baseSnap(overrides: Partial<Snapshot> = {}): Snapshot {
  return {
    role: "coach",
    today: "2026-12-27",
    timeZone: "Asia/Ho_Chi_Minh",
    sessions: [],
    mistakes: [],
    reviewCount: 0,
    reviews: [],
    undoReviewId: null,
    removed: [],
    relapses: [],
    checkedTopics: [],
    issues: [],
    ...overrides,
  };
}

describe("AI 校对名单与逐课撤标规则", () => {
  it("AI_PROOFREAD_TOPICS 与 TOPICS ID 双向完全一致，且全部话题保留 unreviewed: true", () => {
    const topicIds = TOPICS.map((t) => t.id);
    expect(topicIds).toHaveLength(60);
    expect(new Set(topicIds).size).toBe(60);
    expect(AI_PROOFREAD_TOPICS.size).toBe(topicIds.length);
    for (const id of topicIds) {
      expect(isAiProofread(id), `缺少 AI 校对记录: ${id}`).toBe(true);
    }
    for (const id of AI_PROOFREAD_TOPICS) {
      expect(topicIds, `存在无效话题 ID: ${id}`).toContain(id);
    }
    for (const t of TOPICS) {
      expect(t.unreviewed, `话题 ${t.id} 必须保留 unreviewed: true`).toBe(true);
    }
    expect(AI_PROOFREAD_META.at).toBeTruthy();
    expect(AI_PROOFREAD_META.by).toContain("AI");
  });

  it("needsCheck 正确区分 5 种状态", () => {
    const existing = TOPICS[0]!;
    const freshTopic = { id: "future-new-topic", unreviewed: true as const };
    const issueForExisting: ContentIssue = {
      id: "iss-1",
      topicId: existing.id,
      lineKey: "phrase:0",
      part: "vi",
      markedBy: "learner",
      markedAt: "2026-12-27T10:00:00Z",
    };

    // 1. 新话题不在 AI_PROOFREAD_TOPICS 且带 unreviewed: true → 默认待校对
    expect(needsCheck(freshTopic, baseSnap())).toBe(true);
    expect(needsCheck(freshTopic, null)).toBe(true);

    // 2. AI 已校对且无待改项 → 撤下默认标记
    expect(needsCheck(existing, baseSnap())).toBe(false);
    expect(needsCheck(existing, null)).toBe(false);

    // 3. AI 已校对但收到新待改反馈 → 重新提醒
    expect(needsCheck(existing, baseSnap({ issues: [issueForExisting] }))).toBe(true);

    // 4. 真人确认（checkedTopics）后 → 撤下标记（新话题也会撤下）
    expect(needsCheck(freshTopic, baseSnap({ checkedTopics: [freshTopic.id] }))).toBe(false);
    expect(needsCheck(existing, baseSnap({ checkedTopics: [existing.id] }))).toBe(false);

    // 5. 真人确认与待改反馈互不伪造：新待改项不写 checkedTopics，AI 清单也不写入 checkedTopics
    const snapWithIssue = baseSnap({ issues: [issueForExisting] });
    expect(snapWithIssue.checkedTopics).toEqual([]);
    expect(needsCheck(existing, snapWithIssue)).toBe(true);
    // 待改项清空后（checkedTopics 仍为空），AI 已校对课自动回落为不提醒
    expect(needsCheck(existing, baseSnap({ checkedTopics: [], issues: [] }))).toBe(false);
  });
});
