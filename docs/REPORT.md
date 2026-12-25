# 六点开聊 · 本轮上线总结

2026 年 12 月 25 日（越南时间）

[打开网站](https://chinese.alanzhu.dev) · [教练查看最近更新](https://chinese.alanzhu.dev/updates) · [验收和合并记录](STATUS.md)

阶段 1 到 5 的 29 个编号项已上线。**第一次用，最值得留下的是两分钟的声音。** 学员到[成长页的每月两分钟](https://chinese.alanzhu.dev/growth#monthly-title)回答同一个问题，先试听、再决定是否保存。下个月可以回到这里轮流播放两段录音，听听哪里更顺了。错过的月份不能补录。

## 课后加上的三种用法

1. 第一次带课先在[今晚页试带 1 分钟](https://chinese.alanzhu.dev/#coach-practice)。用演示内容走过热身、开聊、纠错、收工，退出后接通视频、共享屏幕，正式开聊。课堂会指出下一步。
2. 每个话题都有一幅插图。点图进入练习，再点数字换题。试试[把自己想成门口的猫](https://chinese.alanzhu.dev/topics/how-was-today#picture-talk)。30 幅图共 90 个问题，可以自由答，需要时再看示例。
3. 在[短片接话](https://chinese.alanzhu.dev/topics#short-films)里选《谁的眼镜》。视频会停下来让两个人猜，再点“看后半段”。看完各接一句。也可点“用文字练”。9 段来自[公有领域默片](FILMS.md)，在 20 个相关话题里可以直接打开。示例对白按今天的生活重新写，不录音，不评分。

这些入口保留原有课程、反馈、错句、录音和进度。先挑一种试试就好，聊天顺时可以全程不打开。还要请学员对照课堂语境核对译文，用平时的手机和共享屏幕确认画面大小。

## 一堂课里能用到什么

| 什么时候 | 怎么用 |
| --- | --- |
| 开聊前 | 教练看[今晚的备课卡](https://chinese.alanzhu.dev/#prep)，从常错的说法、上次的反馈和没用上的目标句里挑一两件。六层楼有 30 个话题，生活 18 个，工作 12 个，共 160 句目标句。 |
| 聊的时候 | 热身复习、开聊、纠错、收工。勾选学员自然用到的句子，随手记原话和改法。刷新后能接着上课，写错可以补改。想多练一次，可以试试 120、90、60 秒的三遍复述。 |
| 收工时 | 给一句具体反馈。可以记下听的人需要猜多少，最多选三句带走。星星、徽章和亮窗来自课堂记录，庆祝能跳过、重看或减少动效。学员可以在回顾里录 30 秒睡前作业。 |
| 第二天 | 两个人每天合计最多复习 15 句。先自己说，翻开答案再听教练录的示范。刚评错可以撤销。错句满 30 条开放五分钟小练，满 100 条能搜索。 |
| 周末 | 在成长页看四张图和[一周小结](https://chinese.alanzhu.dev/growth#weekly-summary)。先看一周有没有聊满四天，再看最常见的错误是否变少。聊得更多也会记得更多，要结合聊天次数、复发和听感一起看。 |

教学细节见[每晚怎么带](METHOD.md)。翻译或拼音不合适时，两人都可以点“这句不对”，教练在[待改清单](https://chinese.alanzhu.dev/corrections)里跟进。

## 记录怎么保护

- 和阶段 1 开始前的版本对照，原有 20 个话题的编号与楼层、100 句目标句的原文与翻译都没变。数据库迁移新增 5 个文件，原始结构文件保持不变。
- 发布新的数据库结构前，先做私有备份或核对可恢复的时间点。新结构可供上一版继续使用。发布后自动检查版本、数据库和教练只读登录，失败会尝试让流量回到上一版。
- 每周一凌晨备份到私有 R2，保留最近 12 份。教练在成长页能看周次和份数。删除错句会立即清空在线记录里的文字。D1 时间点恢复最多保留旧文字 7 天，周备份和迁移前的备份可能保留更久。
- 第一次录音前，会显示中、英、越三种语言的说明，同意后才打开麦克风。试听留在本机，点击保存后才上传。只有登录的两个人能听，只有录音者可以重录或删除。数据库和 JSON 只有录音目录，删除的声音无法靠它们找回。
- [首次周备份与恢复演练](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51673672483)完成了压缩、上传和读回核对。用虚构数据另做一份相同格式的备份，从 R2 恢复到运行器本地 SQLite，核对 7 张表、关联和再导出结果。所有写入测试都用虚构的学习记录。已核对该次备份任务没有可下载的 GitHub Actions 产物。

## 上线前后怎么验证

阶段 1 至 5 的 29 个编号项共合并 31 个 PR，合并前的 CI 全部通过。主分支在发布前拦住两次回归。[4.2 的标记窗口焦点](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51655921039)和 [5.4 的切页停麦](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51671425566)分别修好后，随 [#25](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51657208569) 和 [#34](https://github.com/alanxiaofeifei/Chinese_learning/actions/runs/51673010346) 通过检查并发布，期间线上保留上一版。

### 在教练和学员两端走一遍

- [收尾验收 #35](https://github.com/alanxiaofeifei/Chinese_learning/pull/35)用独立本地库验证[空白开局](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/empty.png)和三个月的[演示数据](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/home.png)。两种身份、电脑和手机、浅色和深色共 16 种组合，加 4 种访客视图。共检查 344 个页面状态，328 个做了 axe-core 无障碍扫描，其余 16 次验证学员无法打开教练专属页面。保存并复核了 132 份页面无障碍快照。没有报告脚本异常、页面溢出或无障碍违规。另测 320 像素宽和大字模式共 42 个视图。
- 在本地从教练登录开始，只用键盘复习 15 句、勾目标句、记错、复述、反馈、选带走句、[收工](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/keyboard.png)，再展开[成长页四张数据表](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/data.png)。评分后焦点到[下一题](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/focus-dark.png)。
- 用 Chromium 对照浏览器无障碍树和 Linux 读屏接口（AT-SPI）。分别以教练、学员身份打开成长、回顾、错句本和闯关，共核对 8 个视图，471 个按钮、链接等控件都有名称。读屏接口能读到 44 场演示课的三语星数、4 张图的说明与数据表，以及“看答案”对应的题目。按 WCAG AA 检查浅色与深色的文字对比度。
- 用两种身份分别让 30 个话题出现在首页，再逐一打开详情页，核对标题拼音、三语提示、标记入口和教练示范录音权限。[闯关大楼](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/floors.png) · [上课](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/talk.png) · [断网重试](https://raw.githubusercontent.com/alanxiaofeifei/Chinese_learning/c1ac89db6bac81391374028ba0187abfab8c56da9193690c6ce57c46a5844811/finish/reconnect-dark.png)。
- 录音在 Chromium 和 WebKit 用无声输入测试，覆盖首次同意、试听、上传、播放、重录、删除、离开时关闭麦克风。实际音质和视频会议的效果需要用常用设备确认。
- 把教练导出的本地虚构数据恢复到另一份本地 D1，核对七张表、关联和再导出结果。再次恢复到同一个非空目标时脚本拒绝写入，学员导出请求被拒绝。

### 速度和发布

最终版本执行 `npm run check`，183 个应用和接口测试、30 个脚本测试全部通过。Chromium 与 WebKit 各通过 50 项完整浏览器测试。另用这两种浏览器分别复测了 15 项与首屏、更新入口、键盘和切页有关的用例。用 `npm run build` 和 `node scripts/size.mjs` 核对，首屏 JS 压缩后 108.42 KB，低于 130 KB 的上限。用空库和演示库各点开“最近更新”的 31 个入口。能直达备课卡、每月独白、一周小结和错句本中的专项小练。错句未满 30 条时回到错句本页首。

模拟慢网的第一轮，学员端点按语言开关用了 3056 毫秒。数据已经传完，应用还会先画一次加载提示。改为并行接收和解析数据，数据先到就直接画出正文，迟到仍可以浏览公开话题。新增用例先复现问题再验证修复，也检查请求次数和过期草稿。中间版本点按最慢用时 4185 毫秒。随后将语言开关移到独立组件，切换时只更新对应文字，省去整页重算备课、复习和图表的开销。

在两种 Chromium 上用 `npm run measure:mobile` 复测。390 × 844 触屏，关闭缓存，CPU 降速 4 倍，延迟 150 毫秒，下行 1.6 Mbps、上行 750 Kbps。每次都从导航开始计时，到语言开关和页面译文都已改变为止。下表有 15 次测量，均在 3 秒内。

| 手机慢速网络，从打开页面到点按生效 | 访客 | 学员 | 教练 |
| --- | --- | --- | --- |
| Playwright Chromium 第 1 次 | 2014 ms | 1967 ms | 2194 ms |
| Playwright Chromium 第 2 次 | 1820 ms | 2115 ms | 1987 ms |
| Playwright Chromium 第 3 次 | 2104 ms | 2030 ms | 1910 ms |
| Chromium 156 第 1 次 | 2489 ms | 2715 ms | 2309 ms |
| Chromium 156 第 2 次 | 2090 ms | 2452 ms | 2819 ms |

另在系统 Chromium 156 用 `npm run measure:home` 载入 1000 场、5000 句、30000 次复习的虚构记录。在本机不限速时，教练首页 722 毫秒显示，首次切换另用 105 毫秒。学员首页分别为 461、95 毫秒。

用 `npm run measure:celebration` 在 4 倍 CPU 降速下复测。系统 Chromium 156 的两轮电脑和手机验收都在 2.12 秒以内，各轮长任务和布局偏移都为 0。本机另用 Playwright 自带的无头浏览器运行 6 轮，1 轮通过，5 轮测到超过 50 毫秒的长任务，最长 398 毫秒。去掉应用脚本的画面也测到过长任务，具体原因未确定。两种浏览器的结果和对照实验都保留在[动效验收](MOTION.md#六层楼版复测)里。PR 和主分支 CI 也对构建产物执行三项性能脚本，未调整上限。

复测命令见 [README](../README.md#本地演示和浏览器测试)，九项动效的开始、中间、结束截图，收工录屏、二次压缩和无头浏览器计时波动见[动效验收](MOTION.md)。线上核对首页、版本、数据库和教练只读登录。模拟登录态的界面检查只使用线上静态资源，接口由本地演示数据回答。

## 等负责人

- 第一次正式上课，用常用手机的系统浏览器确认麦克风权限、音质、试听、保存、播放、重录、删除。微信里若打不开麦克风，切到系统浏览器。共享屏幕时留意微信或 Teams 里字是否清楚、动画是否顺畅。常用设备上的读屏朗读还待确认。
- 请学员看越南语，请熟悉现场的人核对行业说法。不要在截图、反馈或公开仓库中写真实姓名、单位、客户或产品信息。
- 正式用几晚，记下哪里卡住、哪里多点了一步。线上只做只读验收，整堂课和写入流程都在本机验证。
- 如果公开仓库长时间没有活动，GitHub 可能暂停定时工作流。成长页提示逾期时按[部署说明](DEPLOY.md#每周自动备份)检查。

一个月后，一起听两段独白，选一个仍需要听者猜的地方下月再练。阶段 6 未开始，先把中文课用稳，等负责人明确决定。
