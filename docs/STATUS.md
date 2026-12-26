# 当前状态

更新时间为 2026 年 12 月 26 日（越南时间）。

**阶段 1 至 5 和收尾已完成。课后改进做到 5.13，开课时间为晚上六点半。** [打开网站](https://chinese.alanzhu.dev) · [教练查看最近更新](https://chinese.alanzhu.dev/updates) · [上线总结和验收](REPORT.md)

**下一步**　先在[同人展](https://chinese.alanzhu.dev/topics/pin-trade#natural-expressions)试一张卡，听听学员会怎么向家人解释“吃谷”。新闻课可换成当周有出处的消息。越南语只做了[试课规划](VIETNAMESE-PLAN.md)，等负责人明确说开始。阶段 6 未开始。

## 说给谁听

- 5.13 [地道说法](https://chinese.alanzhu.dev/topics#natural-expressions)可按六类选词。50 课各有两张卡，包括 22 个成语、18 个习语、14 条俗语、11 条歇后语、17 个流行表达和 18 个网络用语。每张都有场景、三语情境、例句、场合说明和换个听众的说法。预习和开聊时只显示本课的两张，关掉回到原题。[带聊方法](METHOD.md#一分钟换个听众)。
- 卡片按需加载。访客可以读，学员和教练可以按句标记。正常翻卡不请求 AI，不保存答案、录音或评分，不计入星星和复习。原有 280 句目标句和记录都保留，数据库结构不变。
- 越南语只写了文档，教练可在“最近更新”打开。包括 12 个当地选题、两段试课对话、称呼、口音和材料更新方法。没有交换登录权限，也没有增加越南语站、数据表或课程入口。
- 本地 `npm run check` 通过 360 项应用与接口测试和 39 项脚本测试。核对“连轴转”“摸不着头脑”“长得”“重做”等读音。收窄“只跟熟人”的规则后，“这只跟那只”仍读 zhī。对比上一版 1,603 条课文、看图问答和短片对白，原有注音没有变化。
- 100 张卡逐一走完 300 个画面，核对插图、三语情境、例句、用法、改说法和校对位置。另查 53 个手机、平板、电脑界面，axe-core 通过。在 320 像素宽、字体 125% 时发现长句让操作栏多出 6 像素，现会收起次要文字，换听众时滚到新例句。复测横竖屏和 100% 至 175% 字号的 120 个画面，未见横向溢出。Linux 读屏接口下 11 个画面的 111 个按钮和链接都有名称。
- 本地临时数据库中，学员标记“换个听众”的越译，教练看到原文、译文和位置，确认后学员侧清单同步。教练也能标记词目拼音，板书、第 2 题和错句都保留。用虚构课堂模拟两种身份、两种屏宽从 5.12 升级，草稿和语言设置保留。空库和演示库各点开 40 个更新入口，焦点和跳转位置正确。
- 首次测收工动效遇到一次 117 毫秒的长任务。按原阈值连续复测三轮，手机和电脑共六次均在 2.112 秒以内，没有长任务和布局偏移。慢网手机三种身份共九次，1.950 至 2.762 秒内切换语言生效。模拟千场课、五千句和三万次复习，教练和学员首页分别用时 902 和 647 毫秒。
- Chromium 和 WebKit 各通过 5 项口语卡测试，覆盖歇后语、分类、切换语言、课堂键盘操作、校对、断网和小屏大字。同时运行多组浏览器时，WebKit 的既有校对用例有一次超时，单独重跑通过。没有改测试时限。[5.13 合并记录](https://github.com/alanxiaofeifei/Chinese_learning/pulls?q=is%3Apr+5.13+in%3Atitle) · [主分支检查和发布](https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/ci.yml?query=branch%3Amain) · [线上版本](https://chinese.alanzhu.dev/api/health)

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
| 上课 | 教练试带、四步流程和下一步提示、同页黑板和放大、选做三遍复述、问题卡、追问、勾目标句、随时记错句、本机草稿、断网撤回勾选、收工后修订和误开场次确认删除 | Meet 双端共享实测 |
| 复习 | 回看板书、根据反馈生成三语例句、学员确认后问 AI（不限次数）、目标句与错句共用五级间隔、每日评分最多 15 句、三档评分和撤销、五分钟专项小练、百句后搜索 | 实际提问和课堂反馈 |
| 激励 | 三颗星、20 个徽章、十层楼、每周目标、收工庆祝与重看、首次解锁开门 | 共享屏幕实测 |
| 动效 | 切页、标题跟进、换题、目标句勾选、记错句、复习、收工、解锁和手机同步，可减少动效 | 真机验证 |
| 数据 | 场次、板书、听感、错句、复发、复习明细、教练导出、本地恢复、成长统计、图表、备课卡和周小结、每周自动备份 | 持续观察定时任务 |
| 内容 | 50 个图文话题、150 个看图问题、280 句目标句、100 张口语卡、9 段默片练习、三语、拼音、逐句标记和教练待改清单 | 母语者及业内人士校对 |
| 声音 | 睡前作业、教练真人示范、两分钟每月独白对照 | 真机录音质量 |
| 质量 | 私有 R2 备份、发布演练、线上检查、演示数据和浏览器测试 | 真机和共享屏幕验证 |

## 等负责人

- 学员下次复习时，可选一句不含私人信息的句子试“问 AI”，核对越南语和提示是否有用。真实模型输出、账户可用余额和通话分享效果需在实际使用时确认。发布验收不代学员发送付费问题。
- 如果本月还没有录过，请学员到[每月两分钟](https://chinese.alanzhu.dev/growth#monthly-title)录下同题独白，试听后再保存。以后每月对着听，缺席月份无法补录。
- 用常用手机的系统浏览器确认麦克风、音质、试听、保存、播放、重录和删除。自动测试使用无声输入。微信内若无法录音，用系统浏览器打开。
- 继续用几晚，留意哪些步骤打断聊天。用常用手机或微信、Google Meet 共享 Chrome 标签页，确认文字、黑板大字、看图题号、短片暂停画面、动效和手机同步。读屏信息已通过浏览器和 Linux 无障碍接口核对，日常设备上的实际朗读体验待确认。
- 请学员看一遍越南语，熟悉现场的人核对行业用语。译文、拼音或用词有问题，两人都能点“这句不对”。
- 公开仓库若连续 60 天没有活动，GitHub 可能暂停定时任务。成长页提示周备份逾期时，请检查是否需要重新启用并手动运行，见[部署说明](DEPLOY.md#每周自动备份)。

## 体积基线

5.13 本地构建通过。按 `node scripts/size.mjs` 的方式计算 gzip 大小，首屏 JS 为 118.54 KB，CSS 为 11.57 KB，按需拼音词典为 144.33 KB。口语卡入口为 0.97 KB，题库为 50.05 KB，练习界面为 1.94 KB 脚本和 1.51 KB 样式。看图问题另加载 37.81 KB 脚本和 1.30 KB 样式。黑板、例句卡和提问弹窗的脚本分别为 1.59、40.93、3.07 KB。点击播放后只下载所选片段的一种格式，单个视频小于 2 MB。

## 怎么更新这份文档

只写当前事实。完成一项时说明做了什么、用什么命令验证、结果如何。历史看 git，不写线上的学习内容。
