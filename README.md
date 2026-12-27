# 六点半开聊

每晚六点半，一个话题，视频聊一小时中文。说错的话记下来，隔几天再考，直到脱口而出。

给越南语母语、中文已经能沟通、但说得不地道的人用。教练共享屏幕带着聊，学员也能自己打开网站复习。AI 只在学员确认后给一句复习建议，不接管课堂或评分。

[打开六点半开聊](https://chinese.alanzhu.dev) · [教练查看最近更新](https://chinese.alanzhu.dev/updates) · [上线总结](docs/REPORT.md)

## 有什么

- **今晚**推荐话题，显示到期复习、本周进度、上次反馈。教练有备课卡，还能[试带 1 分钟](https://chinese.alanzhu.dev/#coach-practice)，不创建课堂
- **看图说话**有 60 幅场景插图和 180 个提问。[短片接话](https://chinese.alanzhu.dev/topics#short-films)有 9 段[公有领域默片](docs/FILMS.md)，停下来猜后续，再轮流配对白
- [七楼到十楼](https://chinese.alanzhu.dev/topics#floor-7)聊传统、兴趣圈、科技数码和世界新闻。20 节新课各有三语背景和六句可带走的说法，模拟情境有标注，报道可点开出处
- [地道说法](https://chinese.alanzhu.dev/topics#natural-expressions)有 120 张三语口语卡，按类别选，也可以预习或开聊时练本课两张。先自己说，再换成对家人或客户说。有关交换角色的想法见[越南语试课规划](docs/VIETNAMESE-PLAN.md)，目前仅供讨论
- [听真人说](https://chinese.alanzhu.dev/listening)用 17 段原声做 16 道听辨题，能慢放、看原话和回应示例。[十一楼](https://chinese.alanzhu.dev/topics#floor-11)有五节配图会话课，练自然变调、儿化、数量、断音和交期确认。见[发音资料、原片和许可](docs/LISTENING.md)
- [影子跟读](https://chinese.alanzhu.dev/shadow)能单句或全文听原声，支持三遍、循环、调速、留白、导入正文和录示范。点新手指引可直接进入。[声音来源和使用方法](docs/SHADOW.md)
- [十二楼聊中国菜](https://chinese.alanzhu.dev/topics#floor-12)有面点、早茶、八大菜系、重庆火锅和西安小吃。打开[图菜单](https://chinese.alanzhu.dev/topics/eight-cuisines#cuisine-menu)猜菜名，练一句接话。[五分钟教法](docs/FOOD.md)
- **闯关**共有十二层楼 60 个话题，生活 36 个、工作 24 个。聊完一个亮一扇窗，每层聊完 3 个话题解锁角色扮演
- **上课**：热身复习 → 开聊 → 纠错 → 收工，随时记错句，纠错后可选三遍复述
- **错句本**里的错句和目标句共用 1、3、7、14、30 天间隔，每天最多评分 15 句。错句满 30 句开放专项小练，满 100 句开放搜索
- [按日期复习](https://chinese.alanzhu.dev/mistakes#review-dates)可从“今晚”的七个日期或复习页进入。翻到往日课堂看板书和反馈，连续加练多天的错句和目标句，不改复习间隔
- 教练在共享的课堂标签页上写黑板，放大后可以继续输入。学员上课时看同步板书，课后从首页或错句本回看
- 学员在反馈、黑板和错句答案旁能练例句。教练把 120 个词目中的一个单独写一行或用引号标出，学员可以点“换个听众”再说一遍。三语练习在浏览器里完成，不消耗 API
- 学员点“问 AI”，核对选中的一句和可选问题，确认后才发给 OpenAI。一次给一个新例子和一条短提示。按量计费，网站不设次数上限
- **成长**里有星星、徽章、每晚的反馈、四张图表、三语周小结和每月两分钟的同题录音
- **回顾**里可以录 30 秒睡前作业。教练能给目标句和错句录示范音，学员先试着说，看答案再听
- 两个人都能标记翻译、拼音和用词问题，教练可以复制待改清单。仅教练能看最近更新、导出数据和查看周备份状态
- 中文自动标拼音，英文和越南语翻译可以开关

## 本地运行

使用 Node.js 22 系列的 22.19.0 及以上版本，或 24.11.0 及以上版本。CI 使用 Node.js 24。

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run dev
```

打开 <http://localhost:5173>，用本机 `.dev.vars` 里的演示口令登录。只用本地示例配置，线上凭据留在部署环境。已有的本地配置可以补上 `OPENAI_API_KEY=disabled` 消除缺少绑定的提示。示例配置关闭付费建议，浏览器测试和接口测试都使用模拟回答，配置见[部署说明](docs/DEPLOY.md#学员的-ai-短建议)。

提交前运行以下检查。

```bash
npm run check
```

## 本地演示和浏览器测试

- `npm run seed` 在本地 D1 中加入三个月的编造数据，包含忙周、空周、两种身份的复习和复发。再次运行会保留现有演示记录。拒绝远程变量、目标 ID 和额外命令行参数。
- `npx playwright install chromium` 后运行 `npm run e2e`。使用仓库示例里的本地口令，测试数据库在 `.cloudflare/browser`，每次运行都会重新填充，与开发库 `.cloudflare/state` 分开。也可用 `CHROMIUM_PATH` 指定本地 Chromium。
- 运行 WebKit 浏览器测试前，执行 `npx playwright install --with-deps webkit`，再运行 `VOICE_WEBKIT=1 npm run e2e`，加 `-- voice.spec` 可单独验证录音。Chromium 和 WebKit 都用无声设备输入，连接本地 D1 和 R2 覆盖录制、保存、播放、重录和删除。
- 浏览器用例包括手机学员复习和权限、教练试带、完整四步、看图说话、短片暂停和续播、回顾、断网和刷新。CI 在发布前运行，不上传数据库、浏览器存储或测试产物。
- CI 在 Chromium 和 WebKit 都会跑整套浏览器测试，包括纯键盘上课。Chromium 还会执行 `REDUCED_MOTION=1 npm run e2e`。模拟不支持页面过渡的浏览器、断网重试、关闭动效、跳过和重看，确认操作都可继续。
- PR 和主分支 CI 都对生产构建执行下面三项性能脚本，用 Playwright 自带的 Chromium 和虚构数据。任一项超限即失败。复测时让浏览器独占测试环境，避免同时构建或跑另一批测试。也可用 `CHROMIUM_PATH` 指定本机 Chromium 对照。
- 用 `npm run build` 和 `npm run measure:mobile` 在本地复测手机冷启动。Chromium 模拟 390 × 844 触屏、4 倍 CPU 降速、150 毫秒延迟，下行 1.6 Mbps、上行 750 Kbps。访客、学员、教练分别从打开首页计时到首次点击生效，超过 3 秒报错。
- 首页并行读取当前身份、学习记录和入口脚本。数据先到就直接显示正文，响应慢时可以先看公开话题，断网时可以原地重试。话题标题在构建时注音，进入课堂或练习后按拼音开关加载其余注音功能。
- 运行 `npm run build` 后可用 `npm run measure:home` 测量本地生产包在 1000 场、5000 句、30000 次复习时的首页加载与首次操作响应。程序只提供虚构的快照，网络限速另测。
- 先运行 `npm run build`，再用 `node scripts/size.mjs` 统计入口和预加载脚本的 gzip 大小，用 `npm run measure:celebration` 复测收工动效。后者只读取本地生产构建，用虚构场次拦截全部请求。Chromium 在电脑和深色手机视口各降速 4 倍，按动画事件从首星亮起量到窗格光圈结束，检查超过 50 毫秒的长任务和布局偏移。

## 备份和本地恢复

每周一自动把数据库备份到私有 R2，保留最近 12 份。教练在成长页查看最近一周和份数。[部署文档](docs/DEPLOY.md#每周自动备份)说明轮换、恢复演练和过期处理。数据库和 JSON 含录音目录，语音文件单独保存，删除后无法靠备份找回。

教练登录后，到“成长”点“下载全部记录（JSON）”。文件含板书和其他私人学习内容，不要提交、发到公共渠道或上传 Actions。线上使用的口令和登录信息不在文件里。

在和导出时相同的代码版本下运行 `npm run restore -- /本地路径/文件.json`。脚本只用独立的本地 D1 模拟库 `.cloudflare/restore`。目标有学习数据就停止。恢复时逐表核对字段、外键和再次导出的结果，任何不一致都会撤回本次写入。可用 `npx cf d1 query 00000000-0000-4000-8000-000000000000 --local --persist-to .cloudflare/restore --sql "SELECT count(*) FROM sessions"` 核对场次数。这个过程不写开发库或线上数据库。

## 文档

| 文档 | 内容 |
| --- | --- |
| [docs/REPORT.md](docs/REPORT.md) | 阶段 1 至 5 的上线总结、实测与下次上课建议 |
| [docs/STATUS.md](docs/STATUS.md) | 现在做到哪了、已知问题、下一步 |
| [docs/ROADMAP.md](docs/ROADMAP.md) | 分阶段的开发路线和验收标准 |
| [docs/PLAN.md](docs/PLAN.md) | 方向、取舍、技术框架、不做什么 |
| [docs/METHOD.md](docs/METHOD.md) | 每晚一小时怎么带、怎么纠错、怎么加新话题 |
| [docs/FILMS.md](docs/FILMS.md) | 课堂默片的来源、取材位置和暂停点 |
| [docs/MOTION.md](docs/MOTION.md) | 九项动效截图、收工录屏与降速验收 |
| [docs/DEPLOY.md](docs/DEPLOY.md) | 部署到 Cloudflare |
| [AGENTS.md](AGENTS.md) | 给 AI 开发者的规则：目标、权限、流程、约定 |

## 隐私

这个仓库是公开的。学员的真实姓名、公司、错句，以及客户名、料号、不良率，都不要写进仓库。错句保存在登录后可见的数据库中，私有备份也可能含有之前的文字。录音只存私有桶。记工作中的错句时，也把客户和产品信息换掉。
