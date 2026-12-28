# 当前状态

更新时间为 2026 年 12 月 28 日（越南时间）。

**阶段 1 至 5 和收尾已完成。课后改进做到 5.27，开课时间为晚上六点半。** [打开网站](https://chinese.alanzhu.dev) · [教练查看最近更新](https://chinese.alanzhu.dev/updates) · [上线总结和验收](REPORT.md)

**下一步**　教练需要加人时可直接用[学员管理](https://chinese.alanzhu.dev/students)，不必再配置部署密钥。阶段 1 至 5 和收尾没有待开发项。越南语只做了[试课规划](VIETNAMESE-PLAN.md)，等负责人明确说开始。阶段 6 未开始。

## 5.27 登录后从指引直达学员管理

- **开课前**　刚登录就能点「新手指引」里的「学员管理」，留在当前标签页。普通登录不会再被当成正在共享的课堂。学员可以从指引直接去跟读，看不到名单入口。
- **上课时**　指引里的快捷入口仍另开标签页，保留黑板和输入。查看其他学员前请先暂停屏幕共享。离开名单直接收起旧画面，防止名单和下一页短暂重叠。打开指引前只填了一部分登录信息也能保留。
- **试课**　用本地的虚构教练和两个手机窗口演练新学员首次登录、越南语指引和复习入口、原学员从口令改用账号。用新账号登录后原学员八张学习表逐项一致，新学员从空记录开始。Chromium 的连续演练一度触发每分钟 10 次登录限制。保留限制，在下个时间窗通过。WebKit 和 Firefox 也通过。线上没有创建学员或替原学员改登录方式。
- **验证**　新加的教练、学员指引测试各在修复前复现一次新开标签页的问题。切页时的检查还复现了名单留在画面里的问题。调整后，Chromium 常规和减少动效、WebKit 各通过四项首次登录与切页测试。生产构建在 390 和 1280 像素下分别核对两种动效设置，离开名单不再生成单独的名单画面。`npm run check` 通过 566 项应用与接口、55 项脚本测试。构建演练通过，首屏 gzip 125.34 KB。
- **界面**　使用虚构资料在 Chromium、WebKit 和 Firefox 核对 320 至 1360 像素的明、暗色和中英越三语，共 108 个页面状态。18 次 axe-core 检查未报告违规。[教练指引](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/1280-coach-guide.png) · [学员管理](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/1280-coach-list.png) · [手机深色](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/390-coach-list.png) · [越南语学员指引](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/390-learner-guide.png) · [直达跟读](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/390-learner-shadow.png) · [最近更新](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/78151eed399fbd9b81403e97e2f659cc42d8b06dc155e795c42ee1608272c647/5.27/1280-coach-update.png)

## 5.26 教练管理学员

- **加人**　教练照旧用口令登录，留空「学员账号」。在[学员管理](https://chinese.alanzhu.dev/students)里点「添加学员」，填写显示名、学员账号、密码和确认密码，保存后私下发给这位学员。新账号独立计进度，默认关闭按量计费的 AI 短建议。原学员继续使用旧口令，除非教练明确改用账号。改账号、重设密码、停用和恢复会使旧登录失效，记录保留。[账号与回退说明](DEPLOY.md)
- **选人**　先暂停共享屏幕。选「进入课堂」回到这位学员的「今晚」，核对名字后再开聊。「学习进度」查看这位学员的成长、复习和历史反馈。选择只对当前标签页生效。上课时名字显示在「记错句」栏，打开名单前先提醒暂停共享。新手指引和快捷入口已补齐中英越三语。
- **数据**　迁移 0010 移除四个旧的全站唯一索引，沿用 0009 按学员建立的唯一索引。账号只保存加盐的密码校验值。名单、课堂快照和下载不含密码或校验值。三个月的模拟数据在两次升级后原八表导出逐项一致。发布时用教练身份做只读检查，不在正式库建测试账号。
- **核对**　本地 `npm run check` 通过 566 项应用与接口、51 项脚本测试。`npx cf deploy --dry-run` 和体积检查通过。早期的学员栏挤走小屏黑板下的换题键，电脑点击也会滚动。改放到课堂记错句栏后，Chromium、WebKit 各通过 30 项课堂、键盘和学员管理测试。长名单检索与多人编辑冲突另在两种浏览器验证。用虚构资料看了 320 至 1360 像素的三语页面，Chromium 50 个、WebKit 70 个画面未见横向溢出，35 次 axe-core 检查未报告违规。
- **性能**　一次本地四倍降速测试在 390 像素出现一个 87 毫秒长任务，保留原门槛连续复测三轮，手机和桌面均无长任务或布局偏移。慢网手机三种身份的首次交互最迟 2.07 秒完成，千场模拟课的首页在 0.48 秒内打开。发布结果见[主分支 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain)和[线上版本](https://chinese.alanzhu.dev/api/health)。
- **上线**　[#62](https://github.com/alanxiaofeifei/Chinese_learning/pull/62) 合并后，[主分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52234375921)的 Chromium、减少动效和 WebKit 各通过 162 项。首次发布已核对私有备份。相邻请求分别到达新版和 5.25，旧版没有学员检查接口，返回 404 后触发代码回退。对同一提交 `2a761af` 重跑失败的发布任务，版本、数据库、教练登录、学员账号和 AI 配置均通过。核对了正式站点首页、三语登录、访客不可访问名单。用正式静态文件和本机虚构资料确认「最近更新」、添加入口与学习进度，未在正式库试建账号。
- **发布检查改进**　为避免把旧版本的成功响应或 404 当成新版结果，每步核对实际响应的提交号。只重试遇到旧版本的那一步，保留回退和全部原有校验。用相邻请求命中不同版本的模拟情景先复现，再验证修复。本地 `npm run check` 通过 566 项应用与接口、55 项脚本测试，构建演练和首屏体积检查通过。
- [发布修正 #63](https://github.com/alanxiaofeifei/Chinese_learning/pull/63) 合并后的[主分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52239284422)三轮各通过 162 项。正式发布遇到一次旧版响应，等待同步后教练登录、学员就绪和 AI 配置全部通过。随后核对首页、健康检查、访客状态、名单和学员就绪接口，返回版本均为 `7c11381`。访客的三个受限请求都返回 401。
- 本地虚构数据截图包括[教练入口](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/1280-class.png)、[电脑名单](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/1280-list.png)、[添加学员](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/1280-add.png)、[上课](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/1280-live.png)、[成长](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/1280-growth.png)、[深色手机](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/390-list.png)、[共享提醒](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/390-shield.png)和[新手指引](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/1384020a60113be6111c72d7ab97c2d349cb7924643ba3a918d8a8fc80a0b196/5.26/320-guide.png)。

## 5.25 先分开每位学员的记录

- [主分支 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52229852476) 通过，三轮浏览器检查各 158 项。发布时已核对私有 R2 备份、数据库结构与教练登录。随后用手机宽度访问首页，确认可交互，版本 `eb1929f` 与健康检查一致。
- 迁移 0009 新增学员表、课堂归属和索引。原有记录按默认归属读取，不回填，不改原口令。先保留单课堂的唯一索引，尚未开放新建账号。
- 登录后由服务端确认学员归属。课堂、板书、错句、目标句、复习与撤销、待改、校对、录音、跟读课文及教练导出逐项区分。录音空间上限仍由全站共用。导出 JSON 保留 v6 八张学习表，整库周备份另含账号表。详见 [发布与备份](DEPLOY.md)。
- 用两间虚构课堂核对板书、评分、撤销、录音目录、导出和恢复。本地 `npm run check` 通过 560 项应用与接口、49 项脚本测试，构建演练通过。没有使用真实记录。5.26 开放后回退代码最低到本版，不能退到会混读多位学员的 5.24。
- 首轮 WebKit 在「再看 24 句」遇到拼音延迟加载，复现按下与抬起之间按钮移位。给错句预留行高，补验 24 条注音，保留翻页 24→48 的断言。WebKit 连跑 8 次通过。手动延迟字典到按下后才送达，[深色手机](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/e7dcccccd6b8d2c2828221a566224fe201c2821075bc3e3c6e76031ce8ced276/5.25/390-search.png)和[电脑](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/e7dcccccd6b8d2c2828221a566224fe201c2821075bc3e3c6e76031ce8ced276/5.25/1280-search.png)都能接着翻。

## 全站教材 AI 校对（5.24）

- **性质说明**：本次为 **AI 校对**，不是真人母语专家签审。校对范围覆盖 12 层 60 课、340 句目标句、180 个看图题、120 张口语卡、16 道真人听辨、8 篇 50 句跟读及 8 道菜图菜单。**未在无扬声器环境进行 MP3/MP4 人耳审听。**
- **数据保护与内容统计**：完整保留全部话题 `id`、数组顺序、`phrases[].zh`、`transcript.zh`、跟读时间戳及原字段 `unreviewed: true`。共修改 `content/` 下 11 个文件、27 行内容（ZH 1 / EN 4 / VI 22 / TW 0），涉及 12 个话题、2 篇听辨（`pause`、`sale`）与 1 段跟读（`hotpot`）。唯一中文改动为 `polite-words` 看图问题中的「这顿咖啡」→「这杯咖啡」；英文统一美式拼写与标点；越南语修正不明确性别处为 `anh/chị` 或 `anh chị` 并理顺少数问句/祝福语。图片核验 `festivals.webp` 后保留 `bà` 原译。
- **拼音规则**：`src/pinyin.ts` 新增 52 条 `customPinyin` 词组修正、`DEI_PHRASES` 新增 `"得等到"`、`isErhua` 豁免 `化` / `「儿」`，并在 `annotate()` 中加入带上下文的精准规则：`单数「一」` 与 `第二位数“一` 读 `shǔ`（避免误注「单数和复数」「密码第二位数」等一般用法），`“呗”` 读 `bei`，`「了」` 读 `le`。
- **AI 校对与教练确认分离**：新增 `content/aiProofread.ts` 记录 60 课 AI 校对清单，不改动线上 `topic_checks`。`needsCheck` 判定顺序为：已真人确认 → 有新待改反馈时重新提醒 → 已 AI 校对时撤下默认「还没校对」提示 → 未来新增话题默认仍显示「还没校对」。教练端仍保留待改计数与确认按钮，学员端不显示确认入口。
- **验证结果**：`npm run check` 全绿（Vitest 21 个文件 558 项、脚本测试 47 项）。`npm run build && node scripts/size.mjs` 首屏脚本 gzip **123.75 KB**（≤ 130 KB）。Playwright 回归 `proofread.spec.ts`、`floors.spec.ts`、`updates.spec.ts` 共 **13 passed**。

## 5.23 吃什么，怎么和客户聊

- [十二楼](https://chinese.alanzhu.dev/topics#floor-12)加了五课。早餐摊买包子、广式早茶、看菜点菜、请客户吃重庆火锅、在西安赶高铁前选小吃。每课四个开场、三个追问、六句目标句、两组改说法、一条口语作业、两张口语卡和三道看图题。全站共 60 课，生活 36 课、工作 24 课。[一轮五分钟](FOOD.md)
- 到[八大菜系](https://chinese.alanzhu.dev/topics/eight-cuisines#cuisine-menu)打开图菜单，点图片看菜名、口味和接话示例。开「看图猜菜」可以先藏答案。课上原页展开，关掉还在当前题，保留黑板、题号和键盘焦点。菜名与问答支持拼音、英译、越译和逐句标记。
- 跟读新增[中餐采访](https://chinese.alanzhu.dev/shadow/cuisine)和[西安肉夹馍](https://chinese.alanzhu.dev/shadow/roujiamo)共 11 句，现有八篇 50 句，餐饮四篇 28 句。预习时从「原声跟读」挑采访，录本课的问句和目标句用「跟读本课」。练完可回到本课。[来源和许可](SHADOW.md)
- 新手指引和功能目录可直达「影子跟读」「聊中国菜」「八大菜系」。在餐饮课内可跟着高亮操作，三种语言能搜。课堂或登录框填了口令时，快捷入口用新标签打开。
- [手机包子摊](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-steamed-buns.png) · [广式早茶](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-tea-house.png) · [三语楼层](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/1320all-floor.png) · [手机图菜单](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-menu.png) · [电脑图菜单](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/1320all-menu.png) · [接话示例](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/1320all-reply.png) · [快捷入口](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-guide.png) · [菜单演示](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-walk.png) · [原声引导](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-walk-voice.png) · [跟读肉夹馍](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5b1f687d610347259661fe50ea8648e1ba9db763efc9cadf6cd85304e939917d/5.23/390vi-roujiamo.png)。
- 对照 5.22 逐条复核原 55 课、图说、口语卡、听力对应和 2,140 行注音。以 109 堂虚构课对比星星、解锁、徽章与推荐，结果一致。原课全部完成后接着从早餐摊学。无数据库改动。
- 本地 `npm run check` 通过 499 项应用和接口、47 项脚本测试。生产构建演练通过。Chromium 相关回归 71 项、WebKit 25 项通过。补上西安原声与返回入口后，减少动效下再跑 22 项，WebKit 再跑 4 项均通过。用虚构身份核对 320、360、375、390、1320 像素，覆盖深浅色和三语选项。慢网手机首页首次切换语言最慢 2.17 秒，模拟千场课首页最慢 0.86 秒。手机和电脑的收工动效无长任务、无布局偏移。
- 在生产构建按顺序播完八篇 50 句。导入挑自火锅、麻婆豆腐和肉夹馍的八句 TXT，按标点和换行两种模式均匹配全八句。手机布局下从第一句播到最后一句，顺序和来源一致。
- 用本地模拟库在教练电脑和学员手机窗口连续开完五堂课。第三课开图菜单再关掉，双方继续看第二题。前三课完成后解锁闯关。五课收工后，从学员「这周」选今天逐堂核对板书、反馈和带走的句子。翻卡后复习间隔和分数保持不变，未调用 AI。

## 中文影子跟读（5.22 上线时）

- [点一句试试](https://chinese.alanzhu.dev/shadow)。共六篇、39 句真人原声，含重庆火锅和麻婆豆腐。选三遍或循环，调到 0.6–1.25 倍，留 0–5 秒模仿，或全文连读。播放中突出正在听的句子，显示轮次和留白倒计时。[原片、许可和剪辑说明](SHADOW.md)
- 登录后能粘贴课文或选 TXT，自动分句后可手调。匹配原声或添加获准分享的真人示范，可逐句录、选文件或给整段打断点。试听后点保存，另一方就能回听。只为缺音的行补录，不合成。预习的问句、目标句和「跟读本课」共用录音。
- 迁移 0008 只加课文表，旧库数据和进度不变。导出升到 v6，v1–v5 仍可恢复。内容仅登录后按篇加载，音频在私有桶里。整篇可由导入者在各自移除录音后删除。
- 新手指引和「查找功能」有快捷入口。跟读页可看聚光演示，哪怕上次选了循环，也只试播一句。[手机深色](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/93abeb00934a521f35ba059c36cbaa47d583a645b4c5ba72a817cad1c9563a8a/5.22/mobile.png)、[换课文](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/93abeb00934a521f35ba059c36cbaa47d583a645b4c5ba72a817cad1c9563a8a/5.22/shelf.png)、[导入](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/93abeb00934a521f35ba059c36cbaa47d583a645b4c5ba72a817cad1c9563a8a/5.22/import.png)、[电脑三语](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/93abeb00934a521f35ba059c36cbaa47d583a645b4c5ba72a817cad1c9563a8a/5.22/desktop.png)、[越南语指引](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/93abeb00934a521f35ba059c36cbaa47d583a645b4c5ba72a817cad1c9563a8a/5.22/guide.png)。
- 本地 `npm run check` 通过 450 项应用及接口测试、46 项脚本测试。首屏脚本 gzip 127.31 KB。对生产构建按序完整播放六篇 39 句。Chromium 通过 62 项相关回归。WebKit 复测六项跟读与双端录音，按每句完整播放结束核实次数。用本地虚构课堂检查 320 至 1360 像素的三语、深浅色和操作提示。
- [首轮 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52131408664) 在小屏三语课堂中发现新增跟读入口使菜单换行，挡住换题按钮。已把课堂菜单排为一行，并预载月度题和内置跟读的拼音，避免注音晚到时把录音按钮挤走。保留原视口断言，新增同排和拼音检查。两种浏览器各复测 5 项通过。[320 像素课堂](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/362e76929b1225f1a4777023c126580c307032942cb94361fd78ca847e6f3057/5.22/board.png) · [带待改入口](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/362e76929b1225f1a4777023c126580c307032942cb94361fd78ca847e6f3057/5.22/board375.png)。
- [第二轮 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52133194012) 的 WebKit 和常规 Chromium 各通过 151 项，减少动效时从最近更新跳到楼层后按回车有一次没进预习。复现布局效果重跑把键盘焦点从链接抢回楼层的问题，同一次导航只定位一次。新增立即移焦后直接按回车的测试，修复前失败，修复后减少动效下 8 项通过。
- [5.22 合并 #58](https://github.com/alanxiaofeifei/Chinese_learning/pull/58) 后，主分支 `6f13e5a` 的[发布检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52137222645)通过。WebKit、Chromium 和减少动效各通过 152 项。发布前核对私有 R2 备份，发布后数据库、教练只读登录与 AI 配置通过。首轮外部访问在等待登录按钮时超时一次。同一版本立即复测，通过首页、两种宽度刷新、越南语入口与跟读指引。从正式站点按顺序完整播放六篇 39 句，逐一核对结束事件和文件名。登录角色界面使用本地虚构数据验证，未写入线上课堂。
- 开发前已核对上一版 5.21 合并提交 `b5842cd` 的[发布检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52072215708)通过。

## 听清再确认

- 在[十一楼](https://chinese.alanzhu.dev/topics#floor-11)挑一堂课，先点“听真人说”。听完回到同一页，展开“听教练说，选一句”。教练任选一句说，学员先接话，再选听到的那句。可以对照两种说法，不评分、不发给 AI。开拼音看常见听感，开 EN 或 VI 看对应译文。
- [画室门口](https://chinese.alanzhu.dev/topics/lobby-greeting)区分“很好”和“很忙”的第一个音。[咖啡店](https://chinese.alanzhu.dev/topics/cafe-here)听“这儿”和“女儿”各有几拍。[订花](https://chinese.alanzhu.dev/topics/flower-count)确认“七八枝”和“七十八枝”。[视频会](https://chinese.alanzhu.dev/topics/broken-call)练“听得见”和“听不见”。本层聊完三个不同的普通话题，解锁[客户电话](https://chinese.alanzhu.dev/topics/boss-confirm-shipment)，练“周五发”和“周五到”，随时可以预习。
- 五幅新图、十五处看图问答、三十句目标句、十张口语卡。每堂课配一段 5.19 的真人原声，引出课堂讨论。客户情景由两个人演，示范接话是另写的。见[发音依据、原片时间和许可](LISTENING.md)。新课还等母语者校对，两人都可以点“这句不对”。
- 旧课仍用原编号和目标句。用 99 堂虚构课逐次对比前十层的星星、徽章、解锁和推荐。原来 50 个话题全部聊完时会接着推荐十一楼。旧内容的 1,914 条不同文本中修正 13 条的注音，涉及“听听”“试试”“差不多”“听不懂”“没收到”。没迁移数据库，也不更改学习记录。
- 修正小屏选完看不到提示、楼层跳转读屏名称与显示文字不一致，以及教练记录错句时选中分类的文字被内层底色盖住的问题。
- 本地 `npm run check` 通过 434 项应用和接口测试、44 项脚本测试。首屏脚本 gzip 126.85 KB。Chromium 和 WebKit 各通过 52 项相关测试。调整选中后的滚动和分类底色后，又用 Chromium、WebKit 和 Firefox 分别核对 14 项课堂、系统按钮与按日期复习测试。
- 用虚构记录检查访客、教练和学员的预习与课堂，覆盖宽 320 至 1440、放大字体、深浅色和各种译文组合，共核对 1,071 个操作后的页面状态。8 个纠错分类中英越的选中底色与字色在浅、深色下的对比度至少为 8.4 比 1。[手机先听再接话](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/7bfbb2a21da8e1cd3d949224ae746ce6c19afd486478a3e7699656b6b0fb3e64/5.21/hello.png) · [教练共享的通话练习](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/7bfbb2a21da8e1cd3d949224ae746ce6c19afd486478a3e7699656b6b0fb3e64/5.21/meeting.png) · [三语手机纠错](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/7bfbb2a21da8e1cd3d949224ae746ce6c19afd486478a3e7699656b6b0fb3e64/5.21/categories.png) · [全部截图](https://github.com/alanxiaofeifei/Chinese_learning/tree/7bfbb2a21da8e1cd3d949224ae746ce6c19afd486478a3e7699656b6b0fb3e64/5.21)
- [#57](https://github.com/alanxiaofeifei/Chinese_learning/pull/57) 的[首轮检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52069181967)三种配置各通过 143 项。另用 Firefox 试课时，发现有些输入法先结束组词再发送最后一次输入事件，重绘时会把刚选定的字清掉。现在普通黑板和放大黑板都先取选定后的全文。确认前不会发出半截拼音，取消选词不重复提交。
- 用本地模拟库开教练和手机学员两个窗口，从十一楼开始连续走完五堂课，收工后从“这周”逐堂看板书和反馈，翻完五张目标句。Chromium、WebKit、Firefox 三种浏览器都通过。指定日期链接能在登录后回到这一天。核对了记录和请求，加练没有改动评分或课堂数据。
- Chromium 和 WebKit 各通过 9 项黑板、键盘和完整课堂回归。额外用 Playwright 的 Firefox 测试时，从表单末尾只按 Tab 循环到页首的用例没通过。没有脚本的普通 HTML 表单也会回到最后一个输入框。返回上一步用 Shift+Tab，配合 Tab 可以走完整堂课。没有改站点的 Tab 行为或原来的键盘测试。

## 按日期复习

- [#56](https://github.com/alanxiaofeifei/Chinese_learning/pull/56) 的[复查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52064961885)和[主分支发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52065960870)通过。Chromium 常规、减少动态效果和 WebKit 各通过 130 项。正式站版本 `28a471b`，数据库、教练只读登录和 AI 配置正常。主分支慢网三种身份最迟 1.635 秒完成首次语言切换。
- 用正式站页面接虚构课堂操作日期，不读写真实记录。移动 WebKit 用越南语核对周日、周一跨周补练，设备换成美国西海岸时区仍按越南当地日期归档。Chromium 核对教练和学员的翻月、重载、展开板书及反馈和返回今日复习。
- 5.20 优先处理课堂反馈。在[今晚](https://chinese.alanzhu.dev/)点“这周”任一天，或者在[错句本](https://chinese.alanzhu.dev/mistakes#review-dates)点“按日期复习”。学员的“复习”也有同一个日历。能翻月、直接选有资料的月份、点最近三个日期。选中日期后用“更早”“更晚”跳过空白日。
- 同一天的多堂课分别列出，展开看板书和反馈，点图回顾整堂课。未评分、已练过、已经掌握、又犯和带走的目标句都可选句翻卡。跨零点跟随上课日期，课外记录按当地日期。重复选择的目标句每次上课都能找到，一天里同一张卡只出现一次。
- 加练不设次数限制，没有评分请求。沿用已有库里的原到期日，补评后原来那天也能找到。非常早的评分没有原到期日就不推算。无数据库迁移，不改现有学习记录、复习间隔或星星。最后一张下面点“接着练”就能换到下一天。见[练法](METHOD.md#按日期补练)。
- 本地 `npm run check` 通过 385 项应用与接口测试和 44 项脚本测试，首屏脚本 gzip 124.68 KB。Chromium 和 WebKit 各通过 51 项相关测试。增加“接着练”后，两者及 Firefox 各重跑 4 项日期测试通过。
- 用虚构记录对照 89 天的 44 堂课和 852 次卡片归档，两种身份都能逐日找到。核对包括深色、大字、长原话和同日两课的 169 个布局状态，修复窄屏旧句溢出、读屏标签和开发模式重复读取板书。见[本周](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/ee47b1d822babf3f01739db0e63a2152e037a789ece8cdf03e0d64d426082d44/5.20/week.png)、[选日期](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/ee47b1d822babf3f01739db0e63a2152e037a789ece8cdf03e0d64d426082d44/5.20/calendar.png)、[接着练](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/ee47b1d822babf3f01739db0e63a2152e037a789ece8cdf03e0d64d426082d44/5.20/next.png)、[错句和黑板](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/ee47b1d822babf3f01739db0e63a2152e037a789ece8cdf03e0d64d426082d44/5.20/board.png)。
- [首轮检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52063409458)发现小屏三语课堂的保存状态换行过多，挤到下方换题按钮。在 320 × 670 的 WebKit 用宽字体复现，让保存状态单独占一行。保留原完整可见断言，增加宽字距和放大按钮断言。Chromium 与 WebKit 各重跑 16 项相关检查通过。见[三语小屏](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/d603b24bc9e711f2ef550d57e1259751efb431058ad2f4c71681d79a8e394d9f/5.20/compact.png)。

## 听真人说

- [#55](https://github.com/alanxiaofeifei/Chinese_learning/pull/55) 合并后[检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/52059464939)通过。三个浏览器配置各 126 项通过，线上版本 `a3d56c5`、数据库和教练只读登录正常。移动 WebKit 从正式站逐段播完 17 段原声。另用正式站静态文件和虚构课堂核对三种身份的听辨、慢放、对照和关窗返回，没有读取学习记录。
- 5.19 在[话题](https://chinese.alanzhu.dev/topics)、复习页、每课预习和第二步开聊都能打开。课内自动选一题，关闭后回到原题。先听后看，可慢放、选答案、看原话、自己接话再对照示例。可从[你好](https://chinese.alanzhu.dev/listening/hello)、[七八件](https://chinese.alanzhu.dev/listening/days)或[记者和导演说同一件事](https://chinese.alanzhu.dev/listening/fire)开始。
- 四组共 16 题。中国新闻社的街访、运动员和导演采访等共 16 段视频，另有一条词典录音。全是实录。教练可核对[素材、许可、时间点和练法](LISTENING.md)。点播放才取本站文件。无新服务，无 AI 请求，无录音或写库，不改进度、星星和现有课的内容。
- 逐段核听后修剪了开头带入的前一音，按实录保留了约数、语气词、重复和停顿。修正“得来两次”“接触不到”“收到通知了”等注音。增加 17 条 WebVTT 字幕、四种播放格式和音高示意，按录音测得的数值绘制“你好”。
- 本地 `npm run check` 通过 379 项应用与接口测试及 44 项脚本测试。Chromium 分别完整播放 Ogg 和 MP4、MP3 和 WebM 两组各 17 段，移动 WebKit 按默认格式完整播放 17 段。Firefox 通过四项听力回归，Chromium 和 WebKit 各通过 39 项听力、预习、指引和介绍片等相关测试。音频视频只取当前格式，最大文件约 516 KB。
- 核对 320 至 1280 像素下 224 个作答前后页面状态，含大字、深色和预习弹窗。修复手机选题截断、来源链接过小和窄屏视频越界。三种身份在播放页均走完六步指引并保留原题。见[实测音高](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5260490a7b0e962d4b6a851f2c985d736442bd84065930b3f936b43caccfd17d/5.19/pitch.png)、[对照采访](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5260490a7b0e962d4b6a851f2c985d736442bd84065930b3f936b43caccfd17d/5.19/contrast.png)、[手机听数量](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/5260490a7b0e962d4b6a851f2c985d736442bd84065930b3f936b43caccfd17d/5.19/qty.png)。
- 前一版 [5.18 的修复发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51981677075) 已通过，开发前再次核对线上版本为 `dc9f4e9`，数据库正常。

## 三语首页介绍片

- 5.18 在[登录页](https://chinese.alanzhu.dev/)点封面或在欢迎弹窗里点播放。跟着一只巨猫找「学习」，在黑板上认“真假难辨”，再到「复习」看订正、问 AI，到「成长」听录音。教练已登录时直接在[最近更新](https://chinese.alanzhu.dev/updates)展开「看首页介绍片」，可以单独换语言，点「聊聊片中的猫」进入[原课](https://chinese.alanzhu.dev/topics/ai-photo)。
- 登录页右上角选中文、English 或 Tiếng Việt，始终只显示一个播放器，换语言后仍能接着听同一句。点击后才加载相应格式。点书本看九段对白，选一句重听。进指引、点口令框或离开页面会暂停。手机如限制有声播放，再点一次播放即可。加载失败可以读对白或重试。
- 声音来自负责人提供的三段 Google AI Studio 对白。英语和越南语里的“真假难辨”沿用中文版的普通话发音。三版各有 21 段画面字幕和对应的 WebVTT 字幕，分别约 43、44、39 秒。用原有插图和虚构对话演示，仓库只放压缩好的网页影片及字幕，未上传原始录音。无新服务、无数据库改动，不发送练习或 AI 请求。
- 本地 `npm run check` 通过 367 项应用与接口测试及 42 项脚本测试。核对宽 320 至 1340 像素的 99 个封面、播放器和对白布局，含横屏、全屏、深色和大字。四个代表性画面通过 axe-core 自动检查。三版在 Chromium 逐一完整播放，检测到声音和各 21 段字幕，时长与文件一致。
- Chromium 通过 18 项、WebKit 通过 17 项针对性浏览器检查，含新手指引、逐句重听、切换、停音、断网和重试。WebKit 跳转后有一次延迟播放，现按最后一次操作处理跳转和播放事件。
- 本地模拟千场数据首次交互用时 270 至 322 毫秒。CPU 四倍降速时，慢网访客有一次 4.77 秒，电脑收工动效出现 142 和 149 毫秒长任务。用相同工具交替记录新旧版，访客关闭弹窗再切语言，新版为 3.48 和 2.41 秒，旧版为 3.24 和 2.91 秒。两版都只取一次相同的封面图，播放前没有影片或播放器请求。
- 模拟已打开的页面遇到换版，发现「查找功能」模块加载失败时嵌套两层弹窗，挡住 ×。现只替换弹窗内容。新增回归先重现两层，修复后 Chromium 和 WebKit 各通过一项，分别检查目录及跟随指引失效时可单独关闭。宽 360 和 1180 像素下用构建产物模拟手动换版，语言和不提醒的选择保留，拦截统计脚本不再提示。仍停留在 5.17 的旧标签页若遇到此情况，可按 Esc 关闭再手动刷新。
- 用空记录和演示记录分别走完学员 13 步、教练 7 步及更新页预览，未提交数据。移动 WebKit 完整播放越南语版，跳到中文和英文的最后一句播放到结尾。Chromium 另用备用 WebM 完整播放三版，每版都收到 21 段字幕。
- 修复弹窗后本机慢网访客首页在 2.228 秒显示，关弹窗并切换语言共 3.053 秒。收工动画电脑没有长任务，手机出现一次 142 毫秒长任务，均无布局偏移。千场数据首次交互 279 至 289 毫秒。没有放宽检查条件。[介绍片首轮 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51975993396) 三种身份在 1.400 至 1.522 秒完成首次操作，收工动画无长任务和布局偏移。Chromium 常规、减少动效和 WebKit 各通过 121 项。新加的弹窗回归随其余检查一起重跑。[#53](https://github.com/alanxiaofeifei/Chinese_learning/pull/53) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

- [介绍片分支最终检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51977192137) 中 Chromium 常规、减少动效、WebKit 各通过 122 项，慢网手机首次操作用时 1.452 至 1.633 秒。合并 `3803455` 后，[主分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51978413504) 在越南午夜前建好减少动效的测试库，跨日才进课堂。隔离库到期卡从 3 张变成 54 张，学员复习一张后剩 53 张，原断言要求剩 2 张。发布按预期停止，已确认当时网站仍正常运行 5.17。
- [跨日修复和发布验收](https://github.com/alanxiaofeifei/Chinese_learning/pull/54) 只调整 Playwright 隔离库，把其余到期卡留到后天。没有调整线上到期间隔、普通演示库或课堂断言。新增越南午夜、跨年和闰日前后的回归。让隔离库在 12 月 26 日 23:59:59 建库，27 日用减少动效模式走完手机复习、教练四步和课后回顾。学员练完后剩 2 张，教练练完后为 0。修复后本地 `npm run check` 通过 367 项应用与接口测试及 43 项脚本测试。
- 空记录和演示记录分别核对 45 个「最近更新」入口。另查 112 个课内页面状态和 132 次键盘操作中的控件名称。用 5.17 和 5.18 构建产物模拟手机和电脑两种身份在断网后换版，题号、草稿和显示设置均保留。

## 跟着点一遍

- [#52](https://github.com/alanxiaofeifei/Chinese_learning/pull/52) 已合并。[分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51972667824)和[主分支检查与发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51973878131)中，Chromium、减少动效及 WebKit 各通过 113 项。主分支模拟三种身份慢网加载、关弹窗并切换语言共 1.40 至 1.53 秒，千场数据首次切换用时 98 至 116 毫秒。已核对线上版本 `130a037`、数据库、教练只读登录和 AI 配置。手机尺寸走完 8 步访客指引，重开查功能、切三语、从 50 个话题进入公开预习，19 个脚本和样式文件名与本地发布构建一致。

- 5.17 打开网站或换身份会弹出指引，点 × 或按 Esc 只关这次，勾选“下次不再提醒”后在这台设备的当前浏览器记住。访客、教练、学员各记各的。随时从顶部黄色[新手指引](https://chinese.alanzhu.dev/#guide)重开，取消勾选可恢复提醒。登录页三语跟着右上角，课内指引可单独选语言。
- 先看布局，再点高亮的真实入口。访客从话题试一张图。学员从“学习”到“复习”翻示例卡、找板书、看“成长”。教练从备课卡进入不保存的试带黑板。输过口令、正在上课或复习时留在当前页。指引本身不登录、开课、评分、录音、发 AI 请求或保存练习。查找功能可以用任意一种语言搜索，越南语可不输入声调。
- 本地 `npm run check` 通过 367 项应用和接口测试及 39 项脚本测试。首屏脚本 gzip 123.14 KB。Chromium 和 WebKit 分别通过 9 项针对性检查。千场数据切换和收工动画在独立复测中通过。慢网计时包含关掉弹窗再切语言的两次点按。本机增加触控提示、减少小屏遮罩动画并对照两个 Chromium 后仍有超过 3 秒的情况，保留原限制，以同配置 CI 实测并继续复核。
- 首次 WebKit CI 里有一回提交口令后没有看到学员欢迎窗。用演示页面复现了关闭指引后刚点进口令框、焦点又跳回页头的问题。改为在关闭时同步归还焦点，新增连续两帧的输入检查，同时核对模拟登录请求确实发出。
- 本地检查了三种身份、横竖屏、明暗色和放大字体，宽 320 至 1240 像素，共 132 处弹窗、聚光和示例布局。横屏靠近页尾时留出临时滚动空间，避免盖住输入框。指引内的操作支持键盘，减少动效时直接切换。[合并记录](https://github.com/alanxiaofeifei/Chinese_learning/pulls?q=is%3Apr+5.17+in%3Atitle) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

## 学习、复习和三语界面

- [#51](https://github.com/alanxiaofeifei/Chinese_learning/pull/51) 已合并。[分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51966804966)和[主分支检查与发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51967867258)中，Chromium、减少动效及 WebKit 各通过 103 项。主分支慢网三种身份在 1.31 至 1.46 秒内切换语言，千场数据首次切换耗时 83 至 104 毫秒。已核对线上版本 `2e28823`、数据库、教练只读登录和 AI 配置。浏览器打开公开网站，切换三种登录语言、开关英文并进入 50 个话题中的一课，12 个静态文件与本地发布构建一致。
- 5.16 学员打开[首页](https://chinese.alanzhu.dev/)就能从蓝色入口[学习](https://chinese.alanzhu.dev/topics)、从绿色入口[复习](https://chinese.alanzhu.dev/mistakes)。复习旁的数字是当前要练的句数，教练开场后“进入课堂”排在最前。顶部的“今晚”回首页，“成长”能看历史课堂和录音。
- 输口令时，右上角三选一。站名、浏览器标签、介绍和登录框一起换语言，已输入的口令保留在当前表单。选择记在本机。
- 进入学习界面后，英文 EN 和越南语 VI 可分别开关，中文一直保留。导航、操作按钮、表单、备课、试带、黑板、看图、课堂步骤、复习与成长页面都跟着切换。小屏点“带课提示”看说明。课堂里写的内容保持原样，录音授权和用于分享的周报始终提供三语。
- 本地 `npm run check` 通过 364 项应用和接口测试及 39 项脚本测试。用演示账号核对教练和学员的操作。宽 320 至 1240 像素走查 112 个页面组合，含明暗显示，未见横向溢出。针对三语导致的高度增加，重新排过备课卡、课堂黑板和换题按钮。切换首页语言还检查了 18 种语言和宽度组合。WebKit 发现换题滚动、闯关解锁时高度变化和后退停麦问题。为操作按钮和门牌预留空间，后退到不同页内位置也会停麦。本地 WebKit 通过 14 项针对性检查，CI 又复现两个问题。将推荐文字和类别固定按同样的行数排版，直接保存并核对每条麦克风轨道的状态，补测浏览器直接改写地址的情形。没有数据库、口令或学习记录变更。[合并记录](https://github.com/alanxiaofeifei/Chinese_learning/pulls?q=is%3Apr+5.16+in%3Atitle) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

## 换版提示

- 5.15 修复登录页刷新、重开仍提示“有新版本”。用访客身份在旧版公开页面对照，允许 Cloudflare 统计脚本时正常，只拦截该脚本，手机和电脑点两次刷新都重复出现。旧代码把任何脚本和样式下载失败都当作换版。上一轮检查只确认了页面能操作，漏查了这个提示。
- 现在忽略外部统计和无关样式。只有本站入口资源或按需模块失败，才向 `/api/health` 核对页面和服务器的发布号。请求不带登录信息和当前页地址。核实已换版后才提示“有新版本”。主程序或主样式失败时保留独立的三语刷新按钮，网络中断仍可用原页面的重试方式。没有轮询或自动刷新，没有改账号、记录或草稿。
- 本地 `npm run check` 通过 364 项应用和接口测试及 39 项脚本测试。先在旧版重现误报，再验证修复。用打包产物模拟 320、390、790 和 1240 像素下 32 种情况，验证统计脚本被拦、入口脚本或样式缺失、切页时文件失效、离线、版本相同、版本不同及版本查询失败。修复主样式丢失时手机插图过宽的问题。Chromium 通过 21 项登录、换版、黑板及更新页测试，WebKit 通过 17 项登录、换版和更新页测试。用虚构课堂核对手动刷新保留反馈草稿。[修复记录](https://github.com/alanxiaofeifei/Chinese_learning/pulls?q=is%3Apr+5.15+in%3Atitle) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

## 复习教练点出的词

- 5.14 学员从[上次反馈](https://chinese.alanzhu.dev/)、板书或错句答案练口语卡里的词。黑板单独写一行，反馈中用引号标出。歇后语可写上半句。点“换个听众”看怎么向家人、同事等人解释，点“看例句”回到原句。教练可在[试带](https://chinese.alanzhu.dev/#coach-practice)第四步预览。[带聊示例](METHOD.md#让一个词留到课后)
- 之前单写词目，99 个只给同话题句子，另一个匹配到无关的用法。现在 100 个都能找到对应例句和另一个听众的版本。整句里偶然提到一个词不触发，比如“这碗面真香”。已写过的完整示范句不再重复。普通复习继续用原来的地点、时间、量词等例句。只在浏览器里匹配，不会增加复习数，不改进度。选中一句确认提问后才会发送给 AI。
- 模拟师生一起上 AI 辨图课，收工后学员从上次反馈打开板书，依次练“AI 味儿”“真假难辨”“吃谷”和“外甥打灯笼——照旧”。复查数据库，新增一场课和一句带走句，原来的 739 条演示记录逐字段相同。
- 本地 `npm run check` 通过 364 项应用与接口测试和 39 项脚本测试。新词的预设拼音逐字比对完整词典。修正了按钮文字与读屏名称不一致的问题，隐藏一种译文时读屏名称跟着变。三语例句先显示，换说法和提问按钮放在下面。用本地模拟身份走查 56 个明暗界面及 88 个横竖屏、放大字体组合，未见横向溢出。Linux 无障碍接口核对 9 个视图的 138 个控件，都有名称。
- Chromium 通过 17 项复习、口语卡和更新页测试，WebKit 通过 14 项复习、普通例句和提问测试。另逐一选择 100 行板书，核对 200 句的中文、英文、越南语、拼音和听众。题库暂时没加载到时，仍可看板书和普通例句。
- 本地四倍降速后，教练收工动效有时出现长任务，最长一次 321 毫秒。对照 5.13 和 5.14 生成的网页文件，除版本号和文件引用外，教练收工脚本和样式相同。交替实测两个版本，均未下载例句和口语卡脚本。复测手机和电脑分别用时 2.105、2.114 秒，该轮无长任务或布局偏移。按相同标准测慢网，三种身份在 2.026 至 2.716 秒内切换语言生效。保留 CI 原性能检查。[5.14 合并记录](https://github.com/alanxiaofeifei/Chinese_learning/pulls?q=is%3Apr+5.14+in%3Atitle) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)
- [#49](https://github.com/alanxiaofeifei/Chinese_learning/pull/49) 已通过[分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51926007114)和[主分支检查、发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51927116595)，Chromium、减少动效和 WebKit 各通过 94 项。线上版本 `b1d4786`、数据库、只读登录和 AI 配置已核实。逐项验证 50 个话题、150 组看图问答、100 张卡和 20 个短片入口。在线上页面用模拟身份核对 56 个界面及 100 条板书对应的 200 句示例，跨版本保留未提交反馈。本地空库和演示库共核对 412 个界面状态。

## 说给谁听

- 5.13 [地道说法](https://chinese.alanzhu.dev/topics#natural-expressions)可按六类选词。50 课各有两张卡，包括 22 个成语、18 个习语、14 条俗语、11 条歇后语、17 个流行表达和 18 个网络用语。每张都有场景、三语情境、例句、场合说明和换个听众的说法。预习和开聊时只显示本课的两张，关掉回到原题。[带聊方法](METHOD.md#一分钟换个听众)。
- 卡片按需加载。访客可以读，学员和教练可以按句标记。正常翻卡不请求 AI，不保存答案、录音或评分，不计入星星和复习。原有 280 句目标句和记录都保留，数据库结构不变。
- 越南语只写了文档，教练可在“最近更新”打开。包括 12 个当地选题、两段试课对话、称呼、口音和材料更新方法。没有交换登录权限，也没有增加越南语站、数据表或课程入口。
- 本地 `npm run check` 通过 360 项应用与接口测试和 39 项脚本测试。核对“连轴转”“摸不着头脑”“长得”“重做”等读音。收窄“只跟熟人”的规则后，“这只跟那只”仍读 zhī。对比上一版 1,603 条课文、看图问答和短片对白，原有注音没有变化。
- 100 张卡逐一走完 300 个画面，核对插图、三语情境、例句、用法、改说法和校对位置。另查 53 个手机、平板、电脑界面，axe-core 通过。在 320 像素宽、字体 125% 时发现长句让操作栏多出 6 像素，现会收起次要文字，换听众时滚到新例句。复测横竖屏和 100% 至 175% 字号的 120 个画面，未见横向溢出。Linux 读屏接口下 11 个画面的 111 个按钮和链接都有名称。
- 本地临时数据库中，学员标记“换个听众”的越译，教练看到原文、译文和位置，确认后学员侧清单同步。教练也能标记词目拼音，板书、第 2 题和错句都保留。用虚构课堂模拟两种身份、两种屏宽从 5.12 升级，草稿和语言设置保留。空库和演示库各点开 40 个更新入口，焦点和跳转位置正确。
- 首次测收工动效遇到一次 117 毫秒的长任务。按原阈值连续复测三轮，手机和电脑共六次均在 2.112 秒以内，没有长任务和布局偏移。慢网手机三种身份共九次，1.950 至 2.762 秒内切换语言生效。模拟千场课、五千句和三万次复习，教练和学员首页分别用时 902 和 647 毫秒。
- Chromium 和 WebKit 各通过 5 项口语卡测试，覆盖歇后语、分类、切换语言、课堂键盘操作、校对、断网和小屏大字。同时运行多组浏览器时，WebKit 的既有校对用例有一次超时，单独重跑通过。没有改测试时限。后续本机四倍降速复测出现过 50 至 62 毫秒的长任务，用系统浏览器交替测新旧版本时旧版也出现过一次 76 毫秒的长任务。最后一轮按原配置执行三项性能脚本均通过。CI 两轮均无长任务和布局偏移。
- [#48](https://github.com/alanxiaofeifei/Chinese_learning/pull/48) 已通过[分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51922423717)和[主分支检查、发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51923313272)，Chromium、减少动效和 WebKit 各 89 项。线上版本 `72fd6e9`、数据库、只读登录和模型可用性均确认。跨发布模拟课堂保留板书、题号和未提交反馈。访客不能打开教练的更新内容和月度独白。手机首次加载的 12 个脚本和样式文件名与本地构建一致。在线上公开页面逐一检查 50 个话题、150 组看图问答、100 张卡和 20 个短片入口，再用本地模拟身份核对 53 个画面和 300 个口语练习回合。
- 用空库和演示库走查 412 个界面状态。模拟一堂 AI 辨图课，练完两张卡后在手机上收到收工结果和四行板书，演示库原有的 739 条记录未变。另用 710 条演示记录加 50 堂课和 1,800 个口语卡校对标记导出再恢复，七张表逐字段相同，所有标记都能定位。

## 四层新课

- 5.12 从[七楼](https://chinese.alanzhu.dev/topics#floor-7)到[十楼](https://chinese.alanzhu.dev/topics#floor-10)增至 50 个话题，生活 30 个，工作 20 个。新课包括 20 幅场景、60 组看图问答、80 个开场问题、60 个教练追问、120 句目标句、40 组口语替换和 20 个睡前任务。每层聊过三节普通课就能闯关，普通课可直接选。开场、板书、带走句和次日复习照旧。
- 预习和上课时按需展开背景。剪纸、世界杯、欧盟标签和中老铁路附原文。外卖和地铁是模拟情境。十楼可以换成当天的一条消息，练习说清来源、时间、事实和看法。没有订阅服务或自动采集。教练和学员能标记背景译文或拼音问题。新话题保留“还没校对”标记，实际带课后再确认。
- 本地 `npm run check` 通过 315 项应用与接口测试、39 项脚本测试。对照新旧记录，验证徽章、目标句、旧课和待改清单。核对并修正“内行看门道”“种草”“重写”等读音。两种浏览器各通过 19 项预习、课堂和更新页测试。第一次从开发日志发现校对弹窗嵌在段落里的警告，已移到段落外。用虚构课堂检查 320、390、790、1280 像素下的 49 个界面状态，逐一点开 60 组看图问答，axe-core 检查通过，未见横向溢出。
- 最初一轮慢网手机测试教练用时 3.070 秒，单独复测 2.126 秒。去掉首屏预载里重复的汉字和目标句对象后，连续三轮访客、学员、教练各一次共九次均在 1.926 至 2.552 秒内完成。4 倍 CPU 降速下收工不超过 2.105 秒，无长任务或布局偏移。模拟千场记录时教练和学员首页分别在 975 和 681 毫秒内显示。
- [#47](https://github.com/alanxiaofeifei/Chinese_learning/pull/47) [分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51916661459)和[主分支检查、发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51917464494)均通过。Chromium、减少动效和 WebKit 各 84 项。线上核实版本 `49a57ef`、数据库、只读登录和模型可用。旧版模拟课堂跨发布保留了第 2 题、板书和反馈草稿。用虚构数据走查 412 个状态及 39 个更新入口。线上逐一打开 50 个话题、150 组三语图问和 20 个短片入口，另用模拟身份核对 49 个画面，教练的更新页需要登录。[教学说明](METHOD.md#让一张图聊出三种说法)

## 六点半开聊

- [5.11 版本 #46](https://github.com/alanxiaofeifei/Chinese_learning/pull/46) 已[通过主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51896374394)。按新的上课时间统一站名、标签页标题、登录页中英越三语、一周小结和黑板演示。[最近更新](https://chinese.alanzhu.dev/updates)里的“晚上六点半，准时开聊”可以直接回到今晚的话题。只改显示和说明，没有改动课程里的时间例句、账号、学习记录或发布保护时段。
- 站名多一个字后，部分平板上教练的语言开关会单独换行。现在同一行放站名和语言开关，较长的导航排在下一行。用访客、教练和学员身份分别检查 320 至 1440 像素的 45 个宽度，教练也试了有 11 条待改的情况。站名和语言开关保持同一行，页面没有横向滚动。
- `npm run check` 通过 239 项应用和接口测试、39 项脚本测试。Chromium 和 WebKit 各通过 13 项登录、周卡和更新页测试。用虚构数据验证三语显示、教练和学员视图、周卡、更新页和试带跳转，36 个状态无横向溢出，axe-core 检查通过。空库和演示库各点开 38 个更新入口，页面位置和键盘焦点正确。
- 重新录制共享标签页里的板书操作，确认演示视频及封面均使用新站名。移动 WebKit 完整播放 26 秒并正常收起。通过 Linux 读屏接口核对了登录页的三语开课时间、两种身份的周卡和演示的展开、播放、收起。7 个视图中的 251 个控件均有名称。
- [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

## 课堂黑板和课后复习

- [5.10 使用演示和验收 #45](https://github.com/alanxiaofeifei/Chinese_learning/pull/45) 已上线。在[最近更新](https://chinese.alanzhu.dev/updates)的“学员有疑问，选一句问 AI”里展开“看 26 秒演示 · 从板书到复习”，或[直接看录像](https://chinese.alanzhu.dev/guides/blackboard.mp4)。两个身份用的都是虚构内容。只在展开后加载封面，按播放键才下载视频。收起停止播放，文字步骤随时可查。演示停在确认发送之前，没有调用 AI。
- #45 的[合并前检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51892569025)和[正式发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51893331051)通过。三轮浏览器测试各通过 79 项，手机慢网 1.259 至 1.389 秒完成操作。核对线上版本 `7c4f791`、数据库、教练只读登录和模型可见性。三份演示文件与发布包逐字节相同，移动 WebKit 从头播到结尾。复查空库和演示库共 412 个界面状态，另用线上前端和虚构课堂验证 58 个状态。
- 用 Chromium 的标签页共享功能录下本地模拟课。普通板书、放大、追加一行、按 Esc 回原题四个画面在压缩后都能看清。双端通话在测试环境中未建立，实际 Meet 画质待确认。播放器在 320、390、720、1280 像素下检查了入口、封面、播放和断网，共 16 个界面状态，无横向溢出，axe-core 通过。Linux 读屏接口能识别展开按钮、视频和收起后的状态。WebKit 初次缺少本地显示库路径，补上后 10 项复习和更新页测试通过。另用移动 WebKit 完整回放时，发现服务器整段响应会在约 0.17 秒停播，未合并。改成点击播放后读一份文件，在标签页内播放并按需拖动，收起或切页即停止。补测断网重试和拖到学员复习处续播，更新页 7 项通过，整段回放到结尾。
- [5.10 AI 短建议 #44](https://github.com/alanxiaofeifei/Chinese_learning/pull/44) 已上线。[合并前检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51888236252)和[主分支发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51889040499)全部通过。常规、减少动效、WebKit 三轮各通过 77 项。主分支手机慢网在 1.220 至 1.327 秒内完成首页操作。线上核对版本 `97ff16b`、数据库、教练只读登录、密钥启用状态和模型可见性。未发出付费生成请求，余额和实际回复尚未验证。
- 5.10 收尾复查了 404 个界面状态，含空库 188 个和演示库 216 个。覆盖桌面、手机、深浅色，388 次自动无障碍检查和 16 次学员权限检查通过。两种数据下的 37 个更新入口均可用。线上公开预习、30 个话题和 11 份静态资源正常。另用线上前端配合虚构课堂和模拟接口查了 52 个状态，无横向溢出或操作错误，未读写线上学习记录。详见[本轮总结](REPORT.md#黑板和复习的验收)。

- 5.10 在学员的首页反馈、板书、错句答案和旧错句旁加了“问 AI”。默认只显示本地例句，学员可选原句或例句，删去私人信息，选填短问题。只在点“确认发送”后发送当前这一句和问题，返回一条例句和一句提示。三语和拼音开关照常可用。
- 网站不限制 AI 提问次数，每个问题单独按量计费。普通例句、教练试带和评分不调用模型。个人提问不写入站内学习库、浏览器存储、日志或备份。发送范围和提供方数据政策见[部署说明](DEPLOY.md#学员的-ai-短建议)。已有课堂、进度、星星、备份和录音保持原样。
- 5.10 的 `npm run check` 通过 278 项，含 239 个应用、接口测试和 39 个脚本测试。首屏脚本压缩后 111.32 KB。“问 AI”弹窗脚本 3.07 KB，打开时才加载。用模拟标记检查，构建产物不含标记。慢网手机首页用时 2.214 至 2.247 秒。1000 场课堂和 5000 句记录下，教练和学员首页分别 724、865 毫秒显示。4 倍 CPU 降速时收工无长任务和布局偏移。
- 用模拟接口验证身份、确认、超时、拒答、异常响应和重试。连续确认 12 次就请求 12 次。当天普通复习已完成时，手机和电脑从旧错句各提问 12 次，未提交评分。问答不写入浏览器存储，取消、按回车和切换例句不生成回答。确认前只查服务是否开启，不发送学习内容。
- Chromium 和 WebKit 各通过 27 项课堂、首页、更新、例句和短建议测试。320、390、720 和 1280 像素下的 28 个视图无横向溢出，axe-core 检查通过。Linux 读屏接口核对 6 个视图和 74 个交互控件，均有名称。从 5.9 模拟断网再升级到 5.10，电脑和手机的两个身份都能恢复上课位置和显示设置，教练的板书草稿恢复后得到保存回执。
- [5.9 反馈变例句 #43](https://github.com/alanxiaofeifei/Chinese_learning/pull/43) 已上线。[修复后的 PR](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51884764766)和[主分支发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51885546211)全部通过，三轮浏览器测试各通过 73 项，主分支手机慢网 1.231 至 1.333 秒完成操作。线上版本 `f564f18`、数据库、教练只读登录、手机公开页和 30 个话题正常。用线上前端配虚构数据核对教练和学员的 12 个使用场景。

- 5.9 让反馈、板书和错句答案旁边多一句可替换的三语练习。保留教练改好的时间、地点、动作或量词，用 48 组用法搭配 96 句示例。找不到具体用法时标明同话题或同类练习。例句在浏览器里生成，只有点评分才会影响复习。教练从[试带](https://chinese.alanzhu.dev/#coach-practice)的第四步看效果。
- 5.9 初版在本地运行 `npm run check` 通过 271 项，首屏脚本压缩后 111.31 KB，例句按需加载。Chromium 和 WebKit 各完成 24 项场景测试。试带、反馈、看答案、错句详情、选板书和只看越南语的 24 个视图，在四种屏幕尺寸下无横向溢出，axe-core 检查通过。
- 补测时发现接近 4000 字的板书把练习推到很远。改为课后黑板内部滚动，展开仍能看整块。补了“把”“得”和带“了”的动宾短语。再跑两种浏览器各 5 项。150% 大字下用长句和 611 行板书分别试 320、720、1280 像素。6 次都能按 Tab 进入选句框、用 End 选到最后一句、用回车换例句且保持焦点，布局和 axe-core 检查通过。在 Linux 读屏接口里核对 4 个视图，63 个交互控件都有名称。
- [首轮检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51883736142)两种浏览器都各通过 71 项，首页多加载一次或两次拼音词典，未合并。用原测试在本地复现。改为构建时生成常用读音和整句例外，按需随例句卡加载。2,056 种例句及备选逐字对照完整词典，通过。首屏脚本 111.30 KB，例句卡 29.12 KB。手机、电脑各试五种反馈，换例句不请求全文教案和拼音词典。原测试未改，新增拦截大文件的检查。Chromium 和 WebKit 各通过 9 项，`npm run check` 通过 272 项。
- 用 5.8 的本地演示课断网写板书，再换成 5.9，电脑和手机各验两种身份。教练草稿恢复联网后收到保存回执，学员只读。题号、课堂反馈、听感、带走句和显示设置保持一致。
- 5.9 修复后本地 390 像素慢网 1.878 至 2.552 秒完成切换。用 1000 场和 5000 句演示记录测试首页，教练和学员分别 595 和 651 毫秒显示。4 倍 CPU 降速下，收工动效无长任务或布局偏移。
- [5.8 课堂黑板 #42](https://github.com/alanxiaofeifei/Chinese_learning/pull/42) 已上线。[修复后的 PR 检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51879679694)和[主分支发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51880406296)通过。两轮 Chromium 和一轮 WebKit 各通过 68 项。手机慢网 1.229 至 1.376 秒可操作。线上版本 `864df83`、数据库、教练只读登录、手机登录页和公开预习正常。用线上前端配虚构课堂复验黑板的 20 个状态，未读写线上课堂。用旧版的演示草稿升级，电脑和手机都能接着上课。

- 5.8 在课堂四步下方写多行板书，点“放大”直接用大字输入，按 Esc 回到原题。停笔自动保存，收工前等回执。断线保留本机草稿，两个标签页同时编辑时先核对。学员课堂中只读，收工后从首页或错句本打开回顾。教练可先在[试带](https://chinese.alanzhu.dev/#coach-practice)第二步试写。
- 迁移 0007 只加两个可空列，旧课、复习和星星不变。JSON 升到 v5，v1 至 v4 仍能恢复。收工后的正文只在回顾时加载。验证只用演示数据。
- 本地先复现放大后光标留在关闭按钮的问题。改为弹窗打开时聚焦输入框，Chromium 和 WebKit 各通过 20 项课堂、试带、键盘和更新页测试。`npm run check` 通过 258 项，首屏脚本压缩后 110.89 KB。另测 4000 字长板书、横屏、150% 大字和回顾加载失败后重试。320、390、790、1280 像素共 40 个界面状态无横向溢出，axe-core 未报告违规。发布进度以[主分支检查](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain)和[线上版本](https://chinese.alanzhu.dev/api/health)为准。

- [5.8 首轮 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51878661429) 在 WebKit 的换题位置检查失败，未合并。新增黑板后，旧按钮超出屏幕。把上一题和下一题移到题号旁边，短屏的黑板内部可滚动。原测试保留，另加了小屏写四行后换题的检查。两种浏览器在 320、390、968 和 1280 像素下分别测试空白、两行、四行，24 次前后换题位置都保持不变。
- 本地再用 1000 场各有 4000 字板书的已结束课堂加 1 场正在上的课，确认列表只带回当前板书。超过 12 MB 的合成备份完整恢复，逐项一致。系统读屏接口在 5 个视图里能找到黑板和对应控件，64 个按钮和链接都有名称。

## 课后反馈

- 5.7 补测重看。WebKit 在跳回片头期间收到暂停，跳转完成后偶尔会自己续播。用《第一次登门》复现并记录了暂停、跳转结束和再次播放的事件顺序。现在播放器记住最后一次暂停，再点才继续。离开页面、切换文字和自动停帧也使用同一规则。
- 新的触屏测试先在旧代码上复现误续播。修复后，`npm run check` 的 254 项测试全部通过，Chromium 和 WebKit 各通过全部 6 项短片测试。用 320、390、1280 像素视口分别点画面暂停、继续，第二轮仍停在 4.8 秒的提问处。6 个暂停和提问画面无横向溢出，axe-core 未报告违规。首屏脚本仍为 110.52 KB。最新发布见[主分支 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain)和[线上版本](https://chinese.alanzhu.dev/api/health)。
- [上轮验收记录 #40](https://github.com/alanxiaofeifei/Chinese_learning/pull/40) 的[主分支检查及发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51812724434)已通过。线上核对版本 `3b8d313`、数据库、只读登录和公开预习。另从线上话题页走完 30 幅图的 90 组三语问答，20 个短片入口对应 9 段。用文字练时不下载视频。用本地示例模拟已经收工的课，教练和学员分别在三种宽度下复查，回顾链接、原反馈和上课天数保持不变。
- [5.7 看短片接话 #39](https://github.com/alanxiaofeifei/Chinese_learning/pull/39) 已合并上线。[合并前 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51809678661) 和[主分支发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51810450849)通过。两轮 Chromium 和一轮 WebKit 各通过 63 项，主分支慢网手机 1.253 至 1.367 秒可操作。线上版本 `be57736`、数据库、教练只读登录和手机公开页正常。
- 线上逐字节核对 123 份图片和视频。9 段短片按原速播到预设位置暂停，能续播、看示例。模拟不支持 WebM 的浏览器另实播 9 段 MP4，全部通过。另用 WebKit 模拟手机，验证三段的重看和换片。三个网站入口在电脑和模拟手机均能打开。浏览器拦截网页自带的 Cloudflare 统计脚本，未向站点写入测试记录。
- [课后改进验收](REPORT.md#课后改进的验收)覆盖 344 个界面状态、42 个窄屏和大字视图。用本地示例在旧版填好草稿，再换新版刷新，两种身份在手机和电脑视口下都能接着上课。保留题号、反馈、听感、带走句和显示设置。只用键盘试带、选片、复习 15 句、看图、收工并展开 4 张数据表，空库和演示库各走完 34 个更新入口。
- 5.7 在[话题页](https://chinese.alanzhu.dev/topics#short-films)挑一段默片，或从 20 个相关话题直接进入。选了片再点播放，画面自动暂停，先猜、再看、两人各接一句。卡住再看示例，也可以全程用三语画面说明来练。本站提供 9 段无声视频，选自[公有领域的《劳工之爱情》](FILMS.md)。没有外部播放器，不录音、评分或写入课堂。
- 5.7 运行 `npm run check` 通过 254 项。用 ffprobe 核对 18 个视频的时长、尺寸、编码和无音轨。另查教练、学员和访客共 66 个界面状态，覆盖 320 至 1280 像素和横屏手机，逐段实播 9 个暂停点。更新页和片库另查 15 个状态，含用键盘直达试带、看图和短片，axe-core 未报告违规，页面无横向溢出。
- 5.7 在本地第一轮模拟整段下载时发现不允许拖动的视频在提问处跳回开头。改成只有能跳转才校准位置，否则直接停在当前帧。用中间版本复测《谁的眼镜》，停在 4.15 秒（设定 4.12 秒），接着播放、看示例、重看都通过。另模拟不支持 WebM 的手机，9 个 MP4 全部在整段下载时通过了暂停、续播和看对白的检查。教练和学员都能回到原来的问题，课件未向服务端发出写请求。
- 5.7 Chromium 和 WebKit 各通过 17 项课堂、更新页和短片验收。WebKit 最初遇到一次开发服务重启，未改测试或超时设置，重跑通过。默认 Chromium 跑两轮慢网手机，6 次在 1.993 至 2.974 秒内点按生效。1000 场演示记录下首页 671 至 714 毫秒显示。电脑和手机在 4 倍 CPU 降速下收工，长任务和布局偏移都为零。
- [5.7 首轮 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51807525549) 的两轮 Chromium 各通过 62 项，WebKit 在整段下载用例未取到视频元素，未合并。改为点击后试读开头两个字节，支持分段的网络边下边播，整段返回时直接用这份文件播放。取消、切换文字或关窗后不播放迟到的文件。重看时按本轮播放位置判断暂停点，防止上一轮的末帧提前触发提问。
- 5.7 修复后的本地发布包准确停在 4.12 秒。按原要求复测，并加上取消、重试和迟到响应的检查。短片 5 项 Chromium 通过，WebKit 连续两轮 10 项通过。320、390 和 1280 像素下，加载中切到文字不会被迟到的视频打断。用 Linux 读屏接口核对 19 个视图、592 个控件，均能取到名称。
- [5.6 看图说话 #38](https://github.com/alanxiaofeifei/Chinese_learning/pull/38) 已合并上线。PR 和主分支 CI 通过。主分支慢网 1.29 至 1.41 秒，线上版本 `8e8266b`、数据库、只读登录和手机公开页正常。生产包配本地演示数据复核最近更新定位、两个身份的三语练习、点图后继续上课，未向线上发送写请求。
- 5.6 点今晚、话题或课堂的图片进入“看图说话”。每幅图有 3 个问题，先说再看示例，也能隐藏数字只看图。共 90 组中英越对照，跟随拼音和翻译开关。图片打不开时展示对应的三语图说，互动文件没下载到时仍能用原话题预习。修正了“骑行道”“吃得了”“倒水”等读音。
- 5.6 `npm run check` 通过 243 项测试。Chromium 和 WebKit 各通过 13 项课堂和更新页验收。另以本地演示数据检查了 6 种上课和预习情境的 24 个界面。窄屏下曾有 3 张图在滚动时按钮被挡，调整后用 320 像素宽度逐一点完 90 个问题，复查图上位置和读屏名称。axe-core 复测未报告违规，无横向溢出。预习不建场，点图不改原来的题号和课堂草稿。
- 5.6 性能检查保留原来的 3 秒限制。改为点图才加载互动样式后，项目默认的 Playwright Chromium 连续两轮慢网手机测试均通过，六次切换用时 1.90 至 2.60 秒。本机另用系统 Chromium 测量有波动，首次访客 3.26 秒，拆分后访客、学员分别 2.81、2.91 秒，教练仍有一次 3.65 秒。千场记录和收工动画均通过。
- [5.5 图文课堂 #37](https://github.com/alanxiaofeifei/Chinese_learning/pull/37) 已合并。PR 和主分支 CI 通过，线上版本 `dd627b8`、数据库及只读登录正常。手机核对首页、30 个话题和公开预习。线上前端接本地演示数据，验证最近更新直达试带、教练和学员放大场景、课堂走到收工，未向线上发送写请求。
- 5.5 教练在今晚页可以用示例试带四步，正式课堂新增下一步提示，手机上可直达记错句。地图能按楼层直达，30 个话题各有插图。插图按原话题场景生成，使用虚构人物，另有视频通话和笔记本两幅通用图。大图、手机图和缩略图均由本站提供。
- 5.5 本地验证通过 214 项检查，Chromium 和 WebKit 各通过 9 项相关验收。用演示记录核对 60 个页面状态，覆盖 320、390、768 和 1280 像素，无横向溢出，axe-core 未报告违规。首屏脚本压缩后 109.45 KB，首轮慢网曾有一次 3.08 秒，拆分试带和表单并加手机图后，连续两轮共 6 次为 2.56 至 2.99 秒。千场记录和收工动效复测通过。
- 保留现有学习记录、草稿、录音、复习和星星。练习不接入保存接口，不修改表结构、话题编号或原有目标句。验证用本地模拟数据。

## 阶段 1 至 5 首次收尾验证

- [首屏和键盘体验 #35](https://github.com/alanxiaofeifei/Chinese_learning/pull/35) 已通过 PR 与主分支 CI。发布后核对过线上首页、数据库、教练只读登录和版本 `4859708`。首屏标题自带拼音、断网重试和键盘接续可用。用本地演示记录验证课堂，线上不写入测试数据。
- 用 Chromium 对照浏览器无障碍树和 Linux 读屏接口（AT-SPI）。分别以教练、学员身份打开成长、回顾、错句本和闯关，共核对 8 个视图，471 个按钮、链接等控件都有名称。读屏接口能取到 44 场演示课的三语星数、4 张图的说明与数据表，以及“看答案”对应的题目。
- 16 种登录场景和 4 种访客视图共检查 344 个页面状态（328 次 axe-core 扫描和 16 次权限检查），另查 30 个话题在两个身份下的标题和详情。只用键盘从登录走到收工，复习 15 句、拿到三颗星，再展开 4 张图表的数据表。浏览器无障碍树、WCAG AA 文字对比度和窄屏检查通过。
- 运行 `npm run check` 通过 213 项。Chromium 和 WebKit 各通过 50 项本地浏览器测试。`npm run build`、`node scripts/size.mjs` 和三项性能脚本复测通过，浏览器使用系统 Chromium 156。修复首屏数据先到仍显示加载提示的问题，慢网手机重测 15 次，1820 至 2819 毫秒点按生效。本机用 Playwright 自带无头浏览器复测动效，6 轮中有 5 轮出现超过 50 毫秒的长任务。三项性能脚本都已加入 PR 和主分支 CI，保留原上限。空库和演示库各核对 31 个更新链接，详见[实测](REPORT.md#速度和发布)。
- 已清理未用的导出和样式，复查 17 个直接依赖均有用途。总结已加入教练的“最近更新”，从建议可直达成长页的每月独白。本次发布的提交号可对照[线上健康检查](https://chinese.alanzhu.dev/api/health)和[主分支 CI](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain)。

### 上线记录

各项都通过了合并前的 CI。发布后用浏览器核对了线上版本。第 4.2 和 5.4 项各有一次合并后复测失败，部署被拦下，分别修复后随 #25 和 #34 发布。具体测试和验收截图见各项 PR。

- 阶段 1　[1.1 #4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4)、[1.2 #5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5)、[1.3 #6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6)、[1.4 #7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7)、[1.5 #8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8)、[1.6 #9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9)
- 阶段 2　[2.1 #10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10)、[2.2 #11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11)、[2.3 #12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12)、[2.4 #13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13)、[2.5 #14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14)、[2.6 #15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15)、[2.7 #16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16)、[2.8 #17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17)、[2.9 #18](https://github.com/alanxiaofeifei/Chinese_learning/pull/18)
- 阶段 3　[3.1 #19](https://github.com/alanxiaofeifei/Chinese_learning/pull/19)、[3.2 #20](https://github.com/alanxiaofeifei/Chinese_learning/pull/20)、[3.3 #21](https://github.com/alanxiaofeifei/Chinese_learning/pull/21)、[3.4 #22](https://github.com/alanxiaofeifei/Chinese_learning/pull/22)
- 阶段 4　[4.1 #23](https://github.com/alanxiaofeifei/Chinese_learning/pull/23)、[4.2 #24](https://github.com/alanxiaofeifei/Chinese_learning/pull/24)、[4.2 #25](https://github.com/alanxiaofeifei/Chinese_learning/pull/25)、[4.3 #26](https://github.com/alanxiaofeifei/Chinese_learning/pull/26)、[4.4 #27](https://github.com/alanxiaofeifei/Chinese_learning/pull/27)、[4.5 #28](https://github.com/alanxiaofeifei/Chinese_learning/pull/28)、[4.6 #29](https://github.com/alanxiaofeifei/Chinese_learning/pull/29)
- 阶段 5　[5.1 #30](https://github.com/alanxiaofeifei/Chinese_learning/pull/30)、[5.2 #31](https://github.com/alanxiaofeifei/Chinese_learning/pull/31)、[5.3 #32](https://github.com/alanxiaofeifei/Chinese_learning/pull/32)、[5.4 #33](https://github.com/alanxiaofeifei/Chinese_learning/pull/33)、[5.4 #34](https://github.com/alanxiaofeifei/Chinese_learning/pull/34)

九项动效截图和录屏见[动效验收](MOTION.md)。[周备份和恢复演练](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51673672483)通过，已将编造的七表备份从私有 R2 恢复到运行器本地并逐项核对。5.4 的周备份和切页停麦已一起发布。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 账号 | 教练创建、重设和停用账号，按学员切换课堂、查看进度和导出，保留原口令 | 首次分配账号后双方实用反馈 |
| 上课 | 教练试带、四步流程和下一步提示、同页黑板和放大、选做三遍复述、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | Meet 双端共享实测 |
| 复习 | 按日期补练和回看板书、根据反馈生成三语例句、学员确认后问 AI（不限次数）、目标句与错句共用五级间隔、每日评分最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 实际提问和课堂反馈 |
| 激励 | 三颗星、22 个徽章、十二层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、板书、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结、每周自动备份 | 持续观察定时任务 |
| 内容 | 60 个图文话题、180 个看图问题、340 句目标句、120 张口语卡、八大菜系图菜单、9 段默片练习、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 8 篇共 50 句影子跟读、导入课文和配音、17 段实录与 16 道听辨题、五组课堂对照句、睡前作业、教练真人示范、两分钟每月独白对照 | 真机录音质量 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 等负责人

- 首次新增学员时请教练自行设置独立密码并私下交给本人，在共享课堂前核对当前学员。无需把账号或密码发到聊天、仓库或工单。

- 学员下次复习时，可选一句不含私人信息的句子试“问 AI”，核对越南语和提示是否有用。真实模型输出、账户可用余额和通话分享效果需在实际使用时确认。发布验收不代学员发送付费问题。
- 如果本月还没有录过，请学员到[每月两分钟](https://chinese.alanzhu.dev/growth#monthly-title)录下同题独白，试听后再保存。以后每月对着听，缺席月份无法补录。
- 用常用手机的系统浏览器确认麦克风、音质、试听、保存、播放、重录和删除。自动测试使用无声输入。微信内若无法录音，用系统浏览器打开。
- 继续用几晚，留意哪些步骤打断聊天。用常用手机或微信、Google Meet 共享 Chrome 标签页，确认文字、黑板大字、看图题号、短片暂停画面、动效和手机同步。读屏信息已通过浏览器和 Linux 无障碍接口核对，日常设备上的实际朗读体验待确认。
- 请学员看一遍越南语，熟悉现场的人核对行业用语。译文、拼音或用词有问题，两人都能点“这句不对”。
- 公开仓库若连续 60 天没有活动，GitHub 可能暂停定时任务。成长页提示周备份逾期时，请检查是否需要重新启用并手动运行，见[部署说明](DEPLOY.md#每周自动备份)。

## 体积基线

5.26 首屏脚本 gzip 125.26 KB，学员管理页按需加载。5.23 首屏脚本 gzip 123.38 KB，低于 130 KB 的上限。教练备课用的目标句改为单独按需加载。5.22 为 127.31 KB。5.21 为 126.85 KB。5.20 为 124.68 KB，5.19 为 124.04 KB。听力题和音视频按需取用。介绍片首次点击前不下载播放器、视频或对白，三版各提供 MP4 和 WebM，每个文件小于 2 MB。5.16 首屏脚本为 120.65 KB。5.15 本地构建通过。按 `node scripts/size.mjs` 的方式计算 gzip 大小，首屏 JS 为 118.56 KB，CSS 为 11.61 KB，按需拼音词典为 144.33 KB。口语卡入口为 0.97 KB，题库为 50.05 KB，练习界面为 1.94 KB 脚本和 1.51 KB 样式。看图问题另加载 37.81 KB 脚本和 1.30 KB 样式。黑板、例句卡和提问弹窗的脚本分别为 1.59、45.92、3.07 KB。命中口语卡词目时再加载 12.45 KB 的复习脚本及预设注音，复用同一份口语卡题库。点击播放后只下载所选片段的一种格式，单个视频小于 2 MB。

## 怎么更新这份文档

只写当前事实。完成一项时说明做了什么、用什么命令验证、结果如何。历史看 git，不写线上的学习内容。
