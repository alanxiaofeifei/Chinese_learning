# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1 至 5 已完成。** 六层楼 30 个话题，支持带走句、三遍复述、真人示范、睡前作业和每月独白。教练可在成长页查看周备份。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)收尾，完成整站回归
- **下一步：** 整理上线总结、使用建议和验证结果，同步到网站的“最近更新”。

## 本轮验证

- 用空库和三个月演示数据检查全部页面，修复键盘评分后的焦点和浅深两色的文字对比度，清理未用的导出和样式类。独立的本地库覆盖 16 种登录组合和 4 种访客视图，共 332 个页面状态，其中 316 个用 axe-core 扫描。另用两种身份检查 8 个页面的无障碍树。只用键盘从登录到收工，评完 15 句、拿到 3 星并展开 4 张表。
- 首页并行获取初始数据，标题在构建时注音。首次断网能直接重试。两种 Chromium 的 12 次慢速手机点按在 1.45 至 2.62 秒内生效。首屏脚本 gzip 108.19 KB。
- 运行 `npm run check` 通过 213 项。用 `npm run build`、`node scripts/size.mjs`、`npm run measure:mobile`、`npm run measure:home` 和 `npm run measure:celebration` 核对。Chromium 156 在 4 倍 CPU 降速下电脑和手机各测 3 次，收工 2.10 秒左右，长任务和布局偏移都为 0。Playwright 的无头浏览器在部分轮次记录到长任务，去掉应用脚本只保留静态动画也能复现波动，原检测上限保留。
- 本地 Chromium 和 WebKit 各通过 44 项浏览器测试。在亮星和徽章出现后分别跳过，再完整重看，验证每轮的动画顺序和仅收工一次。
- 5.4 [#34](https://github.com/alanxiaofeifei/Chinese_learning/pull/34) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `aa706ef` 与主分支一致。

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
| 上课 | 四步流程、选做三遍复述、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 目标句与错句共用五级间隔、每日最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 真实课堂使用反馈 |
| 激励 | 三颗星、16 个徽章、六层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结、每周自动备份 | 持续观察定时任务 |
| 内容 | 30 个话题、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 睡前作业、教练真人示范、两分钟每月独白对照 | 真机录音质量 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 还没验证的

- 真实课堂的使用情况。写入和整堂课在本地演示库验证，线上核对首页、版本、数据库和只读登录。
- 越南语翻译、产线术语：没有母语者或业内人士看过
- 微信、Teams 共享屏幕时的清晰度和流畅度

## 等负责人

这些不挡开发进度。

- 若仓库连续 60 天没有活动，GitHub 可能暂停定时任务。成长页若提示周备份逾期，按链接恢复启用并手动运行一次，见[部署文档](DEPLOY.md#每周自动备份)。

- 请在常用手机的系统浏览器里试录、试听、保存、回放、重录和删除。真机麦克风、微信内打开的实际表现和音质待确认。自动测试用的是无声输入。

- **第一晚就做：** 请学员到成长页录一段两分钟独白并保存，以后每月回答同一个问题。这是最能听出进步的对比，以后补不回来
- 请学员看一遍越南语，双方用“这句不对”标记译文、拼音和用词。请熟悉现场的人核对产线术语
- 正式上几晚课，记下哪里卡、哪里没用上

## 基线

本轮收尾构建的首屏 JS 为 108.19 KB，CSS 为 8.41 KB，按需下载的拼音词典为 142.90 KB，均为 gzip 压缩后的大小。

## 怎么更新这份文档

每做完一项就改，只写现在的事实，过时的直接删，历史看 git。完成一项时写清：做了什么、用什么命令验证、结果如何。不写线上的学习数据。
