import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// 入口和打包器写进页面的 modulepreload 一起算，动态词典等按需资源不计入。
const root = ".cloudflare/output/v1/workers/default/assets";
const html = readFileSync(join(root, "index.html"), "utf8");
const urls = new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]));
if (!urls.size) throw new Error("未找到打包入口");
const bytes = [...urls].reduce((size, url) => size + gzipSync(readFileSync(join(root, url))).length, 0);
console.log(`首屏脚本 gzip ${(bytes / 1000).toFixed(2)} KB`);
if (bytes > 130000) throw new Error("首屏脚本超过 130 KB");
