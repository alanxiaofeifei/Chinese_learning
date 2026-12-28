import type { Line } from "../../content/types.ts";
import { type Audience, words as t } from "./lang.ts";

interface Note {
  name: Line;
  how: Line;
  who?: Audience | "member";
}
const item = (name: Line, how: Line, who?: Note["who"]) => ({ name, how, who });

const sections = [
  {
    title: t("首页与导航", "Getting around", "Trang chủ và điều hướng"),
    items: [
      item(t("首页语言", "Sign-in language", "Ngôn ngữ trang đăng nhập"),
        t("右上角选中文、英文或越南语。一次只显示一种，输入的口令不变。", "Choose one language at the top right. Your passcode stays in place.", "Chọn một ngôn ngữ ở góc trên bên phải. Mật khẩu đã gõ vẫn còn."), "guest"),
      item(t("介绍片、声音与对白", "Intro video, sound and transcript", "Video giới thiệu, âm thanh và lời thoại"),
        t("点封面播放。切换首页语言，配音和字幕一起换。点画面暂停或继续，拖进度条快进，点喇叭静音，点书本选一句重听。方框放大，× 收起。", "Tap the picture to play. Changing the page language switches both speech and captions. Tap to pause or resume, drag to seek, use the speaker to mute or the book to replay a line. Expand for full screen or close with ×.", "Bấm vào ảnh để xem. Đổi ngôn ngữ trang chủ để đổi cả tiếng và phụ đề. Bấm hình để dừng hoặc phát tiếp, kéo để tua, bấm loa để tắt tiếng, bấm sách để nghe lại một câu. Bấm khung để phóng to, × để đóng.")),
      item(t("口令与进来聊", "Passcode and Sign in", "Mật khẩu và Đăng nhập"),
        t("有账号就填学员账号和密码。教练或只有口令的学员留空账号。先接通视频，再进网站。", "Enter your student username and password. Coaches and anyone with just a passcode leave the username blank. Join your video call separately.", "Nhập tên đăng nhập và mật khẩu. Người hướng dẫn và học viên chỉ có mật khẩu để trống tên đăng nhập. Gọi video ở ứng dụng khác."), "guest"),
      item(t("免登录看话题", "Browse without signing in", "Xem trước khi đăng nhập"),
        t("从口令框下方或顶部的「话题」开始。课堂、复习、成长登录后可用。", "Use the link below the passcode or choose Topics. Sign in for class, Review and Progress.", "Bấm liên kết dưới ô mật khẩu hoặc chọn Chủ đề. Đăng nhập để vào lớp, ôn bài và xem tiến bộ."), "guest"),
      item(t("学员管理与学习进度", "Students and progress", "Quản lý học viên và tiến bộ"),
        t("先暂停共享屏幕。点「学员管理」查看名单，添加学员后私下告诉对方账号和密码。点「进入课堂」或「学习进度」切换到该学员。开课前请核对当前学员。", "Pause screen sharing. Open Manage students to add a learner. Share the username and password privately. Choose Classroom or Progress for that student. Check the selected name before teaching.", "Tạm dừng chia sẻ màn hình. Mở Quản lý học viên để thêm người học. Gửi riêng tên đăng nhập và mật khẩu. Chọn Vào lớp hoặc Tiến bộ rồi kiểm tra đúng tên trước khi dạy."), "coach"),
      item(t("刷新进度与待复习", "Refreshing progress and due items", "Cập nhật tiến độ và câu cần ôn"),
        t("点「刷新进度」看最新统计。复习次数不含已撤销的评分。「待复习」是全部到期句，「今晚」每天最多安排 15 句评分。", "Refresh updates the counts. Reviews exclude undone ratings. Due includes all pending sentences, while Tonight offers up to 15 ratings per day.", "Bấm Cập nhật để xem số liệu mới. Lượt ôn không tính các lần chấm đã hoàn tác. Cần ôn tính mọi câu đến hạn, còn Tối nay cho chấm tối đa 15 câu mỗi ngày."), "coach"),
      item(t("账号设置与重设密码", "Accounts and passwords", "Tài khoản và mật khẩu"),
        t("在学员卡片点「账号设置」可改名、改账号或重设密码。停用后学员不能登录，进度保留。新账号默认关闭 AI 短建议，需要时单独开启，按量计费。", "Use Account on a student card to edit names or reset the password. Pausing access keeps progress. AI tips are off for new students and cost money when used.", "Chọn Tài khoản để sửa tên hoặc đặt lại mật khẩu. Tạm khóa đăng nhập vẫn giữ tiến độ. Gợi ý AI mặc định tắt cho học viên mới và có tính phí khi sử dụng."), "coach"),
      item(t("今晚与进入课堂", "Tonight and Join lesson", "Tối nay và Vào lớp"),
        t("点站名或「今晚」回首页。开课后点上方的「进入课堂」。还没开课就点「先预习」。", "Tap the site name or Tonight to return home. Choose Join lesson when class starts, or Preview beforehand.", "Bấm tên trang hoặc Tối nay để về trang chủ. Bấm Vào lớp khi đã bắt đầu, hoặc Xem trước khi chờ."), "learner"),
      item(t("学习与复习", "Learn and Review", "Học và Ôn tập"),
        t("今晚页蓝色入口看图学新课，绿色入口练旧句，数字是今天要练的句数。", "On Tonight, blue opens picture lessons. Green opens Review. The number shows how many are due.", "Ở Tối nay, ô xanh dương để học bài mới, ô xanh lá để ôn. Con số là số câu cần ôn hôm nay."), "learner"),
      item(t("今晚与备课", "Tonight and Prepare", "Tối nay và Soạn bài"),
        t("点站名回首页。「备课」跳到备课卡，查看到期句、反复出错的说法和上次反馈。", "Tap the site name for home. Prepare jumps to due notes, recurring errors and the last comment.", "Bấm tên trang để về trang chủ. Soạn bài dẫn đến các câu cần ôn, lỗi thường lặp lại và nhận xét lần trước."), "coach"),
      item(t("拼音、EN、VI", "Pinyin, EN and VI", "Phiên âm, EN và VI"),
        t("进话题或课堂后，三个开关各自控制拼音、英文和越南语。中文保留，选择记在本机。", "In lessons, each switch controls its own hints. Chinese stays on. Your choices are saved on this device.", "Trong bài học, từng nút bật tắt riêng phiên âm, tiếng Anh hoặc tiếng Việt. Tiếng Trung luôn hiện. Máy sẽ nhớ lựa chọn.")),
      item(t("新手指引与提醒", "Quick tour and reminders", "Hướng dẫn và nhắc nhở"),
        t("跟着亮起的区域点。左箭头返回，× 或 Esc 关闭。勾选只关闭本机当前身份的提醒，重新打开后可取消勾选。", "Follow the spotlight. Go back with the arrow. Close with × or Esc. The checkbox is for this role on this device. Reopen to untick it.", "Bấm theo vùng sáng. Mũi tên quay lại, × hoặc Esc để đóng. Ô chọn chỉ áp dụng cho vai trò này trên máy này. Mở lại để bỏ chọn.")),
      item(t("退出登录", "Sign out", "Đăng xuất"),
        t("页面底部可查身份和退出。共用设备上用完请退出。", "Check your role and sign out at the bottom, especially on a shared device.", "Xem vai trò và đăng xuất ở cuối trang, nhất là khi dùng chung máy."), "member"),
    ],
  },
  {
    title: t("学习与话题", "Topics and lessons", "Chủ đề và bài học"),
    items: [
      item(t("楼层、窗户和闯关", "Floors, windows and challenges", "Tầng, cửa sổ và thử thách"),
        t("点楼层找主题，点窗户预习。聊完一课亮一扇窗。每层聊完三个不同的普通话题就能闯关。锁着也能先看。", "Choose a floor, then a window to preview. Finish three different regular lessons on that floor to unlock its challenge. Locked lessons can still be previewed.", "Chọn tầng rồi bấm một cửa sổ để xem trước. Học xong ba bài thường khác nhau cùng tầng để mở thử thách. Vẫn có thể xem trước bài bị khóa.")),
      item(t("看图说话", "Picture talk", "Nói theo tranh"),
        t("点图放大，点数字或「换一题」。先自己说，再看示例。「只看图」隐藏问题，「回到问题」恢复。", "Open a picture and tap a number or Next. Speak before revealing the example. Hide the prompts with Picture only and bring them back when ready.", "Mở tranh rồi bấm số hoặc đổi câu hỏi. Tự nói trước khi xem mẫu. Chọn Chỉ xem tranh để ẩn câu hỏi, rồi quay lại khi cần.")),
      item(t("听真人说、听力和发音", "Real voices, listening and pronunciation", "Nghe người thật và luyện phát âm"),
        t("在话题、预习或开聊点「听真人说」。点播放先听，可用 0.8× 慢放。选一个答案或直接看原话，再看原片、练接话。用下拉框换题，课上点 × 就能回到原处。", "Open Real voices in Topics, preview or class. Play at normal speed or 0.8×. Choose an answer or reveal the line, then watch and try a reply. Pick another lesson from the list or close with × to return to class.", "Mở Nghe người thật ở Chủ đề, phần xem trước hoặc trong lớp. Nghe tốc độ thường hoặc 0,8×. Chọn đáp án hoặc xem lời thoại, rồi xem đoạn phim và thử đáp lại. Chọn bài khác trong danh sách, bấm × để về lớp.")),
      item(t("十二楼 · 聊中国菜", "Floor 12 · Chinese food", "Tầng 12 · Chuyện món Hoa"),
        t("点快捷入口「聊中国菜」，看面点、包子和早茶。点图里数字练接话。聊过本层三课后，教练可以开西安小吃闯关。", "Use the Chinese food shortcut for steamed buns and morning tea. Tap a number in a picture to practise a reply. Three lessons here unlock the Xi’an snack challenge.", "Chọn lối tắt Món Hoa để học về bánh bao và trà sáng. Bấm số trên tranh để đối đáp. Học xong ba bài ở tầng này sẽ mở thử thách món ăn vặt Tây An.")),
      item(t("八大菜系图菜单与看图猜菜", "Eight cuisines and Guess the dish", "Tám trường phái ẩm thực và Đoán món ăn"),
        t("点快捷入口「八大菜系」，再打开图菜单。挑一道菜看口味，先回答，再点「看接话示例」。点「下一道」换菜，回菜单可藏起菜名。上课时也能在原页打开。", "Choose Eight cuisines, then open the menu. Pick a dish. Answer aloud before Show a reply. Next changes dishes. Return to the menu to hide the names. It works in class too.", "Chọn 8 trường phái rồi mở thực đơn. Chọn món, nói thử rồi bấm Xem câu đáp mẫu. Bấm Món sau để đổi món, về thực đơn để ẩn tên. Cũng dùng được khi học trực tiếp.")),
      item(t("原声跟读 · 重庆火锅、肉夹馍和中餐", "Real voices · Hot pot, roujiamo and Chinese food", "Nói đuổi · Lẩu, bánh kẹp thịt Tây An và món Hoa"),
        t("在十二楼预习页点「原声跟读」旁的菜名。听食客、厨师或受访者说话。练完点「回到本课」，练习询问口味和忌口。", "In a floor 12 preview, pick a title by Shadow a clip. Listen to diners, a chef or an interview. Tap Back to lesson to ask about preferences and dietary needs.", "Trong bài xem trước tầng 12, bấm tên cạnh Nói đuổi theo bản gốc. Nghe thực khách, đầu bếp hoặc khách mời rồi bấm Quay lại bài học để hỏi về khẩu vị và món kiêng.")),
      item(t("十一楼 · 听教练说，选一句", "Floor 11 · Listen to your coach", "Tầng 11 · Nghe người hướng dẫn"),
        t("在预习或开聊展开「听教练说，选一句」。教练任选 A 或 B 自然地说。先接话，再选听到的句子看提示和示例。开拼音看常见听感，点「再来一轮」收起示例。不计分。", "In a preview or during the conversation, open Listen to your coach. The coach says A or B. Reply before picking a line for a tip and an example. Turn on Pinyin to see how it can sound. Try again hides the example. No scores.", "Khi xem trước hoặc trò chuyện, mở Nghe người hướng dẫn. Người hướng dẫn nói câu A hoặc B. Hãy đáp lại rồi chọn câu vừa nghe để xem gợi ý và ví dụ. Bật phiên âm để xem cách đọc thường nghe. Bấm Thử lại để ẩn ví dụ. Không tính điểm.")),
      item(t("短片接话", "Film dialogue", "Luyện thoại phim"),
        t("在话题页选短片，播放后等画面自动停。猜下一句，再看后半段。可暂停、继续、重看或换短片。", "Choose a clip on Topics. When it pauses, guess the next line. Continue to see the ending. Pause, replay or pick another clip.", "Chọn phim ở Chủ đề. Khi phim tự dừng, hãy đoán câu tiếp theo rồi xem đoạn kết. Có thể tạm dừng, xem lại hoặc đổi phim.")),
      item(t("地道说法与换个听众", "Expressions and audiences", "Cách nói tự nhiên và người nghe"),
        t("按类别挑一句，先猜用法或下半句，再看例句。换个听众，想想对朋友和同事分别怎么说。用前后箭头换卡。", "Pick a category and a phrase. Guess the usage or ending, then reveal the example. Try saying it to a friend and a colleague. Use the arrows for more cards.", "Chọn loại rồi chọn câu. Đoán cách dùng hoặc vế sau, rồi xem ví dụ. Thử đổi cách nói với bạn bè và đồng nghiệp. Bấm mũi tên để đổi thẻ.")),
      item(t("目标句、追问和作业", "Phrases, follow-ups and homework", "Câu mẫu, câu hỏi mở rộng và bài tập"),
        t("预习页往下看开场问题和目标句。自己换个说法，最后用作业题练一遍。", "Scroll down the preview for prompts and phrases. Rephrase one, then try the homework question.", "Cuộn xuống trong bài xem trước để đọc câu hỏi và câu mẫu. Nói lại theo cách của bạn rồi thử câu hỏi bài tập.")),
      item(t("这句不对", "Report a line", "Báo lỗi một câu"),
        t("点句子旁的标记，选哪里有问题。关掉可继续练，教练会在待改清单里看到。", "Flag a line and choose what seems wrong. Close to continue. The coach will find it in Reports.", "Bấm nút báo lỗi bên câu và chọn chỗ chưa đúng. Đóng để luyện tiếp. Người hướng dẫn sẽ thấy trong danh sách lỗi."), "member"),
    ],
  },
  {
    title: t("影子跟读", "Shadowing", "Nói đuổi"),
    items: [
      item(t("换课文、原声与来源", "Switch text and credits", "Đổi bài và nguồn"),
        t("点「跟读」或新手指引的快捷入口。在「换课文」选一段真人原声，点「跟读提示与来源」看原视频。", "Choose Shadow in the menu or Shadowing in the tour. Switch text has real speakers. Open Tips & credits for the original video.", "Mở Nói đuổi ở thanh trên hoặc lối tắt trong Hướng dẫn. Bấm Đổi bài để chọn giọng thật. Mở Cách luyện và nguồn để xem video gốc.")),
      item(t("单句、三遍与无限循环", "One line, 3 times and Loop", "Từng câu, 3 lần và lặp mãi"),
        t("点一句播放，落后半拍跟着说。选「3 遍」每句重复三次，选「循环」一直重复，换句直接点下一句。", "Tap a line and follow a beat behind. Choose 3 times or Loop to keep repeating. Tap another line to switch.", "Bấm một câu rồi nói đuổi chậm hơn nửa nhịp. Chọn 3 lần hoặc Lặp mãi. Bấm câu khác để đổi.")),
      item(t("语速与间隔", "Speed and gap", "Tốc độ và khoảng nghỉ"),
        t("拖动滑块调语速（0.6 到 1.25 倍）和停顿（0 到 5 秒）。先听慢速，再回到原速。设置会记在当前浏览器。", "Drag to change speed (0.6–1.25×) and gap (0–5 seconds). Start slow and return to normal. This browser remembers your settings.", "Kéo để đổi tốc độ (0,6–1,25 lần) và khoảng nghỉ (0–5 giây). Nghe chậm rồi trở lại tốc độ thường. Trình duyệt này ghi nhớ lựa chọn.")),
      item(t("全文连读、暂停与停止", "Play all, pause and stop", "Đọc cả bài, tạm dừng và dừng hẳn"),
        t("从第一句开始连读，自动跳过待配音的句子。循环时整篇重来。双竖线暂停，三角继续，方块停止。", "Play from the beginning, skipping lines with no audio. Loop repeats the text. Pause with the two bars, resume with the triangle or stop with the square.", "Nghe từ đầu, tự bỏ qua câu chưa có tiếng. Lặp mãi sẽ phát lại cả bài. Hai vạch để tạm dừng, tam giác để nghe tiếp, ô vuông để dừng.")),
      item(t("导入课文、TXT 和分句", "Import text, TXT files and breaks", "Nhập bài, tệp TXT và ngắt câu"),
        t("粘贴中文或选 UTF-8 文本。先按标点分句，再手动调整为每行一句。保存后双方在「换课文」能看到。只有导入者能删空录音的课文。", "Paste Chinese or choose a UTF-8 text file. Split at punctuation and edit to one line per sentence. Both can find it in Switch text. The importer can delete it once recordings are removed.", "Dán tiếng Trung hoặc chọn tệp UTF-8. Tách theo dấu câu rồi chỉnh mỗi dòng một câu. Cả hai vào Đổi bài để tìm. Người nhập có thể xóa bài sau khi gỡ hết bản ghi."), "member"),
      item(t("添加真人录音、给整篇配音", "Record, attach or split a recording", "Thu âm, thêm hoặc tách bản ghi cả bài"),
        t("点待配音的句子，录下或选获准分享的真人示范，试听再保存。也能选整篇录音，每句结束点「在这里断句」，最后一句自动结束。只补空位。", "Tap a missing line, record or choose an authorised human voice, preview and save. For a full recording, mark each break except the final one. Existing recordings stay.", "Bấm câu chưa có tiếng, thu hoặc chọn giọng thật được phép chia sẻ. Nghe thử rồi lưu. Với bản thu cả bài, đánh dấu cuối từng câu trừ câu cuối. Bản ghi cũ được giữ nguyên."), "member"),
      item(t("跟读本课", "Shadow this lesson", "Nói đuổi bài này"),
        t("从话题预习打开本课的问句和目标句。教练可逐句配音，已有示范直接播放。", "Open a topic preview to practise its questions and phrases. The coach can add recordings. Existing examples are ready to play.", "Mở phần xem trước chủ đề để luyện câu hỏi và câu mẫu. Người hướng dẫn có thể thêm giọng. Câu đã thu phát được ngay."), "member"),
    ],
  },
  {
    title: t("课堂与黑板", "Class and blackboard", "Lớp học và bảng"),
    items: [
      item(t("试带 1 分钟", "1-min practice", "Dạy thử 1 phút"),
        t("「今晚」进入试带。点四个步骤练热身、写板书、记错句和留反馈，退出就清空练习。", "Use practice on Tonight to try all four steps, the board, corrections and feedback. The demo resets when closed.", "Dạy thử ở Tối nay để thử bốn bước, viết bảng, ghi lỗi và nhận xét. Đóng lại sẽ xóa nội dung thử."), "coach"),
      item(t("先预习、换话题、开聊与继续", "Preview, switch, start or resume", "Xem trước, đổi bài, bắt đầu hoặc tiếp tục"),
        t("预习后可在话题页另选一课。接通视频，共享这个标签页，点「开聊」正式开始。中途回来点「继续」。", "Preview or pick a different topic. Start a video call, share this tab and choose Start to open a real lesson. Resume returns to it.", "Xem trước hoặc chọn bài khác. Gọi video, chia sẻ thẻ này rồi bấm Bắt đầu để mở lớp thật. Bấm Tiếp tục để trở lại."), "coach"),
      item(t("热身复习、开聊、纠错、收工", "Review, talk, correct, wrap up", "Ôn tập, trò chuyện, sửa câu, kết thúc"),
        t("点步骤来回切换。开聊时用「上一个」「下一个问题」换题，没话说就展开追问。", "Tap any step to move around. Use Previous and Next to change prompts. Open follow-up questions if you run out of things to say.", "Bấm từng bước để chuyển phần. Dùng Câu trước và Câu tiếp theo để đổi câu hỏi. Mở câu hỏi gợi ý khi bí ý."), "member"),
      item(t("带课提示与勾选目标句", "Tips and phrase ticks", "Gợi ý và đánh dấu câu mẫu"),
        t("手机点「带课提示」。听到学员自然用上目标句，就勾上它，误勾再点一次。", "Open Tips on your phone. Tick phrases you hear the learner use naturally. Tap again to untick.", "Trên điện thoại, mở Gợi ý. Đánh dấu khi học viên dùng câu mẫu tự nhiên. Bấm lần nữa để bỏ chọn."), "coach"),
      item(t("课堂黑板与放大", "Blackboard and Expand", "Bảng và Phóng to"),
        t("上课时看教练写的句子。点「放大黑板」看大字，点 × 返回。收工后从复习页按日期找板书。", "Read the coach’s notes during class. Expand for larger type and close with ×. Find past boards by date under Review.", "Xem câu người hướng dẫn ghi trong lớp. Phóng to để đọc chữ lớn, bấm × để quay lại. Sau buổi học, tìm bảng theo ngày ở Ôn tập."), "member"),
      item(t("写板书与重试保存", "Write and retry saving", "Ghi bảng và thử lưu lại"),
        t("直接输入，等提示保存成功。断网后重试保存。如果别的页面也写了内容，先对照再选用哪一份。", "Type on the board and check that it saved. Retry after reconnecting. If another tab made changes, compare before choosing a version.", "Gõ trực tiếp và xem thông báo đã lưu. Thử lưu lại khi có mạng. Nếu thẻ khác cũng sửa, hãy so sánh trước khi chọn bản cần giữ."), "coach"),
      item(t("记错句与又犯了", "Corrections and repeat mistakes", "Ghi lỗi và lỗi lặp lại"),
        t("课堂里点「记错句」。填原话、地道说法和类型，再点「记下来」。若出现相近的旧句，确认相同可选「又犯了」。", "Open Note in class. Enter the original, a correction and its type, then save. For the same mistake as an earlier note, mark it as repeated.", "Trong lớp, bấm Ghi lỗi. Nhập câu gốc, cách nói tự nhiên và loại lỗi rồi lưu. Nếu trùng câu cũ, chọn lỗi lặp lại."), "coach"),
      item(t("三遍复述", "Retell three times", "Kể lại ba lần"),
        t("纠错后按提示讲三遍，逐次缩短。可暂停、继续、重来或进入下一遍。这里是计时器，不录音。", "Retell the story in three shorter rounds. Pause, resume, restart or go to the next round. The timer doesn’t record you.", "Kể lại câu chuyện ba lần, mỗi lần ngắn hơn. Có thể tạm dừng, tiếp tục, làm lại hoặc sang lượt sau. Đồng hồ không ghi âm."), "member"),
      item(t("反馈、听感与收工", "Feedback and wrap-up", "Nhận xét và kết thúc"),
        t("写一个进步和下次要练的地方。听感可跳过，最多挑三句明天复习。确认板书存好，再点「收工，看星星」。", "Write one win and a next step. The fluency rating is optional. Pick up to three phrases for tomorrow. Check the board saved, then finish.", "Ghi một điểm tiến bộ và một điều cần luyện. Đánh giá là tùy chọn. Chọn tối đa ba câu để ôn ngày mai. Kiểm tra bảng đã lưu rồi kết thúc."), "coach"),
      item(t("星星、跳过和重看", "Stars, Skip and Replay", "Sao, Bỏ qua và Xem lại"),
        t("收工后看本课星星，点跳过或重看只影响动画。反馈、板书和作业在下面。", "See your stars after class. Skip and Replay affect only the animation. Scroll down for feedback, notes and homework.", "Xem sao sau giờ học. Bỏ qua và Xem lại chỉ thay đổi hoạt ảnh. Cuộn xuống để xem nhận xét, bảng và bài tập."), "member"),
    ],
  },
  {
    title: t("复习、例句和 AI", "Review, examples and AI", "Ôn tập, ví dụ và AI"),
    items: [
      item(t("错句本与看答案", "Review and Show answer", "Ôn tập và Xem đáp án"),
        t("从顶部「复习」或教练的「错句本」进入。先看原话或译文，自己用中文说一次，再看答案。", "Open Review in the top menu. Read the prompt or translation. Say it in Chinese before checking the answer.", "Vào Ôn tập ở thanh trên cùng. Đọc câu gốc hoặc bản dịch. Tự nói bằng tiếng Trung rồi mới xem đáp án."), "member"),
      item(t("按日期复习和周末加练", "Review by date", "Ôn theo ngày"),
        t("点「今晚」本周的任一天，或在复习页点「按日期复习」。圆点表示有资料。选句翻答案，展开那天的反馈和板书。点「更早」「更晚」连续练几天。加练不记分。",
          "Tap a day in Tonight or choose By date in Review. Dots mark study days. Pick a card, reveal it or open feedback and boards. Earlier and Later skip empty days. Extra practice is ungraded.",
          "Bấm một ngày trong Tối nay hoặc chọn Ôn theo ngày ở mục Ôn tập. Ngày có chấm là có tài liệu. Chọn câu, mở đáp án, nhận xét hoặc bảng. Bấm Trước hoặc Sau để chuyển ngày có bài. Luyện thêm không tính điểm."), "member"),
      item(t("评分与撤销", "Rate and undo", "Đánh giá và hoàn tác"),
        t("没想起来就明天再练，提示后说对就过几天再练，脱口而出就升级。误点时立刻撤销刚才的评分。", "Forgot brings it back tomorrow. With help means a few days. Easy moves it up a level. Undo the last rating if you tapped by mistake.", "Quên thì ôn lại ngày mai. Cần gợi ý thì ôn lại sau vài ngày. Nói ngay thì lên bậc. Bấm nhầm có thể hoàn tác ngay."), "member"),
      item(t("课堂黑板与回顾", "Find a board", "Tìm lại bảng"),
        t("复习卡下方按日期列出有板书的课。点日期看板书，点「更早的板书」继续找。也可从「成长」进一堂课。", "Below the review cards, select a lesson by date. More shows older boards. You can also open the lesson from Progress.", "Dưới thẻ ôn tập, bấm ngày để xem lại bảng. Xem thêm để tìm buổi cũ hơn. Cũng có thể mở buổi học từ Tiến bộ."), "member"),
      item(t("练例句与换一句", "Practise with examples", "Luyện câu ví dụ"),
        t("从板书、反馈或错句打开例句。选一句，先自己说，再看例句。换一句或换个听众继续练。", "Open examples from the board, feedback or a correction. Choose a line, try it and reveal the example. Switch the line or the listener.", "Mở ví dụ từ bảng, nhận xét hoặc câu đã sửa. Chọn một câu, tự nói rồi xem ví dụ. Đổi câu hoặc đổi người nghe để luyện tiếp."), "learner"),
      item(t("问 AI 与确认发送", "Ask AI and Send", "Hỏi AI và Gửi"),
        t("在例句旁点「问 AI」。选原句或例句，去掉私人信息，可加一个问题。确认发送才会发给 OpenAI。可再问或关闭继续练。", "Next to an example, select Ask AI. Pick the original or example, remove private details and optionally ask a question. Only Send shares it with OpenAI. Ask again or return to practice.", "Bấm Hỏi AI bên cạnh ví dụ. Chọn câu gốc hoặc ví dụ, bỏ thông tin riêng, thêm câu hỏi nếu muốn. Chỉ khi bấm Gửi mới chuyển cho OpenAI. Hỏi tiếp hoặc quay lại luyện."), "learner"),
      item(t("五分钟小练", "Five-minute drill", "Luyện năm phút"),
        t("复习页出现小练时，点开始，先补空再对照改法。可暂停、继续或收起。", "When a drill is available in Review, start it, fill the gaps, then check. Pause, resume or close it anytime.", "Khi có bài luyện ngắn ở Ôn tập, bấm Bắt đầu, điền chỗ trống rồi xem cách sửa. Có thể tạm dừng, tiếp tục hoặc đóng."), "member"),
      item(t("全部、搜索与筛选", "Browse, search and filter", "Xem, tìm kiếm và lọc"),
        t("在复习页往下翻，展开到期句，点更多看旧句。记录多了可按类型筛选，搜原话、改法或说明。清空可恢复列表。", "Scroll down in Review, show due notes and load older ones. With more notes you can filter by type or search original wording, corrections and explanations. Clear resets the list.", "Cuộn xuống ở Ôn tập, mở câu đến hạn và xem câu cũ. Khi có nhiều câu, lọc theo loại hoặc tìm câu gốc, cách sửa hay giải thích. Xóa từ tìm để xem lại danh sách."), "member"),
      item(t("记一句新的、修改和删除", "Add, edit and delete notes", "Thêm, sửa và xóa câu"),
        t("错句本底部可以新增。错句卡上点修改，再保存或取消。删除会清掉文字，有示范音需先处理录音。", "Add at the bottom of Review. Edit a card, then save or cancel. Deleting clears the text. Remove its model audio first if there is one.", "Thêm câu ở cuối Ôn tập. Sửa trên thẻ rồi lưu hoặc hủy. Xóa sẽ mất nội dung. Nếu có bản thu mẫu, cần xóa bản thu trước."), "coach"),
    ],
  },
  {
    title: t("录音、作业与成长", "Recording, homework and progress", "Ghi âm, bài tập và tiến bộ"),
    items: [
      item(t("睡前作业与示范音", "Voice homework and models", "Bài tập thu âm và giọng mẫu"),
        t("从「成长」打开上过的课，学员可录 30 秒作业。教练可在目标句和错句旁录示范。有录音就能播放。", "Open a past lesson in Progress. Learners can record 30 seconds of homework. Coaches can record model readings beside phrases and corrections. Press Play to listen.", "Vào Tiến bộ và mở buổi đã học. Học viên có thể thu bài 30 giây. Người hướng dẫn thu mẫu bên câu mẫu và câu đã sửa. Bấm Phát để nghe."), "member"),
      item(t("录音、同意、停止与试听", "Record, allow, stop and preview", "Ghi âm, đồng ý, dừng và nghe thử"),
        t("点录音，首次使用要同意并允许麦克风。说完点停止，试听后再保存。取消或放弃试听不会上传。", "Press Record and allow the microphone the first time. Stop, listen to the preview and then save. Cancel or Discard does not upload the audio.", "Bấm Ghi âm, lần đầu cần đồng ý và cho phép micrô. Bấm Dừng, nghe thử rồi mới lưu. Hủy hoặc bỏ bản nháp sẽ không tải lên."), "member"),
      item(t("保存、重录与删除录音", "Save, redo or delete audio", "Lưu, thu lại hoặc xóa bản ghi"),
        t("保存后两个人都能听。重新录好并保存才会替换旧录音。只能删自己录的，删除前先确认，往月不能补录。", "Both people can listen after you save. A new take replaces the old one only when saved. You can delete your own recordings after confirmation. Past months cannot be recorded again.", "Lưu xong cả hai người đều nghe được. Bản mới chỉ thay bản cũ khi lưu. Bạn chỉ được xóa bản của mình sau khi xác nhận. Không thu bù tháng trước được."), "member"),
      item(t("每月两分钟", "Two minutes a month", "Hai phút mỗi tháng"),
        t("成长页每月用同一题录一遍，选以前的月份，对比两次说法。", "Record the same prompt each month under Progress. Choose a past month and compare the two recordings.", "Mỗi tháng thu cùng một đề ở Tiến bộ. Chọn một tháng trước và so sánh hai bản thu."), "member"),
      item(t("图表、徽章与聊过的每一晚", "Charts, badges and past lessons", "Biểu đồ, huy hiệu và các buổi đã học"),
        t("成长页可看图表，点「看表格」读具体数字。徽章旁有条件和进度。下方点日期看回顾、板书和作业。", "In Progress, switch from charts to tables for exact figures. Check each badge’s requirements. Choose a past lesson by date for notes and homework.", "Trong Tiến bộ, mở bảng số liệu để xem con số cụ thể. Xem điều kiện nhận từng huy hiệu. Chọn ngày ở dưới để xem lại bài, bảng và bài tập."), "member"),
      item(t("一周小结", "Weekly card", "Tổng kết tuần"),
        t("展开一周小结，选一周。截图前可以换一句，先检查分享画面有没有私人信息。", "Open the weekly card and select a week. Choose a phrase and check for private details before sharing a screenshot.", "Mở tổng kết tuần rồi chọn tuần. Có thể đổi câu và kiểm tra thông tin riêng trước khi chia sẻ ảnh chụp màn hình."), "member"),
    ],
  },
  {
    title: t("教练管理", "Coach tools", "Công cụ cho người hướng dẫn"),
    items: [
      item(t("校对与待改清单", "Proofreading and reports", "Kiểm tra và danh sách lỗi"),
        t("从话题页进待改。核对话题或修改错句后点「已改好」。复制清单时不带私人错句。聊过且无待改项，才能确认校对。", "Open Reports in Topics. Check the lesson or edit the correction, then mark it resolved. Copy omits personal notes. Confirm a lesson after teaching it and resolving reports.", "Vào danh sách lỗi ở Chủ đề. Kiểm tra bài hoặc sửa câu rồi đánh dấu đã sửa. Sao chép không kèm câu riêng. Xác nhận sau khi đã học và xử lý hết lỗi."), "coach"),
      item(t("修改记录与误开场次", "Correct a lesson record", "Sửa thông tin buổi học"),
        t("从成长打开回顾，点「修改这场记录」，核对后保存或取消。只有误开的课才考虑删除，先读清影响，拿不准就保留。", "Open a past lesson in Progress to edit it. Save or cancel. Only consider deleting a lesson opened by mistake. Read what will change and keep it if unsure.", "Từ Tiến bộ, mở buổi cũ để sửa rồi lưu hoặc hủy. Chỉ cân nhắc xóa buổi mở nhầm. Đọc kỹ ảnh hưởng và giữ lại nếu chưa chắc."), "coach"),
      item(t("下载记录与备份状态", "Export and backup status", "Tải dữ liệu và trạng thái sao lưu"),
        t("成长页查看备份状态。「下载当前学员记录」只含当前学员的课堂记录和录音目录，请只存到私人设备。", "Check backup status in Progress. The JSON export includes the selected student’s records and recording list only. Store it on a private device.", "Kiểm tra sao lưu ở Tiến bộ. Tệp JSON chỉ chứa dữ liệu và danh sách bản thu của học viên đã chọn. Chỉ lưu trên thiết bị riêng."), "coach"),
      item(t("最近更新与刷新", "Updates and Reload", "Cập nhật và Tải lại"),
        t("点「最近更新」看功能和入口。顶部提示有新版时，先确认板书保存，再在合适的时候刷新。", "Updates links to new features. When a new version is ready, make sure your board is saved before reloading.", "Mục Cập nhật có liên kết đến tính năng mới. Khi có phiên bản mới, hãy kiểm tra bảng đã lưu rồi tải lại lúc thuận tiện."), "coach"),
    ],
  },
];

function plain(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d").trim();
}

/** 同时查三种文字。能用中文按钮原文检索，读越南语说明。 */
export function lookup(role: Audience, value = "") {
  const query = plain(value);
  const contains = (line: Line) => Object.values(line).some((s: string) => plain(s).includes(query));
  return sections.map(({ title, items }) => ({
    title,
    items: items.filter(({ who, name, how }) => {
      if (who && !(who === "member" ? role !== "guest" : who === role)) return false;
      return !query || contains(title) || contains(name) || contains(how);
    }),
  })).filter((section) => section.items.length > 0);
}
