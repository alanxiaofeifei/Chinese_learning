# 六点开聊

真人视频练中文口语的配套网站：教练（中文母语）共享屏幕带聊，学员（越南语母语）。先读 `docs/PLAN.md` 再加功能，里面写了不做什么。

## 命令

- `npm run dev`：本地运行，自动更新本地数据库结构
- `npm run check`：类型、lint、全部测试，提交前必跑
- `npm run deploy`：发布，见 `docs/DEPLOY.md`。不要直接用 `cf deploy`，会绑到本地假数据库 ID

用 `cf` CLI 和 `cloudflare.config.ts`，不要加 Wrangler 配置文件。

## 约定

- 仓库公开：不写学员的姓名、公司、真实错句，不写客户名、料号、不良率
- 界面文字和注释用简体中文；给学员看的内容必须同时有 `zh`、`en`、`vi`
- 例句要像中国人平时说的话，不要课文腔；`tw` 只在台湾用词真的不同时才写
- 话题 `id` 和目标句原文会存进数据库，发布后不要改 `id`
- 星星、徽章、进度都从记录里算（`shared/rewards.ts`），不存库
- “今天”一律用 `shared/date.ts` 按 `APP_TIMEZONE` 算，不要直接用 `new Date()` 的日期
- 数据库改动只加新的 `migrations/` 文件
- 拼音标错在 `src/pinyin.ts` 修，并在 `test/unit/pinyin.test.ts` 加例句
