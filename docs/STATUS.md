# 当前状态

更新时间：2026-12-25（越南时间）

**阶段 1 至 4 已完成。** 共六层楼 30 个话题。教练可选带走句和三遍复述，错句本按条数开放小练与搜索。

- 线上：<https://chinese.alanzhu.dev>，合并到 `main` 自动发布
- 当前阶段：[路线图](ROADMAP.md)阶段 5，5.3
- **下一步：** 做 5.4，每周自动备份到私有 R2，保留 12 份并演练恢复。

## 本轮验证

- 5.3 学员在成长页对同一问题录两分钟，当月可重录，往月可切换对照，手机上下排列。两段交替听时保留进度。本地 `npm run check` 共 204 项通过，Chromium 成长页和录音 8 项、WebKit 录音 4 项通过。满 120 秒自动停麦并生成恰好两分钟的本地试听，放弃后无写请求。删除往月录音会显示日期并用三语提醒不能补录。首屏脚本 gzip 106.26 KB。已用线上静态文件配合本机演示核对 5.2 最近更新和教练录音入口。
- 5.2 [#31](https://github.com/alanxiaofeifei/Chinese_learning/pull/31) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `26cfce2` 与主分支一致。

- 5.2 教练可在原错句或目标句旁录一段示范。学员先说，翻开复习答案后再听。与错句绑定的改法改动前必须先移除示范，旧页面和别人的录音都不能覆盖。`npm run check` 203 项、Chromium 录音和练习 5 项、WebKit 录音 3 项通过，首屏脚本 gzip 106.23 KB。5.1 上线前已备份并核对私有桶，生产静态包用无声输入核对过同意、录音和试听，未写入网站。
- 5.1 [#30](https://github.com/alanxiaofeifei/Chinese_learning/pull/30) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `08c93f7` 与主分支一致。

- 5.1 首次录音三语同意，作业先本机试听再保存，私有桶按登录身份播放和删除。`npm run check` 201 项通过，Chromium 整课和录音 3 项、WebKit 录音 2 项通过。首屏脚本 gzip 105.77 KB。手机深色和电脑浅色实测静音流，满 30 秒停，放弃不上传。另已核对线上 4.6 最近更新和复述控件。
- 4.6 [#29](https://github.com/alanxiaofeifei/Chinese_learning/pull/29) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `f6569ef` 与主分支一致。

- 4.6 纠错末尾可选三遍复述，120、90、60 秒，支持暂停、重来和提前换轮。时间到只提示，键盘焦点留在下一步，不自动切换、不写入评分。`npm run check` 189 项通过。复述、错句本、整课和回归共 15 项通过，减少动效下复述也通过。首屏脚本 gzip 105.68 KB。线上静态文件搭配本机演示数据已核对 4.5 最近更新和搜索。 阶段 4 逐项通过，保留旧星星和徽章。复习每天两人合计最多 15 句，校对流程和 29、30、99、100 句边界均有浏览器回归。30 个话题仍为生活 18、工作 12，新增内容逐句看过注音。
- 4.5 [#28](https://github.com/alanxiaofeifei/Chinese_learning/pull/28) 已合并。CI、发布与教练只读登录通过，线上 Chromium 首页可操作，健康检查版本 `dc6c15d` 与主分支一致。

### 上线记录

以下各项已通过检查和 CI，合并并发布后用浏览器核对线上版本。具体测试和验收截图见各项 PR。

- 阶段 1　[1.1 #4](https://github.com/alanxiaofeifei/Chinese_learning/pull/4)、[1.2 #5](https://github.com/alanxiaofeifei/Chinese_learning/pull/5)、[1.3 #6](https://github.com/alanxiaofeifei/Chinese_learning/pull/6)、[1.4 #7](https://github.com/alanxiaofeifei/Chinese_learning/pull/7)、[1.5 #8](https://github.com/alanxiaofeifei/Chinese_learning/pull/8)、[1.6 #9](https://github.com/alanxiaofeifei/Chinese_learning/pull/9)
- 阶段 2　[2.1 #10](https://github.com/alanxiaofeifei/Chinese_learning/pull/10)、[2.2 #11](https://github.com/alanxiaofeifei/Chinese_learning/pull/11)、[2.3 #12](https://github.com/alanxiaofeifei/Chinese_learning/pull/12)、[2.4 #13](https://github.com/alanxiaofeifei/Chinese_learning/pull/13)、[2.5 #14](https://github.com/alanxiaofeifei/Chinese_learning/pull/14)、[2.6 #15](https://github.com/alanxiaofeifei/Chinese_learning/pull/15)、[2.7 #16](https://github.com/alanxiaofeifei/Chinese_learning/pull/16)、[2.8 #17](https://github.com/alanxiaofeifei/Chinese_learning/pull/17)、[2.9 #18](https://github.com/alanxiaofeifei/Chinese_learning/pull/18)
- 阶段 3　[3.1 #19](https://github.com/alanxiaofeifei/Chinese_learning/pull/19)、[3.2 #20](https://github.com/alanxiaofeifei/Chinese_learning/pull/20)、[3.3 #21](https://github.com/alanxiaofeifei/Chinese_learning/pull/21)、[3.4 #22](https://github.com/alanxiaofeifei/Chinese_learning/pull/22)
- 阶段 4　[4.1 #23](https://github.com/alanxiaofeifei/Chinese_learning/pull/23)、[4.2 #24](https://github.com/alanxiaofeifei/Chinese_learning/pull/24)、[4.2 #25](https://github.com/alanxiaofeifei/Chinese_learning/pull/25)、[4.3 #26](https://github.com/alanxiaofeifei/Chinese_learning/pull/26)、[4.4 #27](https://github.com/alanxiaofeifei/Chinese_learning/pull/27)、[4.5 #28](https://github.com/alanxiaofeifei/Chinese_learning/pull/28)

九项动效截图和录屏见[动效验收](MOTION.md)。

## 做到哪了

| 部分 | 现在有 | 还缺 |
| --- | --- | --- |
| 上课 | 四步流程、选做三遍复述、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | 共享屏幕实测 |
| 复习 | 目标句与错句共用五级间隔、每日最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 真实课堂使用反馈 |
| 激励 | 三颗星、16 个徽章、六层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结 | 每周自动备份 |
| 内容 | 30 个话题、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 睡前作业、教练真人示范、两分钟每月独白对照 | 真机录音质量 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 还没验证的

- 线上完整走过一场课：流程只在本地走通；线上确认过首页、登录和拒绝错误口令
- 越南语翻译、产线术语：没有母语者或业内人士看过
- 微信、Teams 共享屏幕时的清晰度和流畅度

## 等负责人

这些不挡开发进度。

- 请在常用手机的系统浏览器里试录、试听、保存、回放、重录和删除。真机麦克风、微信内打开的实际表现和音质待确认。自动测试用的是无声输入。

- **第一晚就做：** 请学员到成长页录一段两分钟独白并保存，以后每月回答同一个问题。这是最能听出进步的对比，以后补不回来
- 请学员看一遍越南语，双方用“这句不对”标记译文、拼音和用词。请熟悉现场的人核对产线术语
- 正式上几晚课，记下哪里卡、哪里没用上

## 基线

以后改动拿这些数对比：首屏 JS 115 KB、CSS 4 KB、拼音包 143 KB（用到才加载），都是 gzip 后的大小。

## 怎么更新这份文档

每做完一项就改，只写现在的事实，过时的直接删，历史看 git。完成一项时写清：做了什么、用什么命令验证、结果如何。不写线上的学习数据。
