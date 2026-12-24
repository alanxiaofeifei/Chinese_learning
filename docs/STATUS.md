# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1 至 3 已完成。** 教练首页有备课卡，两个人都能在成长页看图表和三语周小结。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)阶段 4，4.5
- **下一步：** 做 4.6，纠错后选做同一件事讲三遍。

## 本轮验证

- 4.5 错句满 100 条可在本页搜原话、改法和说明。查询不发送、不记在地址和浏览器存储，命中的到期句先隐藏。`npm run check` 189 项通过。搜索、小练、整课、校对 4 项及减少动效下搜索和小练 2 项通过。浏览器检查 99 → 100 → 99 条，在 5000 条错句中首批只画 24 条，手机宽度查找唯一匹配耗时教练 57、学员 101 毫秒。首屏脚本 gzip 105.67 KB。用线上静态文件和本机演示数据核对过 4.4 最近更新标题和实际练习。
- 4.4 [#27](https://github.com/alanxiaofeifei/Chinese_learning/pull/27) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `15ebb20` 与主分支一致。

- 4.4 满 30 条在用错句后可练五分钟。近四周重点和备课一致，样本少时明确标出从错句本选练。教练新记一句不会换走学员练到一半的题，删除会同步撤下。`npm run check` 187 项通过，小练与整课普通动效 2 项、小练减少动效 1 项通过。桌面教练、手机深色学员都核对过 29 和 30 句、暂停、提示、换题和结尾，未发评分请求。首屏 gzip 105.67 KB。线上复核六层 30 题、三方会议预习及注音。
- 4.3 [#26](https://github.com/alanxiaofeifei/Chinese_learning/pull/26) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `deda9b3` 与主分支一致。

- 4.3 五六楼共 10 个新话题，43 个问题、30 条追问、60 句目标句、20 组改法。总数生活 18、工作 12。逐句看过 207 行中文注音，修正多音字、口语轻声和台湾写法。保留前四层星星和徽章。`npm run check` 178 项通过，楼层、备课、小结、开门和收工普通与减少动效各 6 项通过。手机和电脑均逐页查过十个新话题。首屏脚本 gzip 105.64 KB，大样本首页教练 744、学员 787 毫秒。四倍降速最初出现长任务。合并固定窗格路径、复用面板后，用 CI 同版的 Chromium 测得电脑 2101、手机 2102 毫秒，零长任务和布局偏移。系统自带 Chromium 在负载波动时仍有个别超时。4.2 发布已确认私有 R2 备份和线上访客预习。
- 4.2 [#25](https://github.com/alanxiaofeifei/Chinese_learning/pull/25) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `af2d6ab` 与主分支一致。

- 4.2 [#24](https://github.com/alanxiaofeifei/Chinese_learning/pull/24) 的 PR 检查通过，合并后减少动效回归发现按 Esc 立刻按回车有时不能重开标记窗口，发布被拦在迁移前。本地第九次操作复现。改为同步关窗并更新状态，电脑浅色和手机深色各连续操作 25 次成功，CI 用例增加十轮快速开关。

- 4.2 两端可在话题、课堂和错句本标出问题，教练能复制、处理、确认校对。私人错句只在登录后显示，复制仅带类别。原二十个话题暂按未校对处理。`0005` 新增两张表，旧导出可恢复。`npm run check` 122 项及校对、导航、备课、课堂、开门、回归用例通过。手机深色已走通，键盘焦点能回到标记按钮。首屏脚本 gzip 101.09 KB，千场大样本首页教练 1042、学员 616 毫秒，收工动画四倍降速无长任务。4.1 发布已核对迁移前私有 R2 备份。
- 4.1 [#23](https://github.com/alanxiaofeifei/Chinese_learning/pull/23) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `d95c3bf` 与主分支一致。

- 4.1 收工可带走 0 到 3 句，目标句与错句共用每天 15 句和撤销，完成今日份额即可拿温故星。`0004` 只加可空列和索引，旧 JSON 可恢复。`npm run check` 118 项、`npm run e2e -- lesson.spec takeaways.spec prep.spec updates.spec regressions.spec` 15 项通过。覆盖两端并发最后一个名额、旧成绩、重复选择和跨日顺延。`npm run measure:celebration` 降速 4 倍，电脑 2096、手机 2087 毫秒，零长任务和布局偏移。首屏 gzip 125.21 KB。
- 3.4 [#22](https://github.com/alanxiaofeifei/Chinese_learning/pull/22) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `f2909db` 与主分支一致。

- 3.4 成长页可按周选一张中英越小结，含晚数、时长、实际用过的好句、满 30 天没再犯的句子和下周关注点。空周不催促。`npm run check` 112 项、`npm run e2e -- weekly.spec growth.spec prep.spec` 6 项通过。另建全新本地 D1，教练和学员逐页检查，空库无空图或异常数字。390 像素手机的演示卡高 599 像素。`npm run measure:home` 生产包模拟 1000 场、5000 句、30000 次复习，教练 664 毫秒、学员 895 毫秒打开，首次切换分别再用 194、238 毫秒。首屏脚本 gzip 126.95 KB。
- 3.3 [#21](https://github.com/alanxiaofeifei/Chinese_learning/pull/21) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `6e8c790` 与主分支一致。

### 上线记录

以下各项已通过检查和 CI，合并并发布后用浏览器核对线上版本。具体测试和验收截图见各项 PR。

- 阶段 1　[1.1 #4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4)、[1.2 #5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5)、[1.3 #6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6)、[1.4 #7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7)、[1.5 #8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8)、[1.6 #9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9)
- 阶段 2　[2.1 #10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10)、[2.2 #11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11)、[2.3 #12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12)、[2.4 #13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13)、[2.5 #14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14)、[2.6 #15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15)、[2.7 #16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16)、[2.8 #17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17)、[2.9 #18](https://github.com/alanxiaofeifei/Chinese_learning/pull/18)
- 阶段 3　[3.1 #19](https://github.com/alanxiaofeifei/Chinese_learning/pull/19)、[3.2 #20](https://github.com/alanxiaofeifei/Chinese_learning/pull/20)、[3.3 #21](https://github.com/alanxiaofeifei/Chinese_learning/pull/21)

九项动效截图和收工录屏见[动效验收](MOTION.md)。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 上课 | 四步流程、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 目标句与错句共用五级间隔、每日最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 真实课堂使用反馈 |
| 激励 | 三颗星、16 个徽章、六层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结 | 每周自动备份 |
| 内容 | 30 个话题、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 无，语音作业走微信 | 录音、示范音、每月对比 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 还没验证的

- 线上完整走过一场课：流程只在本地走通；线上确认过首页、登录和拒绝错误口令
- 越南语翻译、产线术语：没有母语者或业内人士看过
- 微信、Teams 共享屏幕时的清晰度和流畅度

## 等负责人

这些不挡开发进度。

- **第一晚就做：** 请学员用微信录一段两分钟独白并留着，每月同一个话题再录一次。这是最能听出进步的对比，以后补不回来
- 请学员看一遍越南语，双方用“这句不对”标记译文、拼音和用词。请熟悉现场的人核对产线术语
- 正式上几晚课，记下哪里卡、哪里没用上

## 基线

以后改动拿这些数对比：首屏 JS 115 KB、CSS 4 KB、拼音包 143 KB（用到才加载），都是 gzip 后的大小。

## 怎么更新这份文档

每做完一项就改，只写现在的事实，过时的直接删，历史看 git。完成一项时写清：做了什么、用什么命令验证、结果如何。不写线上的学习数据。
