import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { TOPICS } from "./content/index.ts";
import { annotate } from "./src/pinyin.ts";
import type { TopicPreview } from "./content/types.ts";
import { latestChange } from "./content/changelog.ts";
import { defineConfig } from "vite";

const previews: TopicPreview[] = TOPICS.map(({ id, title, floor, kind, boss, unreviewed, scene, phrases }) => ({
  // 标题固定，构建时按同一套规则注音。首页不必为几个字下载整本词典。
  id, title, titlePinyin: annotate(title.zh), floor, kind, boss, unreviewed, scene, phrases: phrases.map(({ zh }) => ({ zh })),
}));

export default defineConfig({
  // 首页只需对比新旧编号，完整更新列表在打开该页时才下载。
  define: {
    "import.meta.env.LATEST_CHANGE": JSON.stringify(latestChange),
    "import.meta.env.TOPIC_PREVIEWS": JSON.stringify(previews),
  },
  cacheDir: process.env.E2E_LOCAL === "1" ? "node_modules/.vite-browser" : undefined,
  plugins: [react(), cloudflare(process.env.E2E_LOCAL === "1"
    ? { persistState: { path: ".cloudflare/browser" }, inspectorPort: false, remoteBindings: false }
    : {})],
});
