# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1 至 4 已完成。** 共六层楼 30 个话题。教练可选带走句和三遍复述，错句本按条数开放小练与搜索。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)阶段 5，5.4
- **下一步：** 手动触发首次周备份，核对真实 R2 演示文件恢复到本地，随后做收尾清单。

## 本轮验证

- 5.4 补充修复。[#33](https://github.com/alanxiaofeifei/Chinese_learning/pull/33) 合并后，主分支 WebKit 有一次切页时设备未关闭，发布被挡住。已核对线上仍是 5.3。用新页面下载被阻塞的测试复现，改成点击离开时立即停麦，覆盖后退、隐藏页面和权限延迟。`npm run check` 211 项、Chromium 和 WebKit 录音各 6 项通过。

- 5.4 每周自动备份数据库，最近 12 份轮换，成长页显示周次、份数和逾期提示。同周重跑不会覆盖已有文件。`npm run check` 211 项通过，Chromium 周备份、成长页、整课 6 项通过。手动检查手机深色和电脑浅色，首屏脚本 gzip 106.27 KB。用本机虚构数据核对过完整恢复、同周重试、12 份轮换、读回失败和私有权限不足时保留旧副本。已核对 5.3 线上最近更新和成长页独白。
- 5.3 [#32](https://github.com/alanxiaofeifei/Chinese_learning/pull/32) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `8511db2` 与主分支一致。

### 上线记录

以下各项已通过检查和 CI，合并并发布后用浏览器核对线上版本。具体测试和验收截图见各项 PR。

- 阶段 1　[1.1 #4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4)、[1.2 #5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5)、[1.3 #6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6)、[1.4 #7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7)、[1.5 #8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8)、[1.6 #9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9)
- 阶段 2　[2.1 #10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10)、[2.2 #11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11)、[2.3 #12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12)、[2.4 #13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13)、[2.5 #14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14)、[2.6 #15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15)、[2.7 #16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16)、[2.8 #17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17)、[2.9 #18](https://github.com/alanxiaofeifei/Chinese_learning/pull/18)
- 阶段 3　[3.1 #19](https://github.com/alanxiaofeifei/Chinese_learning/pull/19)、[3.2 #20](https://github.com/alanxiaofeifei/Chinese_learning/pull/20)、[3.3 #21](https://github.com/alanxiaofeifei/Chinese_learning/pull/21)、[3.4 #22](https://github.com/alanxiaofeifei/Chinese_learning/pull/22)
- 阶段 4　[4.1 #23](https://github.com/alanxiaofeifei/Chinese_learning/pull/23)、[4.2 #24](https://github.com/alanxiaofeifei/Chinese_learning/pull/24)、[4.2 #25](https://github.com/alanxiaofeifei/Chinese_learning/pull/25)、[4.3 #26](https://github.com/alanxiaofeifei/Chinese_learning/pull/26)、[4.4 #27](https://github.com/alanxiaofeifei/Chinese_learning/pull/27)、[4.5 #28](https://github.com/alanxiaofeifei/Chinese_learning/pull/28)、[4.6 #29](https://github.com/alanxiaofeifei/Chinese_learning/pull/29)
- 阶段 5　[5.1 #30](https://github.com/alanxiaofeifei/Chinese_learning/pull/30)、[5.2 #31](https://github.com/alanxiaofeifei/Chinese_learning/pull/31)、[5.3 #32](https://github.com/alanxiaofeifei/Chinese_learning/pull/32)

九项动效截图和录屏见[动效验收](MOTION.md)。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 上课 | 四步流程、选做三遍复述、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 目标句与错句共用五级间隔、每日最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 真实课堂使用反馈 |
| 激励 | 三颗星、16 个徽章、六层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结、每周自动备份 | 线上周备份首轮核对和演练 |
| 内容 | 30 个话题、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 睡前作业、教练真人示范、两分钟每月独白对照 | 真机录音质量 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 还没验证的

- 线上完整走过一场课：流程只在本地走通；线上确认过首页、登录和拒绝错误口令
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

以后改动拿这些数对比：首屏 JS 115 KB、CSS 4 KB、拼音包 143 KB（用到才加载），都是 gzip 后的大小。

## 怎么更新这份文档

每做完一项就改，只写现在的事实，过时的直接删，历史看 git。完成一项时写清：做了什么、用什么命令验证、结果如何。不写线上的学习数据。
