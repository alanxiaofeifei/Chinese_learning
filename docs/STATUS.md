# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1 已完成。** 课堂记录可修订、导出和恢复，发布前后有自动检查，教练可在“最近更新”里直接进入新功能。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)阶段 2，2.8
- **下一步：** 做 2.9，让学员手机同步目标句和收工。

## 本轮验证

- 2.8 闯关解锁后第一次进入视口时开门，按浏览器和身份各记一次，减弱动态时直接显示可进入。`npm run check` 96 项通过，`npm run e2e -- unlock.spec` 两种设置均通过。电脑浅色和手机深色逐帧核对，修复开门前后位置偏移，首屏脚本 gzip 123.56 KB。
- 2.7 [#16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `5b49fbc` 与主分支一致。

- 2.7 三颗星依次亮起，再出现当晚新徽章、点亮对应的窗。可跳过或重看。`npm run check` 96 项，两种动态设置下 `npm run e2e` 各 17 项通过。`npm run build` 后 `npm run measure:celebration` 降速 4 倍，从首星到亮窗电脑 2114 毫秒、手机 2096 毫秒，无长任务与布局偏移。首屏脚本 gzip 123.11 KB。25 帧录屏二次压缩至每秒 10 帧仍能看清。
- 2.6 [#15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `125e2c8` 与主分支一致。

- 2.6 复习翻面后，保存确认才按评分向上、向下或向侧面离场。`npm run check` 95 项、`npm run e2e -- regressions.spec` 11 项及整晚课堂 `lesson.spec` 通过。桌面与深色手机实测三种评分、重试与撤销，逐帧修复翻卡溢出和文字重影。
- 2.5 [#14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `9a510e7` 与主分支一致。

- 2.5 保存后原话与改法滑入“今晚 N 句”，焦点回原话框。当天标记复发的句子也能进当场纠错和回顾，按编号去重。`npm run check` 95 项、`npm run e2e -- regressions.spec` 10 项和桌面、深色手机实测通过。
- 2.4 [#13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `a928826` 与主分支一致。

- 2.4 勾选会标记句子、更新计数，第三句出现三语地道星提示。`npm run check` 95 项、`npm run e2e -- regressions.spec` 9 项通过，包括连勾失败、第三句拿星、第四句不重复、撤回后收起。电脑和深色手机实测通过。
- 2.3 [#12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `0dd50c7` 与主分支一致。

- 2.3 上一题从左边进，下一题从右边进，只显示和朗读当前问题。`npm run check` 95 项、`npm run e2e -- regressions.spec` 8 项通过。在电脑和深色手机连续换题，前后方向各 250 毫秒，按键位置变化小于 1 像素。
- 2.2 [#11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `a263d2c` 与主分支一致。

- 2.2 今晚、预习和课堂按话题编号共享标题，保留拼音。`npm run check` 95 项、`npm run e2e -- nav.spec` 3 项通过。电脑开聊和深色手机继续时，实测标题向上移动约 26 像素，过程中可切换步骤。
- 2.1 [#10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `c50590f` 与主分支一致。

- 2.1 页面切换 300 毫秒，点击 150 毫秒，首屏脚本 gzip 约 119 KB。`npm run check` 95 项、`npm run e2e` 与 `REDUCED_MOTION=1 npm run e2e` 各 10 项通过，含不支持新 API 的回退路径。电脑与深色手机按帧查看，旧页退场后新页入场。
- 1.6 [#9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `5191b78` 与主分支一致。

- 1.6 先复现 P6（404），修复后 `npm run check` 93 项、`npm run e2e` 8 项通过。教练补改反馈、听感和目标句，取消后再确认删除，验证多行外键更新时错句仍保留、星星和徽章影响提示准确。全用本地演示数据。
- 1.5 [#8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `c3099b4` 与主分支一致。

- 1.5 `npm run check` 91 项、`npm run e2e` 8 项通过。已用浏览器从本地演示库下载 JSON 并执行 `npm run restore`，独立库再导出逐项相同。验证学员 403、删除文字不进导出、只撤自己当天最后一笔且不覆盖后续复发。
- 1.4 [#7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `1ce8d75` 与主分支一致。

- 1.4 `npm run seed` 生成三个月本地演示数据，拒绝远程目标。`npm run check` 87 个应用和脚本测试、`npm run e2e` 8 个浏览器用例通过，含手机学员复习、拒绝越权、教练完整四步与 P1–P4。
- 1.3 [#6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `869e595` 与主分支一致。

- 1.3 升级旧结构逐列对照，旧写法仍能运行。P5 在修复前丢失复习记录，修复后立即清空文字且保留成绩。`npm run check`、`npm run e2e` 和本地电脑教练、深色手机学员的听感与复发流程通过。
- 1.2 [#5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `3cb8bfd` 与主分支一致。

- 1.2 用 `npm run e2e` 在旧代码复现 P1 到 P4。修复后 7 个 Chromium 用例通过，含接连勾选部分失败、收工和放弃清草稿。`npm run check` 通过，另在电脑浅色、手机深色实际刷新并模拟断网。旧复习明细没有评分时刻，回顾不推测当场的复习与掌握徽章。

- 1.1 [#4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4) 已合并。主分支 CI 复检和部署成功，教练只读登录通过，线上 Chromium 首页可操作，`/api/health` 版本与 `6c3c486` 一致、数据库正常。

- 1.1 增加迁移前备份、健康检查与失败回退、手动刷新和教练的[最近更新](https://chinese.alanzhu.dev/updates)。`npm run check` 通过（71 个应用测试、9 个发布测试），本地 Chromium 电脑浅色、手机深色通过。模拟了版本、数据库和身份异常，验证无备份和时间点时禁止迁移。1.3 发布时已确认完成私有 R2 全库备份和读回核对，再执行 0002。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 上课 | 四步流程、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 五级间隔、到期提醒、三档评分和撤销 | 目标句不进复习 |
| 激励 | 三颗星、14 个徽章、四层楼、每周目标、收工庆祝与重看、首次解锁开门 | 学员手机同步 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习和收工，可减少动效 | 学员手机同步 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出和本地恢复 | 趋势、备课建议、周小结 |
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
