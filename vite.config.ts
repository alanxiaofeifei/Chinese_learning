import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  cacheDir: process.env.E2E_LOCAL === "1" ? "node_modules/.vite-browser" : undefined,
  plugins: [react(), cloudflare(process.env.E2E_LOCAL === "1"
    ? { persistState: { path: ".cloudflare/browser" }, inspectorPort: false, remoteBindings: false }
    : {})],
});
