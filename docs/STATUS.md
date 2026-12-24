# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1、2 已完成。** 上课记录可修订、导出和恢复，学员手机同步课堂，收工时能跳过或重看庆祝。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)阶段 3，3.3
- **下一步：** 做 3.4，生成适合截图的中英越三语周小结。

## 本轮验证

- 3.3 成长页新增手写 SVG 和可展开的完整明细。每周聊几晚、每月听感、复习一次过和分类型的错句各有三语说明。样本不够只列次数。`npm run check` 109 项、`npm run e2e -- growth.spec` 4 项通过。电脑浅色、手机深色的文字无越界或重叠，固定演示数据三处核对一致，空库不画空图。首屏脚本 gzip 126.41 KB。
- 3.2 [#20](https://github.com/alanxiaofeifei/Chinese_learning/pull/20) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `b680719` 与主分支一致。

- 3.2 教练“今晚”页集中展示到期与复发、近四周例句、上次提醒和未用目标句。`npm run check` 108 项、`npm run e2e -- prep.spec` 通过，验证教练 1280 × 800 一屏、手机点备课完整可见、学员不显示卡片。空库实测通过。`npm run measure:home` 大样本教练 680 毫秒、学员 498 毫秒，第一次切换分别再用 192、144 毫秒。首屏脚本 gzip 126.23 KB。
- 3.1 [#19](https://github.com/alanxiaofeifei/Chinese_learning/pull/19) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `1fca7d7` 与主分支一致。

- 3.1 新增 `shared/stats.ts`，统一晚数、时长、听感、复习、去重、真改了和近四周关注点。成长概览有三语说明与异常时长标记，按需加载。`npm run check` 105 项、`npm run e2e -- growth.spec` 2 项通过，含空库、跨年、阈值和复发。生产包 `npm run measure:home` 模拟 1000 场、5000 句、30000 次复习，教练 1525 毫秒、学员 1098 毫秒打开，首次切换分别再用 190 和 299 毫秒。首屏脚本 gzip 124.01 KB。
- 2.9 [#18](https://github.com/alanxiaofeifei/Chinese_learning/pull/18) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `1dfc474` 与主分支一致。

- 2.9 课堂里的学员手机每两秒检查当前场次的目标句，收工后自动切到回顾，隐藏标签页暂停。`npm run check` 97 项，正常和减弱动态时 `npm run e2e` 各 19 项通过。电脑教练与深色手机学员同步实测，无需手动刷新。首屏脚本 gzip 124.07 KB。
- 2.8 [#17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `27c0421` 与主分支一致。

### 上线记录

以下各项已通过检查和 CI，合并并发布后用浏览器核对线上版本。具体测试和验收截图见各项 PR。

- 阶段 1　[1.1 #4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4)、[1.2 #5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5)、[1.3 #6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6)、[1.4 #7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7)、[1.5 #8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8)、[1.6 #9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9)
- 阶段 2　[2.1 #10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10)、[2.2 #11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11)、[2.3 #12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12)、[2.4 #13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13)、[2.5 #14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14)、[2.6 #15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15)、[2.7 #16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16)、[2.8 #17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17)

2.7 收工动画双端 CPU 降速 4 倍，实测均在 2.2 秒内，无长任务和布局偏移。见[全部动效截图和收工录屏](MOTION.md)。动效仅改变透明度和变换，CI 自动复核。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 上课 | 四步流程、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 五级间隔、到期提醒、三档评分和撤销 | 目标句不进复习 |
| 激励 | 三颗星、14 个徽章、四层楼、每周目标、收工庆祝与重看、首次解锁开门 | 新楼层 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表和备课卡 | 周小结 |
| 内容 | 20 个话题，中英越三语，自动拼音 | 母语者校对、5 楼以后 |
| 声音 | 无，语音作业走微信 | 录音、示范音、每月对比 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 还没验证的

- 线上完整走过一场课：流程只在本地走通；线上确认过首页、登录和拒绝错误口令
- 越南语翻译、产线术语：没有母语者或业内人士看过
- 微信、Teams 共享屏幕时的清晰度和流畅度

## 等负责人

这些不挡开发进度。

- **第一晚就做：** 请学员用微信录一段两分钟独白并留着，每月同一个话题再录一次。这是最能听出进步的对比，以后补不回来
- 请学员看一遍越南语，把不对的地方反馈回来
- 正式上几晚课，记下哪里卡、哪里没用上

## 基线

以后改动拿这些数对比：首屏 JS 115 KB、CSS 4 KB、拼音包 143 KB（用到才加载），都是 gzip 后的大小。

## 怎么更新这份文档

每做完一项就改，只写现在的事实，过时的直接删，历史看 git。完成一项时写清：做了什么、用什么命令验证、结果如何。不写线上的学习数据。
