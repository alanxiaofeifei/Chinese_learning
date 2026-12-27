import { contrasts } from "../contrasts.ts";
import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor11: Topic[] = [
  {
    unreviewed: true,
    id: "lobby-greeting",
    contrast: contrasts["lobby-greeting"],
    floor: 11,
    kind: "life",
    title: l("你好，咱们见过吧？", "Hi, have we met?", "Chào bạn, mình gặp nhau rồi nhỉ?"),
    scene: l(
      "雨刚停。画室门口有人冲你招手，你觉得眼熟，又想不起在哪儿见过。怎么打招呼？",
      "The rain has stopped. Someone waves outside the art studio. You recognize the face but can’t place it. How do you say hello?",
      "Mưa vừa tạnh. Có người vẫy tay trước cửa lớp vẽ. Bạn thấy quen mà không nhớ đã gặp ở đâu. Bạn chào thế nào?",
    ),
    background: l(
      "先点「听真人说」，听“你好”。两个字单念都是三声。同一组里连说，前一个通常听着像二声。换成“很忙”，“很”常压低就往下说。两种说法都不用故意停顿。",
      "Try Real voices and listen to 你好. Both syllables have third tone in isolation. In one group the first usually sounds like a second tone. In 很忙, 很 often stays low. No deliberate pause is needed.",
      "Bấm Nghe người thật để nghe 你好. Khi đọc riêng, cả hai âm đều mang thanh 3. Khi nói liền một cụm, âm đầu thường nghe gần như thanh 2. Trong 很忙, 很 thường xuống thấp rồi nối sang âm sau. Không cần cố ngắt.",
    ),
    source: {
      name: l("《听一听》· 两个三声连说", "Ting Yi Ting · Two third tones", "Ting Yi Ting · Hai thanh 3 liền nhau"),
      url: "https://opentext.ku.edu/tingyiting/chapter/lesson22/",
    },
    openers: [
      l("有人朝你招手，你的第一句话是什么？", "Someone waves at you. What do you say first?", "Có người vẫy tay với bạn. Câu đầu tiên bạn nói là gì?"),
      l("先分开念“你”和“好”，再笑着打个招呼。第一拍有什么变化？", "Say 你 and 好 separately, then greet someone with a smile. How does the first beat change?", "Đọc riêng 你 và 好, rồi mỉm cười chào một người. Nhịp đầu thay đổi thế nào?"),
      l("把“你也来？”说得很惊喜，再说得有点儿犹豫。对方会怎么想？", "Say 你也来？ with delight, then with hesitation. How might each sound to the other person?", "Nói 你也来？ một lần đầy vui mừng, một lần hơi ngập ngừng. Người nghe sẽ nghĩ gì?"),
      l("换成越南语或英语，你平时打招呼时哪些音会说得特别快？", "When you greet someone in Vietnamese or English, which sounds go by especially fast?", "Khi chào hỏi bằng tiếng Việt hoặc tiếng Anh, bạn thường lướt nhanh qua những âm nào?"),
    ],
    followUps: ["认错人了，怎么接着聊？", "把“很好”换成“很忙”，“很”还往上走吗？", "接客户的电话，你会怎么称呼对方？"],
    phrases: [
      l("你好，咱们是不是见过？", "Hi, have we met before?", "Chào bạn, hình như mình gặp nhau rồi nhỉ?"),
      l("我看你有点儿眼熟。", "You look familiar.", "Mình thấy bạn hơi quen."),
      l("你也来学画画啊？", "You’re taking art classes too?", "Bạn cũng đến học vẽ à?"),
      l("好巧啊，咱俩一个班！", "What a coincidence! We’re in the same class.", "Trùng hợp quá, hai đứa mình học cùng lớp!"),
      l("最近很忙吧？", "Busy lately?", "Dạo này bận lắm nhỉ?"),
      l("挺好的，你呢？", "Pretty good. How about you?", "Mình vẫn ổn, còn bạn thì sao?"),
    ],
    upgrades: [
      {
        from: "我熟悉你的脸。", to: "你看着挺眼熟的。",
        why: { en: "眼熟 lets you recognize a face without claiming you know the person.", vi: "眼熟 diễn tả cảm giác quen mặt dù chưa chắc đã quen nhau." },
      },
      {
        from: "你已经忘记我了吗？", to: "上回看画展的时候，咱们聊过几句。",
        why: { en: "Offer a shared memory so the other person doesn’t have to guess.", vi: "Gợi lại một kỷ niệm chung để đối phương khỏi phải đoán." },
      },
    ],
    homework: l("录两段招呼。先当作碰见了老朋友，再当作接到新客户的电话。听听语气差在哪儿。", "Record two greetings, one for an old friend and one for a new client on the phone. Listen for the difference.", "Thu hai lời chào, một khi gặp bạn cũ và một khi lần đầu nghe điện thoại của khách. Nghe xem giọng mình khác nhau thế nào."),
  },
  {
    unreviewed: true,
    id: "cafe-here",
    contrast: contrasts["cafe-here"],
    floor: 11,
    kind: "life",
    title: l("在这儿喝还是带走？", "For here or to go?", "Uống ở đây hay mang đi?"),
    scene: l(
      "咖啡机正响，店员一口气问了两个问题。咖啡在店里喝，冰茶帮朋友带走。你怎么把两杯说清楚？",
      "The coffee machine is loud. The barista asks two questions in a row. Your coffee is for here and your friend’s iced tea is to go. How do you make it clear?",
      "Máy pha cà phê kêu to. Nhân viên hỏi liền hai câu. Bạn uống cà phê tại quán và mua trà đá mang về cho bạn mình. Bạn nói sao cho rõ từng ly?",
    ),
    background: l(
      "听常客说“顺脚儿”。“脚儿”只占一拍，“这儿”也一样。有人习惯说“这里”，意思一样。“女儿”的第二个字要单独念。再听“要不要冰”，中间那个“不”常常又轻又短。",
      "Listen to a regular customer saying 顺脚儿. 脚儿 takes one beat, as does 这儿. Some people say 这里 instead. In 女儿, 儿 has its own beat. In 要不要冰, the middle 不 is often light and short.",
      "Nghe khách quen nói 顺脚儿. Cả 脚儿 chỉ có một nhịp, 这儿 cũng vậy. Có người nói 这里 với cùng ý nghĩa. Trong 女儿, âm 儿 có một nhịp riêng. Trong 要不要冰, âm 不 ở giữa thường nhẹ và ngắn.",
    ),
    source: {
      name: l("《听一听》· 儿化", "Ting Yi Ting · The r ending", "Ting Yi Ting · Âm đuôi uốn lưỡi"),
      url: "https://opentext.ku.edu/tingyiting/chapter/lesson18/",
    },
    openers: [
      l("看看两只杯子，哪杯像是要带走的？你从哪儿看出来的？", "Which cup looks ready to go? What gives it away?", "Ly nào có vẻ để mang đi? Bạn dựa vào đâu để đoán?"),
      l("店员说“在这儿喝吗”和“在这里喝吗”，你听到的节奏有差别吗？", "Compare 在这儿喝吗 and 在这里喝吗. How does the rhythm change?", "So sánh 在这儿喝吗 và 在这里喝吗. Bạn nghe nhịp điệu khác nhau thế nào?"),
      l("店员问“要不要冰”，你只听清了“冰”。怎么请他再问一遍？", "You only caught 冰 in 要不要冰. How would you ask the barista to repeat it?", "Trong câu 要不要冰, bạn chỉ nghe rõ 冰. Bạn nhờ nhân viên nhắc lại thế nào?"),
      l("朋友说“少冰”，店员却说“去冰”。你怎么插一句，免得他做错？", "Your friend asked for less ice, but the barista repeats no ice. How do you step in politely?", "Bạn của bạn muốn ít đá nhưng nhân viên nhắc lại là không đá. Bạn nói thêm thế nào để họ làm đúng?"),
    ],
    followUps: ["换成你家那边的说法，店员会怎么问？", "只回答“对”，对方能知道你选哪一个吗？", "两杯都做好了，怎么问哪一杯是你的？"],
    phrases: [
      l("刚才机器太响，我没听清。", "The machine was loud. I missed that.", "Lúc nãy máy kêu to quá, mình nghe không rõ."),
      l("您刚才是问我要不要冰吗？", "Were you asking if I wanted ice?", "Anh chị vừa hỏi tôi có lấy đá không ạ?"),
      l("咖啡我在这儿喝。", "I’ll have the coffee here.", "Mình uống cà phê ở đây."),
      l("另一杯麻烦您帮我打包。", "Could I get the other one to go?", "Cho mình mang ly còn lại đi nhé."),
      l("冰茶少放点儿冰就行。", "Just a little ice in the tea, please.", "Trà thì cho mình ít đá thôi nhé."),
      l("这杯是给我朋友的，别弄混了。", "This one’s for my friend. Let’s keep them straight.", "Ly này của bạn mình, đừng để lẫn nhé."),
    ],
    upgrades: [
      {
        from: "另一杯我要拿到外面去喝。", to: "那杯我带走。",
        why: { en: "带走 tells the barista how to pack it.", vi: "带走 cho nhân viên biết cần chuẩn bị ly mang đi." },
      },
      {
        from: "冰我不要那么多。", to: "要冰，少放一点儿。",
        why: { en: "First answer yes, then specify the amount.", vi: "Trả lời là có lấy đá trước, rồi nói rõ lượng đá." },
      },
    ],
    homework: l("替两个人点饮料。录下哪杯在店里喝、哪杯带走，再纠正一次冰量。", "Record an order for two. Say which drink is for here and which is to go. Correct the amount of ice once.", "Thu lời gọi đồ uống cho hai người. Nói rõ ly uống tại quán, ly mang đi và sửa lại lượng đá một lần."),
  },
  {
    unreviewed: true,
    id: "flower-count",
    contrast: contrasts["flower-count"],
    floor: 11,
    kind: "life",
    title: l("一束到底包几枝？", "How many stems per bouquet?", "Mỗi bó gói mấy cành?"),
    scene: l(
      "给聚会订花。电话里只听清了“七”和“八”，店主已经拿起包装纸了。先确认数量，再请她动手。",
      "You’re ordering flowers for a party. You caught “seven” and “eight” on the phone. The florist has the paper ready. Confirm the quantity before she wraps them.",
      "Bạn đặt hoa cho buổi gặp mặt. Qua điện thoại bạn chỉ nghe rõ “bảy” và “tám”. Chủ tiệm đã cầm giấy gói. Hãy chốt số lượng trước khi nhờ cô ấy gói.",
    ),
    background: l(
      "先听顾客说买了多少件，再换成买花。“七八枝”是个大概数，“七十八枝”中间有个“十”。电话里没听到“十”，也可能是信号断了。请对方报个确数，连单位一起复述。",
      "Hear how many items the shopper bought, then switch to flowers. 七八枝 is about seven or eight stems. 七十八枝 has 十 in the middle and means 78. A call can cut out. Ask for an exact number and repeat the unit too.",
      "Nghe khách nói đã mua bao nhiêu món rồi chuyển sang mua hoa. 七八枝 là khoảng bảy tám cành. 七十八枝 có 十 ở giữa, nghĩa là 78 cành. Điện thoại có thể bị ngắt tiếng. Hỏi số chính xác và nhắc lại cả đơn vị.",
    ),
    source: {
      name: l("相邻的数怎么表示大概", "Chinese Grammar Wiki · Approximate numbers", "Chinese Grammar Wiki · Số ước chừng"),
      url: "https://resources.allsetlearning.com/chinese/grammar/Approximating_with_sequential_numbers",
    },
    openers: [
      l("图里的小花束够摆几桌？你会怎么估？", "How many tables could that small bouquet decorate? How would you estimate it?", "Bó hoa nhỏ trong tranh đủ trang trí mấy bàn? Bạn ước tính thế nào?"),
      l("听教练说一个数量。中间有没有“十”？没听清时怎么问？", "Listen to a quantity from your coach. Did you hear 十? What would you ask if unsure?", "Nghe người hướng dẫn nói một số lượng. Bạn có nghe thấy 十 không? Chưa nghe rõ thì hỏi thế nào?"),
      l("订花的人说“每桌七八枝吧”，你会直接包八枝吗？", "The caller says “seven or eight stems per table.” Would you go ahead and wrap eight?", "Người đặt nói “mỗi bàn khoảng bảy tám cành”. Bạn có gói luôn tám cành không?"),
      l("两桌，每桌一束，每束八枝。怎么用一句话跟店主确认？", "Two tables, one bouquet each, eight stems per bouquet. Confirm the order in one sentence.", "Hai bàn, mỗi bàn một bó, mỗi bó tám cành. Bạn chốt lại với chủ tiệm trong một câu thế nào?"),
    ],
    followUps: ["如果店主听成了八束呢？", "报电话号码时，“七八”还表示大概吗？", "换成七八箱和七十八箱，接单前还要核对什么？"],
    phrases: [
      l("您刚才说的是七八枝，还是七十八枝？", "Was that seven or eight stems, or seventy-eight?", "Chị vừa nói bảy tám cành hay bảy mươi tám cành ạ?"),
      l("我刚才报的是个大概数。", "That was a rough estimate.", "Lúc nãy mình chỉ nói số ước chừng thôi."),
      l("就按八枝一束来包吧。", "Let’s go with eight stems per bouquet.", "Cứ gói tám cành một bó nhé."),
      l("一共要两束，分开包。", "Two bouquets in total, wrapped separately.", "Tổng cộng hai bó, gói riêng nhé."),
      l("加起来是十六枝，对吧？", "That’s sixteen stems altogether, right?", "Cộng lại là mười sáu cành, đúng không ạ?"),
      l("麻烦把数量发给我，我核对一下。", "Please send me the count so I can check it.", "Chị gửi số lượng cho tôi kiểm tra lại nhé."),
    ],
    upgrades: [
      {
        from: "反正七八，您看着办。", to: "我刚才说七八枝，现在定八枝。",
        why: { en: "Label the estimate and give a final number.", vi: "Tách rõ số ước chừng lúc đầu và số chốt sau cùng." },
      },
      {
        from: "我要八个花，两份。", to: "我要两束花，每束八枝。",
        why: { en: "束 counts bouquets. 枝 counts individual stems.", vi: "束 đếm bó hoa. 枝 đếm từng cành." },
      },
    ],
    homework: l("录一条订花留言。先说大概数，再说每束几枝、要几束、一共几枝。", "Record a flower order. Start with an estimate, then give the stems per bouquet, the bouquet count and the total.", "Thu lời nhắn đặt hoa. Ước chừng trước rồi nói số cành mỗi bó, số bó và tổng số cành."),
  },
  {
    unreviewed: true,
    id: "broken-call",
    contrast: contrasts["broken-call"],
    floor: 11,
    kind: "work",
    title: l("刚才那句卡了一下", "The call broke up", "Vừa rồi cuộc gọi bị ngắt tiếng"),
    scene: l(
      "你在仓库跟客户开视频会。对方说“听……见”，又说文件“打……开”。你只听到两头，怎么接着开会？",
      "You’re on a video call with a client at the warehouse. The sound drops in the middle of 听…见 and 打…开. How do you keep the meeting going?",
      "Bạn đang họp trực tuyến với khách ở kho. Tiếng bị ngắt ở giữa 听…见 và 打…开. Bạn tiếp tục cuộc họp thế nào?",
    ),
    background: l(
      "先听采访里的“接触不到”。动作和结果之间的“不”常读得很轻。换成“听得见、听不见”，留意中间很短的一拍。网络卡住时，换成“现在声音清楚吗”再问一遍。",
      "Listen for 接触不到 in the interview. 不 between an action and a result can be very light. Try 听得见 and 听不见. Listen for that brief middle syllable. If audio drops, ask whether the sound is clear now.",
      "Nghe cụm 接触不到 trong phỏng vấn. 不 giữa động tác và kết quả thường đọc nhẹ. So sánh 听得见 và 听不见, chú ý âm ngắn ở giữa. Nếu bị mất tiếng, hãy đổi cách hỏi xem giờ âm thanh đã rõ chưa.",
    ),
    source: {
      name: l("“得”和“不”放在哪儿", "Chinese Grammar Wiki · Potential complements", "Chinese Grammar Wiki · Bổ ngữ khả năng"),
      url: "https://resources.allsetlearning.com/chinese/grammar/Potential_complement",
    },
    openers: [
      l("看他的手势，你猜是他听不清，还是对方听不清？怎么验证？", "From his gesture, who is having trouble hearing? How would you check?", "Nhìn cử chỉ của anh ấy, theo bạn bên nào nghe không rõ? Kiểm tra thế nào?"),
      l("教练说“听得见”或“听不见”。你会接着讲，还是先停一下？", "Your coach says 听得见 or 听不见. Would you carry on or pause?", "Người hướng dẫn nói 听得见 hoặc 听不见. Bạn nói tiếp hay tạm dừng?"),
      l("客户说“收到了，打不开”。你还需要重发一模一样的文件吗？", "The client says the file arrived but won’t open. Would you resend the exact same file?", "Khách nói nhận được rồi nhưng mở không được. Bạn có gửi lại đúng tệp đó không?"),
      l("这次连数字也断了。你怎么约定改用文字，再确认对方看到了？", "Now the numbers cut out too. How would you switch to text and confirm the client saw them?", "Lần này đến cả con số cũng bị ngắt. Bạn đề nghị chuyển sang nhắn tin rồi xác nhận khách đã thấy thế nào?"),
    ],
    followUps: ["听不见和听不懂，解决办法一样吗？", "用英语说 I can hear you 和 Yes, I can，哪一个 can 更短？", "只听见对方说“没……题”，可以当成同意吗？", "换成越南语，有没有一个音没听清就会误会的例子？"],
    phrases: [
      l("刚才断了一下，能再说一遍吗？", "The call cut out. Could you repeat that?", "Vừa rồi bị mất tiếng, anh chị nhắc lại được không ạ?"),
      l("现在听得见我说话吗？", "Can you hear me now?", "Giờ anh chị nghe thấy tôi nói không ạ?"),
      l("我听得见，就是有点儿杂音。", "I can hear you. There’s a bit of background noise.", "Tôi nghe được, chỉ hơi có tiếng nhiễu."),
      l("我这边看得到画面，听不到声音。", "I can see the video, but I can’t hear anything.", "Bên tôi thấy hình nhưng không nghe được tiếng."),
      l("您是没收到，还是收到了打不开？", "Did the file not arrive, or did it arrive but fail to open?", "Anh chị chưa nhận được hay nhận rồi nhưng không mở được ạ?"),
      l("我把数字打在聊天框里，您看一下。", "I’ll type the numbers in the chat for you to check.", "Tôi sẽ gõ các con số vào khung chat, anh chị xem giúp nhé."),
    ],
    upgrades: [
      {
        from: "你说得不清楚。", to: "刚才声音断了，我没听全。",
        why: { en: "Explain the gap in the call without blaming the speaker.", vi: "Nói rõ cuộc gọi bị mất tiếng để người nghe không cảm thấy bị trách." },
      },
      {
        from: "文件不行吗？", to: "文件能打开吗？里面的字看得清吗？",
        why: { en: "Check opening the file and reading it separately.", vi: "Tách riêng việc mở được tệp và đọc rõ chữ trong tệp." },
      },
    ],
    homework: l("模拟一次通话中断。说清楚什么能听到、什么没听到，再请对方用文字确认。", "Act out a call breaking up. Say what you heard and what you missed, then ask for written confirmation.", "Giả lập một cuộc gọi bị ngắt tiếng. Nói rõ phần nghe được, phần bị mất rồi nhờ đối phương xác nhận bằng tin nhắn."),
  },
  {
    unreviewed: true,
    id: "boss-confirm-shipment",
    contrast: contrasts["boss-confirm-shipment"],
    floor: 11,
    kind: "work",
    boss: true,
    title: l("周五发，还是周五到？", "Ships Friday or arrives Friday?", "Thứ Sáu gửi hay thứ Sáu đến?"),
    scene: l(
      "教练扮客户，问“周五，十五箱全到，对吧？”今天是周三。中午十二点前确认地址，周五才能先发十箱。其余五箱和到货时间还没定。现在给客户回个电话。",
      "Your coach plays a client expecting all 15 boxes on Friday. It’s Wednesday. If the address is confirmed before noon today, ten boxes can ship Friday. The other five and arrival dates are still open. Call back.",
      "Người hướng dẫn đóng vai khách, tưởng thứ Sáu sẽ nhận đủ 15 thùng. Hôm nay là thứ Tư. Nếu xác nhận địa chỉ trước 12 giờ trưa nay thì thứ Sáu mới gửi trước được 10 thùng. Năm thùng còn lại và ngày hàng đến chưa chốt. Hãy gọi lại.",
    ),
    background: l(
      "先听采访里的“如果……的话”。说得快时，“的话”和后半句常连在一起。回到订单，先听条件，再抓“发”还是“到”。教练换个词重读，听听他最在意哪件事。",
      "Listen for 如果…的话 in the interview. 的话 can run into what follows. On the call, catch the condition first. Then listen for 发 or 到. Have the coach shift the emphasis. What matters most to the client?",
      "Nghe 如果…的话 trong phỏng vấn. Khi nói nhanh, 的话 có thể nối liền với vế sau. Quay lại đơn hàng, nghe điều kiện trước rồi phân biệt 发 với 到. Nhờ người hướng dẫn đổi chỗ nhấn. Khách quan tâm nhất điều gì?",
    ),
    source: {
      name: l("普通话里的重音和停顿", "Focus and boundaries in Mandarin", "Trọng âm và ranh giới cụm từ trong tiếng Phổ thông"),
      url: "https://doi.org/10.1159/000453082",
    },
    openers: [
      l("客户只说了句“就周五吧”。怎么问清是周五发，还是周五到？", "The client says, “Let’s go with Friday.” How would you check whether they mean shipment or delivery?", "Khách chỉ nói “Chốt thứ Sáu nhé”. Bạn hỏi thế nào để biết là gửi đi hay nhận hàng vào thứ Sáu?"),
      l("客户把“十五箱”说得特别重。怎么接话，让他知道你听懂了他在担心什么？", "The client stresses all fifteen boxes. How do you address that concern first?", "Khách nhấn mạnh mười lăm thùng. Bạn trả lời thế nào cho đúng điều họ đang lo?"),
      l("客户说“下午一点才有地址”。原来的发货安排还能保证吗？", "The address won’t be available until 1 pm. Can you still promise the original dispatch plan?", "Khách nói một giờ chiều mới có địa chỉ. Bạn còn đảm bảo được lịch gửi ban đầu không?"),
      l("挂电话前，请把条件、第一批数量和下次回话时间再说一遍。", "Before hanging up, recap the condition, the size of the first batch and when you’ll call back.", "Trước khi cúp máy, nhắc lại điều kiện, số lượng đợt đầu và giờ sẽ báo lại."),
    ],
    followUps: ["先发十箱和只发十箱，客户听了会怎么想？", "说“下午回您”，对方还得追问什么？", "现在换你当客户。听完能直接排人收货了吗？"],
    phrases: [
      l("我怕咱们说的不是同一个时间。", "I think we may be talking about two different times.", "Tôi e là hai bên đang nói đến hai mốc thời gian khác nhau."),
      l("您问的是发货时间，还是到货时间？", "Are you asking when we ship or when it arrives?", "Anh chị muốn hỏi lúc gửi hàng hay lúc hàng đến ạ?"),
      l("今天中午十二点前，麻烦您确认一下地址。", "Please confirm the address before noon today.", "Nhờ anh chị xác nhận địa chỉ trước 12 giờ trưa nay."),
      l("这样的话，周五能先发十箱。", "In that case, we can ship ten boxes first on Friday.", "Như vậy thứ Sáu bên tôi có thể gửi trước mười thùng."),
      l("另外五箱的时间还没定。", "We don’t have a firm date for the other five yet.", "Lịch gửi năm thùng còn lại vẫn chưa chốt."),
      l("我跟物流核实一下，下午三点前给您回话。", "I’ll check with the carrier and get back to you before 3 pm.", "Tôi sẽ kiểm tra với bên vận chuyển và báo lại trước ba giờ chiều."),
    ],
    upgrades: [
      {
        from: "周五可以。", to: "地址按时确认的话，周五能发，哪天到还得再查。",
        why: { en: "Keep the condition and separate dispatch from arrival.", vi: "Giữ rõ điều kiện và tách ngày gửi khỏi ngày hàng đến." },
      },
      {
        from: "那五箱我过会儿说。", to: "另外五箱我去问，今天下午三点前回您。",
        why: { en: "Commit to the next update even when the shipment date is unknown.", vi: "Dù chưa rõ ngày gửi, vẫn có thể hẹn giờ báo lại cụ thể." },
      },
    ],
    homework: l("录一条给客户的语音。说清几点前要地址、周五发几箱、还差几箱、几点回话。请对方复述一遍。", "Record a message with the address cutoff, Friday dispatch count, remaining quantity and callback time. Ask the client to repeat the plan.", "Thu lời nhắn nêu hạn xác nhận địa chỉ, số thùng gửi thứ Sáu, số còn lại và giờ báo lại. Mời khách nhắc lại kế hoạch."),
  },
];
