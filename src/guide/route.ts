import { foodClips } from "../../content/foodClips.ts";
import type { Line } from "../../content/types.ts";
import { type Audience, words as t } from "./lang.ts";

const nav = ".site-header nav";
const topics = "/topics";
const sample = "/topics/how-was-today";
const notes = "/mistakes";
const growth = "/growth";

export interface Step {
  path: string;
  target: string;
  title: Line;
  detail: Line;
  /** 只让用户操作站内浏览链接、看图、单句试听和虚构的试带课堂。 */
  try?: { label: Line; opens: "page" | "dialog" | "sample" };
  demo?: boolean;
}
const link = (label: Line) => ({ label, opens: "page" as const });
const popup = (label: Line) => ({ label, opens: "dialog" as const });

export function tour(role: Audience, entry: string, landing: boolean, protectInput: boolean, protectedList = false): Step[] {
  const steps: Step[] = [];
  let path = entry;
  function add(target: string, title: Line, detail: Line, action?: Step["try"]) {
    steps.push({ path, target, title, detail, try: action });
  }

  if (landing) {
    add(".welcome-languages", t("先选界面语言", "Choose your language", "Chọn ngôn ngữ"),
      t("右上角切换首页语言，介绍片的声音和字幕也跟着换。关掉指引后，点封面就能看。",
        "This also changes the voice and captions in the intro. Close the tour and tap the cover to watch.",
        "Đổi ngôn ngữ ở đây để đổi cả giọng đọc và phụ đề. Đóng hướng dẫn rồi bấm ảnh để xem video."));
    add(".login", t("从这里进入课堂", "Sign in here", "Vào lớp ở đây"),
      t("先接通视频，再输入学员账号和密码。教练和只有口令的学员留空账号。指引不会代你登录。",
        "Join the call, then enter your username and password. Coaches and anyone with just a passcode leave the username blank. This tour won’t sign you in.",
        "Vào cuộc gọi rồi nhập tên đăng nhập và mật khẩu. Người hướng dẫn và học viên chỉ có mật khẩu hãy để trống tên đăng nhập. Hướng dẫn không đăng nhập thay bạn."));
    if (protectInput) {
      add(".browse-link", t("输入的内容还在", "Your input is still here", "Thông tin đã nhập vẫn còn"),
        t("下次也可以先点这里，免登录看图练习。这次留在本页，关掉指引就能接着登录。",
          "This link lets you try a picture lesson as a guest. We’ll stay here so you can finish signing in.",
          "Liên kết này cho phép luyện nói theo tranh khi chưa đăng nhập. Hãy đóng hướng dẫn để tiếp tục đăng nhập."));
      return steps;
    }
    add(".browse-link", t("先看看学什么", "Try a lesson first", "Xem thử một bài"),
      t("点亮起来的入口，不用口令就能逛话题、看短片、练口语。", "Tap the highlighted link to explore topics and clips without a passcode.",
        "Bấm vào vùng sáng để xem chủ đề, xem phim ngắn và luyện nói mà không cần mật khẩu."), link(t("看话题", "Browse topics", "Xem chủ đề")));
    path = topics;
  } else {
    add(nav, t("先认顶部菜单", "Find your way around", "Làm quen với thanh trên cùng"),
      role === "guest" ? t("点左上角图标回登录页。点「话题」挑图练口语。", "The icon at the top left takes you to sign-in. Topics opens the picture lessons.", "Bấm biểu tượng góc trên bên trái để đăng nhập. Mục Chủ đề giúp bạn chọn tranh luyện nói.")
        : role === "learner" ? t("「今晚」上课，「话题」学新课，「复习」看板书和错句，「跟读」模仿真人，「成长」找过去的课。",
          "Tonight is for class. Topics has new lessons. Review has notes and corrections. Shadow has real voices. Progress has past lessons.",
          "Tối nay để vào lớp. Chủ đề để học bài mới. Ôn tập có bảng và câu đã sửa. Nói đuổi để bắt chước giọng thật. Tiến bộ lưu các buổi đã học.")
          : t("「今晚」备课和开聊，「话题」选课，「错句本」复习，「跟读」练原声，「成长」看记录。「最近更新」介绍新功能。",
            "Prepare on Tonight, pick a lesson in Topics, use Review for corrections, Shadow for real voices and Progress for past lessons. Updates explains new features.",
            "Soạn bài ở Tối nay, chọn bài ở Chủ đề, ôn ở Ôn tập, luyện giọng ở Nói đuổi, xem bài cũ ở Tiến bộ. Cập nhật giới thiệu tính năng mới."));
    add(".site-header .toggles", t("想看哪种提示？", "Choose your hints", "Chọn gợi ý bạn cần"),
      t("拼音、英文 EN、越南语 VI 可以分别开关。只看越南语译文，就关掉 EN，保留 VI。",
        "Pinyin, EN and VI work independently. For Vietnamese translations only, turn off EN and leave VI on.",
        "Phiên âm, EN và VI bật tắt riêng được. Nếu chỉ muốn xem bản dịch tiếng Việt, hãy tắt EN và giữ VI."));
  }

  if (path === "/" && role === "coach") {
    add("#prep-heading", t("先看备课卡", "Start with lesson prep", "Xem thẻ soạn bài"),
      t("上课前看一眼要复习的句子、上次的反馈和今天的开场问题。刚开始用时这里有第一堂课的带法。",
        "Check what’s due, the last comment and an opening question. New here? Your first lesson has a starter plan.",
        "Xem câu cần ôn, nhận xét lần trước và câu hỏi mở đầu. Nếu mới dùng, ở đây có gợi ý cho buổi đầu tiên."));
    add(".cover-actions", t("接通视频，再开聊", "Call first, then start", "Gọi video rồi bắt đầu"),
      t("「预习」先看内容。「开聊」会正式开课，已有课堂就点「继续」。共享这个标签页，学生也能看见黑板。",
        "Preview shows the material. Start opens a real lesson. Resume returns to one in progress. Share this tab to show the board.",
        "Xem trước để đọc bài. Bắt đầu sẽ mở lớp thật. Tiếp tục để vào lớp đang học. Chia sẻ thẻ này để học viên thấy bảng."));
    add("#coach-practice", t("试一次带课", "Give teaching a try", "Thử hướng dẫn một buổi"),
      t("点亮起的「试带 1 分钟」。在第 2 步开聊，试着在黑板写一句。试带不会保存，点 × 后继续指引。",
        "Open the practice lesson. In step 2, Talk, try writing on the board. Nothing is saved. Close with × to continue here.",
        "Mở phần dạy thử. Ở bước 2, Trò chuyện, hãy thử viết lên bảng. Bài thử không lưu. Bấm × để tiếp tục."), popup(t("去试带", "Try teaching", "Dạy thử")));
    add(nav + ' a[href="/mistakes"]', t("课后回到错句本", "Review after class", "Ôn tập sau buổi học"),
      t("学员可以在这里读板书、看例句和复习。你也可以检查错句、补上改法或录一遍示范。",
        "Learners find boards, examples and corrections here. You can edit a correction or record a model reading.",
        "Học viên xem lại bảng, câu ví dụ và câu đã sửa ở đây. Bạn có thể sửa câu hoặc thu âm mẫu."));
    add(".classroom-bar", t("看一眼当前学员", "Check the student", "Kiểm tra học viên"),
      t("开课前先核对名字。需要换人时，先暂停共享屏幕，再从「学员管理」选课或看进度。",
        "Check the name before class. Pause screen sharing, then open Manage students to switch or see progress.",
        "Kiểm tra tên trước khi dạy. Tạm dừng chia sẻ màn hình rồi mở Quản lý học viên để đổi người học hoặc xem tiến bộ."));
  } else if (path === "/students" && protectedList && role === "coach") {
    add(".student-shield", t("名单只给你看", "Keep the list private", "Giữ kín danh sách"),
      t("如果还在共享屏幕，先暂停共享。点「查看学员名单」后可以添加学员、管理账号和查看学习进度。",
        "Pause screen sharing first. Show students opens the roster to add students, manage logins and check progress.",
        "Tạm dừng chia sẻ trước. Bấm Xem danh sách để thêm học viên, quản lý tài khoản và xem tiến bộ."));
  } else if (path === "/students" && role === "coach") {
    add(".student-add", t("开一个独立账号", "Add a learner", "Thêm tài khoản"),
      t("设置显示名、学员账号和密码。新学员从零开始，原来的课全部保留。请私下发送登录信息。",
        "Set a name, username and password. New students start fresh. Existing records stay put. Share login details privately.",
        "Đặt tên hiển thị, tên đăng nhập và mật khẩu. Học viên mới bắt đầu từ đầu. Bài cũ vẫn được lưu. Gửi riêng thông tin đăng nhập."));
    add(".student-list li:first-child, .student-tools:has(~ .student-list:empty)", t("选学员，再上课", "Choose who to teach", "Chọn học viên trước khi dạy"),
      t("「进入课堂」切换学员，「学习进度」看记录。「账号设置」可以重设密码或停用登录。指引不会修改资料。",
        "Classroom switches students. Progress opens their history. Account lets you reset passwords or pause access. This tour changes nothing.",
        "Vào lớp để đổi học viên, Tiến bộ để xem lịch sử. Vào Tài khoản để đặt lại mật khẩu hoặc tạm khóa. Hướng dẫn không sửa dữ liệu."));
  } else if (path === "/" && role === "learner") {
    add(".join-lesson, .tonight-topic .cover-actions", t("上课点哪里？", "Join or prepare", "Vào lớp ở đâu?"),
      t("正在上课时，点「进入课堂」。还没开始时，可以先预习今天的问题和目标句。",
        "When class is live, choose Join lesson. Before that, preview today’s questions and phrases.",
        "Khi lớp đang học, bấm Vào lớp. Trước giờ học, bạn có thể xem trước câu hỏi và câu mẫu hôm nay."));
    add('.study-paths a[href="/topics"]', t("蓝色入口学新课", "Blue opens lessons", "Ô xanh dương để học bài"),
      t("点亮起来的「学习」，去看图挑话题。旁边绿色的「复习」留给下课后。",
        "Tap the highlighted Learn button to pick a picture. Green opens Review after class.",
        "Bấm vào ô Học theo tranh đang sáng để chọn chủ đề. Ô xanh lá bên cạnh dùng để ôn sau buổi học."), link(t("去学习", "Learn", "Học bài")));
    path = topics;
  }

  if (path === topics) {
    add(".map-title", t("选图、看短片、学表达", "Pictures, clips and phrases", "Tranh, phim và cách nói"),
      t("点「影子跟读」逐句模仿，「听真人说」听采访，「短片接话」猜下一句，「地道说法」学表达。每扇窗都是一课。",
        "Try Shadowing to repeat each line, Real voices for interviews, Film clips to guess the next line or Expressions for useful phrases. Each window is a lesson.",
        "Chọn Nói đuổi để nhại từng câu, Nghe người thật để nghe phỏng vấn, Phim ngắn để đoán câu tiếp hoặc Cách nói tự nhiên để học cách diễn đạt. Mỗi cửa sổ là một bài."));
    add('.building a[href="' + sample + '"]', t("点这张图预习", "Open this picture", "Bấm vào tranh để xem bài"),
      t("先试聊聊今天过得怎么样。预习随时能看，不会开课，也不记分。", "Try talking about your day. Previewing won’t start a class or change a score.",
        "Thử kể về ngày hôm nay. Xem trước không mở lớp hay tính điểm."), link(t("看这一课", "Preview", "Xem bài")));
    path = sample;
  }
  if (path.startsWith(topics + "/")) {
    add("#picture-talk", t("让图里的细节开口", "Talk about a detail", "Nói về một chi tiết"),
      t("点图放大，再点图里的数字。自己先说一句，再看示例。点 × 回来继续。",
        "Open the picture, tap a number and try a sentence before checking the example. Close with × to continue.",
        "Mở tranh, bấm vào một số rồi tự nói trước khi xem câu mẫu. Bấm × để tiếp tục."), popup(t("看图说话", "Open picture", "Mở tranh")));
    if (path === "/topics/eight-cuisines") {
      add("#cuisine-menu", t("点一道菜试着接话", "Pick a dish and reply", "Chọn món rồi thử đối đáp"),
        t("打开图菜单。点菜看口味，先说一句，再看接话示例。打开「看图猜菜」可以藏起菜名。关掉菜单回来。",
          "Open the menu. Pick a dish, try a reply and reveal the example. Turn on Guess the dish to hide names. Close the menu to return.",
          "Mở thực đơn, chọn món, thử trả lời rồi xem câu mẫu. Bật Đoán món ăn để ẩn tên món. Đóng thực đơn để quay lại."), popup(t("打开图菜单", "Open menu", "Mở thực đơn")));
    }
    if (foodClips.has(path.slice(topics.length + 1))) {
      add("#food-voices", t("听听他们怎么说", "Listen to real voices", "Nghe người thật nói"),
        t("选一段采访或做菜示范。点一句跟着说，练完点「回到本课」，就能继续看图聊。",
          "Pick an interview or cooking clip. Tap a line to shadow it, then use Back to lesson to pick up where you left off.",
          "Chọn đoạn phỏng vấn hoặc hướng dẫn nấu ăn. Bấm một câu để nói đuổi, rồi chọn Quay lại bài học để trò chuyện tiếp."));
    }
    if (role !== "guest") {
      add(nav + ' a[href="/mistakes"]', t("课后点这里", "After class, open Review", "Sau giờ học, vào Ôn tập"),
        t("点顶部的复习入口，试试怎么把一句话说得更自然。", "Tap Review in the top menu and try rephrasing a sentence.",
          "Bấm Ôn tập ở thanh trên cùng rồi thử nói lại một câu tự nhiên hơn."), link(t("去复习", "Review", "Ôn tập")));
      path = notes;
    } else {
      add(".site-header .wordmark", t("从这里回登录页", "Return to sign-in", "Quay lại trang đăng nhập"),
        t("点左上角的图标，输入口令后就能回看课堂、复习和收听自己的录音。", "Tap the icon at the top left. After signing in you can review lessons and listen to your recordings.",
          "Bấm biểu tượng góc trên bên trái. Sau khi đăng nhập, bạn có thể ôn bài và nghe bản thu của mình."), link(t("回到首页", "Home", "Trang chủ")));
      path = "/";
    }
  }
  if (path === notes) {
    steps.push({
      path, target: ".notebook-cover", demo: true,
      title: t("试一张复习卡", "Try a practice card", "Thử một thẻ ôn tập"),
      detail: t("试着改小窗里的句子，再翻答案。示例不记分。", "Try the sentence in this box, then check the answer. This example isn’t scored.", "Thử sửa câu trong khung này rồi xem đáp án. Ví dụ này không tính điểm."),
    });
    add("#review-dates", t("按日期找板书和错句", "Review by date", "Ôn theo ngày"),
      t("选有圆点的日期，看当天的板书、反馈和例句。加练不计分。学员问 AI 时，选一句，确认后才发送。",
        "Pick a date with a dot for boards, feedback and examples. Extra practice is ungraded. Learners confirm before sharing a line with AI.",
        "Chọn ngày có chấm để xem bảng, nhận xét và ví dụ. Luyện thêm không tính điểm. Học viên xác nhận trước khi gửi câu cho AI."));
    if (entry !== notes) {
      add(nav + ' a[href="/growth"]', t("去看以前的自己", "See your progress", "Xem mình đã tiến bộ ra sao"),
        t("点「成长」找以前的课、星星和每月录音。", "Open Progress for past lessons, stars and monthly recordings.", "Bấm Tiến bộ để xem buổi học cũ, sao và bản thu hằng tháng."),
        link(t("看成长", "Progress", "Tiến bộ")));
      path = growth;
    }
  }
  if (path === growth) {
    add("#lesson-history", t("按日期回看课堂", "Revisit a lesson", "Xem lại buổi học"),
      t("在这里选一晚看反馈和作业。往上还有每月录音，可以对比自己前后的发音。",
        "Choose a date to find feedback and homework. Above this list, compare your monthly recordings.",
        "Chọn một buổi để xem nhận xét và bài tập. Ở phía trên, hãy so sánh giọng nói qua các tháng."));
  }
  if (path === "/shadow" || path.startsWith("/shadow/")) {
    const original = !path.startsWith("/shadow/lesson/") && !path.startsWith("/shadow/text/");
    add(".shadow-pick", t("从一段原声开始", "Pick a real voice", "Chọn một giọng thật"),
      t("点「换课文」挑采访或做菜示范。展开「跟读提示与来源」可看原片。",
        "Switch text to choose an interview or a cooking demo. Tips & credits links to the source.",
        "Bấm Đổi bài để chọn phỏng vấn hoặc cách nấu ăn. Mở Cách luyện và nguồn để xem bản gốc."));
    add(".shadow-play", t("落后半拍，跟着说", "Follow a beat behind", "Nói chậm hơn nửa nhịp"),
      original ? t("点亮起来的第一句，听一次，模仿说话人的语气。换句时直接点另一句。",
        "Tap the first line to hear it once and copy the speaker’s tone. Tap any other line to switch.",
        "Bấm câu đầu để nghe một lần rồi bắt chước ngữ điệu. Muốn đổi câu thì bấm câu khác.")
        : t("点一句听示范。「待配音」表示还缺真人录音，全文连读会跳过。可先换到有原声的课文。",
          "Tap a line to listen. Play all skips lines marked Needs audio. Switch to a recorded text to practise now.",
          "Bấm câu để nghe. Đọc cả bài sẽ bỏ qua câu chưa có âm thanh. Có thể đổi sang bài có giọng thật để tập ngay."),
      original ? { label: t("听一句", "Play one", "Nghe một câu"), opens: "sample" } : undefined);
    add(".shadow-mode", t("重复几遍？", "How many times?", "Lặp mấy lần?"),
      t("选「3 遍」让每句读三次。选「循环」再点一句，就能一直听这句。",
        "Choose 3 times to repeat each line three times. Choose Loop and tap a line to keep repeating it.",
        "Chọn 3 lần để nghe mỗi câu ba lần. Chọn Lặp mãi rồi bấm câu muốn nghe liên tục."));
    add(".shadow-ranges", t("留时间模仿", "Make room to speak", "Dành thời gian nói theo"),
      t("语速可调 0.6 到 1.25 倍。间隔设为 2 秒，利用停顿自己说一遍。想紧跟原声就调到 0 秒。",
        "Adjust speed from 0.6× to 1.25×. Try a 2-second gap to repeat aloud, or 0 seconds to follow closely.",
        "Chọn tốc độ 0,6 đến 1,25 lần. Thử nghỉ 2 giây để tự nói lại hoặc chọn 0 giây để nói sát theo."));
    add(".shadow-transport", t("连起来读", "Listen all the way through", "Nghe cả bài"),
      t("点「全文连读」自动换句。循环时读完回到第一句。播放栏可以暂停、继续或停止。",
        "Play all moves through the lines. Loop returns to the first line at the end. Pause, resume or stop on this bar.",
        "Đọc cả bài tự chuyển câu. Khi lặp, hết bài sẽ về câu đầu. Dùng thanh này để tạm dừng, nghe tiếp hoặc dừng hẳn."));
    add(".shadow-import", t("用自己的课文", "Bring your own text", "Luyện với bài của bạn"),
      t("登录后粘贴中文或选 TXT，检查分句再保存。点一句录或选真人录音。整段录音用「给整篇配音」分句。",
        "Sign in, paste Chinese or choose a TXT file, check the breaks and save. Record or attach each line, or split a full recording.",
        "Đăng nhập, dán tiếng Trung hoặc chọn TXT, kiểm tra chỗ ngắt rồi lưu. Thu hay thêm giọng thật từng câu, hoặc tách bản ghi cả bài."));
  }
  if (path === "/listening" || path.startsWith("/listening/")) {
    add(".listen-pick", t("挑一段原声", "Pick a clip", "Chọn đoạn nghe"),
      t("点题目看四组练习。左右箭头换题，回到话题页可以挑一堂课。", "Tap the title for four groups of lessons. Use the arrows to switch, or go back to Topics to choose a class.", "Bấm tên bài để xem bốn nhóm. Dùng mũi tên để đổi bài hoặc quay lại Chủ đề để chọn lớp."));
    add(".listen-controls", t("先听原速", "Start at normal speed", "Nghe tốc độ thường trước"),
      t("点黄色按钮播放或暂停。还没听清就打开 0.8×，再听一次。", "The yellow button plays and pauses. Switch on 0.8× for a slower listen.", "Nút màu vàng để phát hoặc tạm dừng. Bật 0,8× để nghe chậm hơn."));
    add(".listen-exercise", t("猜一猜，再接话", "Listen, guess and respond", "Nghe, đoán rồi đáp lại"),
      t("选一个答案，或直接看原话。再听一遍，试着接话，最后才看示例。不计分。", "Pick an answer or reveal the line. Replay, try a reply, then look at the example. No scores.", "Chọn đáp án hoặc xem lời thoại. Nghe lại, tự trả lời rồi mới xem câu mẫu. Không tính điểm."));
  }
  if (path.startsWith("/session/")) {
    add("#lesson, #night-result, main .empty", t("课堂的四个步骤", "Four steps in class", "Bốn bước trong lớp"),
      t("复习、开聊、纠错、收工。聊到哪一步就点哪一步。已经结束的课，可以重看星星和教练的反馈。",
        "Review, talk, correct and wrap up. Choose a step as you go. After class, revisit your stars and feedback.",
        "Ôn tập, trò chuyện, sửa câu và kết thúc. Bấm vào bước đang học. Sau buổi học, xem lại sao và nhận xét."));
    add(".board-bar, .lesson-cue, .live-head, .recap h2, main .empty", t("课堂黑板", "The blackboard", "Bảng trong lớp"),
      t("教练写下临时想到的句子，学员自动看到。点「放大黑板」看大字。下课后，在「复习」按日期找板书。",
        "The coach can jot down a sentence and the learner sees it. Enlarge it for sharing. Find saved boards under Review by date.",
        "Người hướng dẫn viết câu lên bảng, học viên sẽ thấy ngay. Có thể phóng to. Sau giờ học, tìm bảng theo ngày ở mục Ôn tập."));
  }
  if (path === "/updates" || path === "/corrections") {
    add("main h1", t("跟进改动", "Follow changes", "Theo dõi thay đổi"),
      t("最近更新里的链接直接带你去试功能。待改清单集中显示标记过的问题，核对完再处理。",
        "Updates links to each new feature. Reports collects flagged lines for you to check before resolving.",
        "Cập nhật có liên kết tới tính năng mới. Danh sách báo lỗi tập hợp các câu cần kiểm tra trước khi xử lý."));
  }
  add(".guide-launch", t("随时从这里回来", "Come back any time", "Lúc nào cũng có thể xem lại"),
    t("忘了一个按钮怎么用？点「新手指引」里的「查找功能」。勾选后不再自动弹出，手动打开仍然有效。",
      "For help with a button, open Quick tour and choose Find a feature. You can still open it after turning reminders off.",
      "Quên cách dùng nút nào? Mở Hướng dẫn rồi chọn Tìm chức năng. Dù tắt nhắc nhở bạn vẫn mở lại được."));
  return steps;
}
