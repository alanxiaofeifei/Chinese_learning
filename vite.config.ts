import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { TOPICS } from "./content/index.ts";
import { monthlyPrompt } from "./content/voiceCopy.ts";
import { passages } from "./content/shadow.ts";
import { EXPRESSIONS } from "./content/expressions.ts";
import { expressionIndex, expressionTexts } from "./shared/expressionReview.ts";
import { practiceTexts } from "./shared/examples.ts";
import { buildReadings } from "./shared/practicePinyin.ts";
import { annotate } from "./src/pinyin.ts";
import type { TopicPreview } from "./content/types.ts";
import { latestChange } from "./content/changelog.ts";
import { defineConfig } from "vite";

const cards = Object.values(EXPRESSIONS).flat();
const previews: TopicPreview[] = TOPICS.map(({ id, title, floor, kind, boss, unreviewed, scene }) => ({
  // 标题固定，构建时按同一套规则注音。首页不必为几个字下载整本词典。
  id, title, titlePinyin: annotate(title.zh).map((s) => s.reading), floor, kind, boss, unreviewed, scene,
}));

export default defineConfig({
  // 首页只需对比新旧编号，完整更新列表在打开该页时才下载。
  define: {
    // 入口文件失效时也能直接用 HTML 里的发布号核对 /api/health。
    "import.meta.env.APP_VERSION": JSON.stringify(process.env.GITHUB_SHA ?? "local"),
    "import.meta.env.LATEST_CHANGE": JSON.stringify(latestChange),
    "import.meta.env.TOPIC_PREVIEWS": JSON.stringify(previews),
    // 备课才需要上次未用的目标句。登录页和学员首页不用下载所有楼层的完整句子。
    "import.meta.env.PREP_PHRASES": JSON.stringify(Object.fromEntries(TOPICS.map(({ id, phrases }) => [id, phrases.map(({ zh }) => zh)]))),
    // 按需加载的例句卡只带可用的读音和同话题备选句，不加载整本词典和全套教案。
    "import.meta.env.MONTHLY_PROMPT_READINGS": JSON.stringify(annotate(monthlyPrompt.zh)),
    "import.meta.env.SHADOW_READINGS": JSON.stringify(buildReadings(passages.flatMap((p) => p.lines.map((l) => l.zh)), annotate)),
    "import.meta.env.PRACTICE_READINGS": JSON.stringify(buildReadings(practiceTexts(TOPICS), annotate)),
    // 先在本地按词目匹配。只有命中时才加载三语卡片和这两百条例句的注音。
    "import.meta.env.EXPRESSION_TERMS": JSON.stringify([...expressionIndex(cards)]),
    "import.meta.env.EXPRESSION_READINGS": JSON.stringify(buildReadings(expressionTexts(cards), annotate)),
    "import.meta.env.PRACTICE_TOPICS": JSON.stringify(Object.fromEntries(TOPICS.map(({ id, phrases }) => [id, { phrases }]))),
  },
  cacheDir: process.env.E2E_LOCAL === "1" ? "node_modules/.vite-browser" : undefined,
  plugins: [react(), cloudflare(process.env.E2E_LOCAL === "1"
    ? { persistState: { path: ".cloudflare/browser" }, inspectorPort: false, remoteBindings: false }
    : {})],
});
