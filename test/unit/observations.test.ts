import { expect, it } from "vitest";
import { similarMistakes } from "../../shared/observations.ts";
import type { Mistake } from "../../shared/types.ts";

const example = (said: string): Mistake => ({
  id: said, said, better: "我在家吃饭。", note: "", kind: "order", sessionId: null,
  box: 0, dueOn: "2026-09-02", createdOn: "2026-09-01", createdAt: "2026-09-01T10:00:00Z",
});

it("相近旧句最多三条，优先完全相同的，也能用改法找", () => {
  const items = ["我吃饭在公司", "我吃饭在学校", "我吃饭在门口", "我吃饭在家。"].map(example);
  expect(similarMistakes(items, "我")).toEqual([]);
  expect(similarMistakes(items, "坐地铁")).toEqual([]);
  const found = similarMistakes(items, "我吃饭在家！");
  expect(found).toHaveLength(3);
  expect(found[0]).toBe(items[3]);
  expect(similarMistakes(items, "在家吃")).toHaveLength(3);
});
