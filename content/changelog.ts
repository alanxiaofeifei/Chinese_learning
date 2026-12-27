/** 教练的更新记录，按发布倒序。编号保持唯一，同一天可以更新多次。 */
export const changes = [
  {
    id: "5.21", date: "2026-12-27", title: "听清再确认，五节课从打招呼练到确认交期",
    detail: "十一楼有五张新场景图和十张口语卡。先听真人，再展开「听教练说，选一句」。教练自然地说一句，学员先接话再选。练“很忙”和“很好”、“七八枝”和“七十八枝”，最后打电话问清周五发货还是到货。也修好了部分输入法选完中文后黑板文字消失的问题。",
    to: "/topics#floor-11", action: "去十一楼练听辨", en: "Practice on floor 11", vi: "Luyện nghe ở tầng 11",
  },
  {
    id: "5.20", date: "2026-12-27", title: "点日期，补练前几天的课",
    detail: "「今晚」这周的七天都能点。学员进「复习」、教练进「错句本」，都能按日期翻到以前的课。圆点表示有资料。选一句先说再看答案，展开当天的黑板和反馈。点“更早”“更晚”换一天。加练不限次数，不计分，不影响今日复习。",
    to: "/mistakes#review-dates", action: "按日期复习", en: "Review by date", vi: "Ôn theo ngày",
  },
  {
    id: "5.19", date: "2026-12-27", title: "听真人说，先听懂再接客户的话",
    detail: "在「话题」点「听真人说」。先听不看字幕，猜完看原片，没听清用 0.8 倍慢放。16 题里能看「你好」的实测音高，分清七八件和七十八件，还能对照记者播报和导演原话。每题都能换场景练接话。预习和开聊也能直接听，关掉回到原题，不计分。",
    to: "/listening", action: "听听「你好」", en: "Listen to a greeting", vi: "Nghe lời chào",
  },
  {
    id: "5.18", date: "2026-12-27", title: "用四十秒看懂怎么上课和复习",
    detail: "登录页点封面，跟着一张大猫照片，从看图聊天走到黑板、复习和成长。右上角换语言，配音和字幕跟着换。点书本看对白，选一句重听。影片只在点播放后下载。教练在这里就能看，不用退出登录。",
    to: "/topics/ai-photo", action: "聊聊片中的猫", en: "Meet the cat in the video", vi: "Cùng kể về chú mèo trong video",
  },
  {
    id: "5.17", date: "2026-12-26", title: "跟着亮起来的地方学会用网站",
    detail: "打开网站会出现新手指引。学员可亲手点进学习、看图和复习，教练能试写黑板。忘了按钮在哪儿，就点顶部黄色「新手指引」，用中英越任一种语言查功能。点 × 只关这一次，勾选「下次不再提醒」才记在这台设备上。试带和示例卡不会写入课堂。",
    to: "/#guide", action: "打开新手指引", en: "Open quick tour", vi: "Mở hướng dẫn",
  },
  {
    id: "5.16", date: "2026-12-26", title: "学习和复习放在首页，按钮也有译文了",
    detail: "输口令时，在右上角选中文、English 或 Tiếng Việt，每次只看一种语言。登录后，学员点蓝色「学习」选话题，绿色「复习」看错句和板书。开课后可以直接「进入课堂」。课上 EN 和 VI 可以分别开关，选择与登录页分开保存。",
    to: "/topics", action: "看看三语话题", en: "Browse topics", vi: "Xem chủ đề",
  },
  {
    id: "5.15", date: "2026-12-26", title: "修好了刷新后反复出现的「有新版本」",
    detail: "浏览器拦截访问统计时，可以照常登录、上课。只有本站文件没加载好，且确认网站已换版时，才会提示「有新版本」。课堂不会自动刷新。入口加载失败时可以手动重试，无需清除网站数据。",
    to: "/", action: "回到今晚继续上课", en: "Continue tonight’s lesson", vi: "Học tiếp buổi tối nay",
  },
  {
    id: "5.14", date: "2026-12-26", title: "黑板上写的词，课后换个听众再说",
    detail: "试着在黑板上单独写一行「吃谷」，或在反馈里写「下次试试“吃谷”」。学员回看板书或反馈就能读到例句，点「换个听众」看怎么跟家人说。100 张口语卡都能这样练，歇后语只写上半句也行。自动匹配不调用 AI，不计分。可以去试带的第四步试写。",
    to: "/#coach-practice", action: "去试带里看复习效果", en: "Preview review practice", vi: "Xem thử cách ôn",
  },
  {
    id: "5.13", date: "2026-12-26", title: "换个听众，练 100 句地道说法",
    detail: "在“话题”按类别挑成语、习语、俗语、歇后语、流行表达和网络用语。试试“吃谷”怎么跟家人解释，或接一句“外甥打灯笼”。每课另有两张口语卡，预习和第二步开聊都能点“练一句地道说法”。先自己说，再看例句，换个听众再说一遍。关掉就回到原题，不计分。",
    to: "/topics#natural-expressions", action: "去挑一句地道说法", en: "Choose an expression", vi: "Chọn cách nói",
  },
  {
    id: "5.12", date: "2026-12-26", title: "新开四层，聊文化、兴趣圈、数码和新闻",
    detail: "从七楼到十楼新增 20 节课、20 幅图和 120 句目标句。可以直接选普通话题，不用从一楼重来。去同人展换徽章、看巨猫图辨真假，或在十楼换一条今天的新闻聊。预习和上课都能展开背景，新闻材料附出处，模拟场景有标记。",
    to: "/topics#floor-10", action: "去十楼挑一条新闻", en: "News on floor 10", vi: "Chọn tin ở tầng 10",
  },
  {
    id: "5.11", date: "2026-12-26", title: "晚上六点半，准时开聊",
    detail: "网站改名为「六点半开聊」。登录页和一周小结也换了新名字。网址、口令和上课步骤照旧，以前的课堂、板书和进度都在。",
    to: "/", action: "去看今晚的话题", en: "Tonight’s topic", vi: "Chủ đề tối nay",
  },
  {
    id: "5.10", date: "2026-12-26", title: "学员有疑问，选一句问 AI",
    detail: "学员在首页反馈、课堂黑板或错句答案旁点「问 AI」。选原句或例句，去掉私人信息，问题可以留空。确认后只把这句和问题发给 OpenAI，得到一条例句和一句提示。按量计费，不限次数。普通例句、演示和试带都不调用 AI。",
    to: "/#coach-practice", action: "找到试带第四步的例句", en: "See examples in step 4", vi: "Xem ví dụ ở bước 4",
  },
  {
    id: "5.9", date: "2026-12-26", title: "教练写一句，学员换个场景再说",
    detail: "反馈里写「“总算”用得很自然」，学员回到首页就能看到含“总算”的新例句。也可以从课堂黑板选一句，或在错句本翻答案后点「换一句」。拼音、英文和越南语随时可关。例句由网页自动搭配，不收费，也不算评分。试带第四步可以预览。",
    to: "/#coach-practice", action: "试写反馈看例句", en: "Try feedback and examples", vi: "Thử nhận xét và xem ví dụ",
  },
  {
    id: "5.8", date: "2026-12-26", title: "共享这个标签页，边聊边写黑板",
    detail: "课堂四步下方都能写生词、例句和改法。点「放大」就能让对方看大字，按 Esc 回到原题。停笔后自动保存，学员能看见，请别写私人备注。收工后学员可以从首页回看，往期板书在错句本。想先试一试，点「试带 1 分钟」进第二步，试写不会存档。",
    to: "/#coach-practice", action: "去试带里写黑板", en: "Try the board", vi: "Thử viết bảng",
  },
  {
    id: "5.7", date: "2026-12-25", title: "看十几秒默片，猜一猜，接一句",
    detail: "去“话题”点“短片接话”，试试《谁的眼镜》。画面停下时，先猜他能不能看清，再点“看后半段”。重看时点画面就能暂停，再点继续。演完一人接一句，卡住再看对白示例。9 段都来自 1922 年的喜剧默片《劳工之爱情》，没有声音，也不录音。20 个相关话题的场景图旁可以直接点“看短片”。",
    to: "/topics#short-films", action: "去选短片", en: "Pick a clip", vi: "Chọn phim",
  },
  {
    id: "5.6", date: "2026-12-25", title: "点图里的数字，换个角度聊",
    detail: "点场景图进“看图说话”。试试点橘猫，换你来演等了一天的猫。卡住了再看示例，也能点“只看图”自由发挥。每个话题都有 3 个问题，拼音和译文随时可关。关掉图片，接着聊刚才那一题。",
    to: "/topics/how-was-today#picture-talk", action: "找到门口的橘猫", en: "Find the orange cat", vi: "Tìm mèo vàng bên cửa",
  },
  {
    id: "5.5", date: "2026-12-25", title: "先试带一分钟，再看图开聊",
    detail: "今晚页点“试带 1 分钟”，跟着示例翻答案、勾句子、记错句、写反馈。试带随时能退出，不写入课堂。正式上课先接通视频、共享页面，点“开聊”，每一步都有下一步提示。30 个话题都配了场景图，点图就能放大。",
    to: "/#coach-practice", action: "找到试带按钮", en: "Try coaching", vi: "Dạy thử",
  },
  {
    id: "finish-summary", date: "2026-12-25", title: "上线总结和今晚的用法",
    detail: "六层楼、30 个话题，课堂、复习、录音和周备份都已上线。请学员今晚录下两分钟独白，下月就能对着听。",
    to: "/growth#monthly-title", action: "看本月独白", en: "This month’s story", vi: "Bài nói tháng này",
  },
  {
    id: "finish", date: "2026-12-25", title: "键盘评分后直接到下一句",
    detail: "首页更快，标题自带拼音，断网可以原地重试。用键盘评分后，读屏会接着读出下一句，写笔记时光标留在原处。浅色和深色下的星星、提示文字和按钮边框都更清楚，空心和实心也能区分还没拿到和已经拿到的星星。",
    to: "/mistakes", action: "去错句本", en: "Review notebook", vi: "Sổ ôn tập",
  },
  {
    id: "5.4", date: "2026-12-25", title: "每周自动备份，成长页能查到最近一份",
    detail: "每周一凌晨将数据库备份到私有存储，保留最近 12 份。教练在成长页能看到最近备份是哪一周、保留了几份，逾期会有提醒。语音文件单独存放，删除后不能靠备份找回。录音时点链接切页或后退都会立即停麦，不会自动上传。",
    to: "/growth", action: "看周备份状态", en: "Weekly backup status", vi: "Tình trạng sao lưu tuần",
  },
  {
    id: "5.3", date: "2026-12-25", title: "每月两分钟，把新旧两段放在一起听",
    detail: "在成长页回答同一个问题。学员每月可以留一段两分钟以内的独白。两个人都能选以前的月份回听，和本月对比。切换播放时会暂停另一段，保留进度。",
    to: "/growth#monthly-title", action: "比较每月独白", en: "Compare recordings", vi: "So sánh bản ghi",
  },
  {
    id: "5.2", date: "2026-12-25", title: "给错句和目标句留下真人示范",
    detail: "在话题的目标句、回顾里的错句旁展开“录示范音”。学员复习时先试着说，翻开答案后点“听示范”。教练重录前可以试听，删除录音会移除文件。",
    to: "/topics", action: "选个话题录示范", en: "Record a model phrase", vi: "Chọn chủ đề để thu âm mẫu",
  },
  {
    id: "5.1", date: "2026-12-25", title: "学员能在回顾页录睡前作业",
    detail: "从今晚或成长页点开已收工的课，在睡前作业下面录最多 30 秒。看过三语说明并同意后才开麦，先在手机上试听，点保存才上传。登录后双方能听，只有录音本人能重录和删除。",
    to: "/growth#lesson-history", action: "找一场已收工的课", en: "Completed lessons", vi: "Buổi học đã xong",
  },
  {
    id: "4.6", date: "2026-12-25", title: "纠错后，试着把故事越讲越短",
    detail: "打开课堂的“纠错”，在错句下面展开“同一件事讲三遍”。用两分钟讲全，九十秒换上新说法，最后一分钟讲重点。时间到了不会打断，也可以直接收工。",
    to: "/", action: "回今晚的课", en: "Tonight’s lesson", vi: "Buổi học tối nay",
  },
  {
    id: "4.5", date: "2026-12-25", title: "错句满一百句就能搜",
    detail: "在错句本里搜原话、改法或说明，也能按类型缩小范围。到期的句子要再点一下才展开，避免提前看见答案。搜索词只留在当前页面。",
    to: "/mistakes#all-notes", action: "打开错句本", en: "Open notebook", vi: "Mở sổ ôn tập",
  },
  {
    id: "4.4", date: "2026-12-25", title: "用自己的错句练五分钟",
    detail: "错句本满 30 句后，复习卡下面出现专项小练。前两轮各两分钟，先补空，再换种说法。最后一分钟用两句讲一个故事。可以暂停，不改评分。",
    to: "/mistakes#drill-name", action: "去错句本", en: "Review notebook", vi: "Sổ ôn tập",
  },
  {
    id: "4.3", date: "2026-12-25", title: "闯关楼多了两层，新增十个话题",
    detail: "五楼练夸人、婉拒和谈交期，六楼聊童年、压力、两地习惯，也练主持会议。每个新话题有六句目标句，收工时可挑三句带走。新内容还没校对，遇到问题可点“这句不对”。",
    to: "/topics", action: "逛五楼和六楼", en: "Floors 5 and 6", vi: "Tầng 5 và tầng 6",
  },
  {
    id: "4.2", date: "2026-12-25", title: "点“这句不对”，把待改位置记下来",
    detail: "预习、上课和复习时，两个人都能标记中文、拼音或翻译。教练从闯关页打开待改清单，一键复制。一起聊过、处理完所有问题后，教练可以在话题页确认校对完成。",
    to: "/topics", action: "查看话题和待改清单", en: "Topics and reports", vi: "Chủ đề và báo lỗi",
  },
  {
    id: "4.1", date: "2026-12-25", title: "收工挑三句，复习每天最多 15 句",
    detail: "教练收工时可选最多三句带走。明天起，先看越南语和英文，试着说中文。错句和目标句共用每天的份额，多出的顺延，完成当天这份就能拿温故星。",
    to: "/mistakes", action: "看今天的复习", en: "Today’s review", vi: "Bài ôn hôm nay",
  },
  {
    id: "3.4", date: "2026-12-25", title: "把一周的好句和变化放进一张卡",
    detail: "打开成长页的“一周小结”，按周看聊了几晚、哪些句子满 30 天没再犯、用过的好句和下周留意的地方。截图前可自己换句子，分享卡始终保留中英越三语。",
    to: "/growth#weekly-summary", action: "挑一周看小结", en: "Choose a week", vi: "Chọn một tuần",
  },
  {
    id: "3.3", date: "2026-12-25", title: "四张图看清聊天和复习的变化",
    detail: "在成长页看每周晚数、听的人要猜多少、复习一次过和各类错句。每张图都能展开表格。样本少时只列次数，空档不连线。",
    to: "/growth#chart-nights", action: "展开成长图表", en: "View progress charts", vi: "Xem biểu đồ tiến bộ",
  },
  {
    id: "3.2", date: "2026-12-25", title: "开聊前，两分钟备好课",
    detail: "教练首页把到期复习、又犯过的句子、最近常见的两类错误、上次的提醒和没用上的目标句放在一起。记录还少时不会硬给建议。",
    to: "/#prep", action: "查看今晚备课", en: "Tonight’s prep", vi: "Soạn bài tối nay",
  },
  {
    id: "3.1", date: "2026-12-25", title: "成长页现在区分“掌握”和“真改了”",
    detail: "掌握满 30 天、期间没有记到复发的句子单独列出。同一天聊两场算一晚，地道说法去重，超过两小时的场次会标出并排除时长。",
    to: "/growth", action: "看看成长记录", en: "See progress", vi: "Xem tiến bộ",
  },
  {
    id: "2.9", date: "2026-12-25", title: "学员手机跟上课堂",
    detail: "学员打开正在聊的课堂，教练勾上目标句后，手机也能看到最新计数和地道星。收工后会自动看到星星和反馈，不用手动刷新。",
    to: "/", action: "回今晚", en: "Tonight", vi: "Tối nay",
  },
  {
    id: "2.8", date: "2026-12-25", title: "闯关解锁时，门会打开",
    detail: "同一层聊完三个不同的普通话题，闯关任务就开门了。每台设备上每个身份第一次看到时播一次，之后可直接点进任务。",
    to: "/topics", action: "看看闯关任务", en: "See challenges", vi: "Xem thử thách",
  },
  {
    id: "2.7", date: "2026-12-25", title: "收工啦，看看哪扇窗亮了",
    detail: "收工后星星依次亮起，新拿到的徽章和当晚的那扇窗会一起留下。随时可以跳过，回到“成长”里的任何一晚也能重看。",
    to: "/growth#lesson-history", action: "挑一晚重看", en: "Replay a lesson", vi: "Chọn một buổi để xem lại",
  },
  {
    id: "2.6", date: "2026-12-25", title: "翻卡看答案，评分看去向",
    detail: "复习时先说出来，再点“看答案”。脱口而出的卡片向上升级，没想起来的落回下方，提示后说对的移到一旁。评错了可以撤销。",
    to: "/mistakes", action: "去复习", en: "Review", vi: "Ôn tập",
  },
  {
    id: "2.5", date: "2026-12-25", title: "记下哪句，抬眼就能确认",
    detail: "保存后，原话和改法会出现在“今晚 N 句”下面，光标回到原话框。点“又犯了”的句子也能在这堂课的纠错和回顾里找到。",
    to: "/", action: "回今晚", en: "Tonight", vi: "Tối nay",
  },
  {
    id: "2.4", date: "2026-12-25", title: "勾到第三句，地道星到手",
    detail: "课堂里勾选的句子会做标记，数字跟着跳一格。用上三句时就能看到地道星。误勾或保存失败时，计数和星星也会一起改回来。",
    to: "/", action: "回今晚", en: "Tonight", vi: "Tối nay",
  },
  {
    id: "2.3", date: "2026-12-25", title: "提问换方向，按钮留在原地",
    detail: "在课堂的“开聊”里，下一题从右边进，上一题从左边进。换到长问题时按钮仍在手指下，连续切换也能接着聊。",
    to: "/", action: "回今晚", en: "Tonight", vi: "Tối nay",
  },
  {
    id: "2.2", date: "2026-12-25", title: "开聊时，话题标题跟着你",
    detail: "从今晚或话题预习进入课堂，同一个标题会移到上方，拼音也会一起保留。点“继续”也能接着聊。",
    to: "/", action: "回今晚看看", en: "See tonight’s plan", vi: "Xem kế hoạch tối nay",
  },
  {
    id: "2.1", date: "2026-12-25", title: "换页更容易跟上",
    detail: "点“闯关”或“成长”时，正文会短暂滑入，导航仍可用。打开系统的“减少动态效果”后会直接显示新页面。",
    to: "/topics", action: "看看闯关大楼", en: "Explore topics", vi: "Khám phá chủ đề",
  },
  {
    id: "1.6", date: "2026-12-25", title: "收工后也能补记",
    detail: "从“成长”打开某一晚，点“修改这场记录”就能改反馈、改听感或补勾句子。删除误开的场次前，先看会少哪些星星和徽章。错句和复习记录会保留。",
    to: "/growth#lesson-history", action: "找一场回顾", en: "Revisit a lesson", vi: "Xem lại một buổi học",
  },
  {
    id: "1.5", date: "2026-12-25", title: "评错了，可以撤销",
    detail: "在复习卡上方点“撤销刚才的评分”，会恢复这句原来的等级和复习日期。教练可在成长页下载全部学习记录，请把文件保存在私人设备上。",
    to: "/growth", action: "去成长页下载", en: "Export from Progress", vi: "Tải ở mục Tiến bộ",
  },
  {
    id: "1.4", date: "2026-12-25", title: "每次上线前，先演练一整堂课",
    detail: "演练用编造的记录，覆盖手机复习、教练带聊、断网、刷新和收工。演示内容不会出现在你们的记录里。",
    to: "/growth", action: "查看自己的记录", en: "My history", vi: "Lịch sử của tôi",
  },
  {
    id: "1.3", date: "2026-12-25", title: "旧错句又出现了，点一下就能记",
    detail: "在“记错句”里输入几个字，点相近句子旁的“又犯了”，明天重新练。收工时可选“今晚听她说话，我要猜多少”，不影响星星。错句本也能看到上次是谁评的。",
    to: "/mistakes#all-notes", action: "打开错句本", en: "Open notebook", vi: "Mở sổ ôn tập",
  },
  {
    id: "1.2", date: "2026-12-25", title: "刷新后，接着刚才的问题聊",
    detail: "切换步骤或刷新，正在聊的问题和没交的反馈会留在这台设备上。收工或放弃后自动清除。断网时没存上的勾选会退回，旧回顾也只显示当晚新拿到的徽章。",
    to: "/", action: "继续上课", en: "Resume lesson", vi: "Tiếp tục học",
  },
  {
    id: "1.1", date: "2026-12-25", title: "上课时，自己决定什么时候刷新",
    detail: "旧页面加载不到新版文件时，会提示“有新版本”。可以先聊完，再点刷新。以后每次更新都会在这里写清楚怎么用。",
    to: "/", action: "回到今晚", en: "Back to tonight", vi: "Về tối nay",
  },
] satisfies { id: string; date: string; title: string; detail: string; to: string; action: string; en: string; vi: string }[];

export const latestChange = changes[0]!.id;
