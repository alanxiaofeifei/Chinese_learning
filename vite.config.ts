import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { latestChange } from "./content/changelog.ts";
import { defineConfig } from "vite";

export default defineConfig({
  // 首页只需对比新旧编号，完整更新列表在打开该页时才下载。
  define: { "import.meta.env.LATEST_CHANGE": JSON.stringify(latestChange) },
  cacheDir: process.env.E2E_LOCAL === "1" ? "node_modules/.vite-browser" : undefined,
  plugins: [react(), cloudflare(process.env.E2E_LOCAL === "1"
    ? { persistState: { path: ".cloudflare/browser" }, inspectorPort: false, remoteBindings: false }
    : {})],
});
