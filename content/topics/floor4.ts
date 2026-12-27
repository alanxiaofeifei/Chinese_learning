import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

/** 4 楼 · 像个本地人：听懂弦外之音，把故事讲好听。 */
export const floor4: Topic[] = [
  {
    unreviewed: true,
    id: "festivals",
    floor: 4,
    kind: "life",
    title: l("过年过节", "New Year and festivals", "Tết và lễ hội"),
    scene: l(
      "越南过年和中国过年，像在哪儿，不像在哪儿？互相讲给对方听。",
      "How are Tết and Chinese New Year alike, and how are they different? Tell each other.",
      "Tết Việt Nam và Tết Trung Quốc giống nhau ở đâu, khác nhau ở đâu? Kể cho nhau nghe.",
    ),
    openers: [
      l("你们过年最重要的是哪一天？", "Which day matters most at New Year?", "Tết ở bạn ngày nào quan trọng nhất?"),
      l("过年必须吃什么？", "What do you absolutely have to eat?", "Tết nhất định phải ăn gì?"),
      l("红包给多少？给谁？", "How much goes in a red envelope, and who gets one?", "Lì xì bao nhiêu? Cho ai?"),
      l("过年有什么不能做的事？", "What are the New Year taboos?", "Ngày Tết kiêng làm gì?"),
    ],
    followUps: ["这个风俗是怎么来的？", "你小时候过年跟现在有什么不一样？", "过年最怕亲戚问你什么？"],
    phrases: [
      l("过年就图个热闹。", "New Year is all about the lively atmosphere.", "Tết là để cho vui, cho đông."),
      l("一年到头，就盼着这几天。", "All year long we look forward to these few days.", "Cả năm chỉ mong mấy ngày này."),
      l("红包拿来！", "Where's my red envelope?", "Lì xì đâu nào!"),
      l("年味越来越淡了。", "New Year doesn't feel the way it used to.", "Không khí Tết ngày càng nhạt."),
      l("祝你新的一年顺顺利利！", "Wishing you a smooth year ahead!", "Chúc bạn năm mới thuận buồm xuôi gió!"),
    ],
    upgrades: [
      {
        from: "新年快乐，祝你很多钱。",
        to: "新年快乐，恭喜发财！",
        why: {
          en: "Set phrases beat translated wishes: 恭喜发财, 万事如意, 身体健康.",
          vi: "Dùng câu chúc cố định thay vì dịch từng chữ: 恭喜发财, 万事如意, 身体健康.",
        },
      },
      {
        from: "我们也有这个文化一样。",
        to: "我们也一样，也有这个风俗。",
        why: {
          en: "“一样” can't hang at the end. A custom is 风俗; 文化 is culture as a whole.",
          vi: "“一样” không đặt lơ lửng ở cuối. Phong tục là 风俗; 文化 là văn hóa nói chung.",
        },
      },
    ],
    homework: l("给中国同事录一条拜年语音，至少两句吉祥话。", "Record a New Year greeting for a Chinese colleague with at least two lucky phrases.", "Ghi một lời chúc Tết cho đồng nghiệp Trung Quốc, ít nhất hai câu chúc tốt lành."),
  },
  {
    unreviewed: true,
    id: "polite-words",
    floor: 4,
    kind: "life",
    title: l("客气话背后的意思", "What polite words really mean", "Ý thật sau lời khách sáo"),
    scene: l(
      "中国人说“改天请你吃饭”，是真的要请吗？一起猜几句话的真实意思。",
      "When a Chinese person says “let me treat you some day”, do they mean it? Guess what a few phrases really mean.",
      "Người Trung Quốc nói “hôm nào mời bạn ăn cơm” có phải thật không? Cùng đoán ý thật của vài câu.",
    ),
    openers: [
      l("别人夸你中文好，你怎么回？", "Someone praises your Chinese. What do you say?", "Có người khen tiếng Trung của bạn, bạn đáp thế nào?"),
      l("“改天一起吃饭”，你会当真吗？", "“Let's eat together some day”: would you take it literally?", "“Hôm nào đi ăn nhé”, bạn có tin thật không?"),
      l("老板说“你再看看”，是什么意思？", "Your boss says “你再看看”. What does it mean?", "Sếp nói “你再看看” là ý gì?"),
      l("越南人的客气话有哪些？", "What polite phrases do Vietnamese people use?", "Người Việt có những câu khách sáo nào?"),
    ],
    followUps: ["你有没有因为听不懂客气话闹过误会？", "“还行”到底是好还是不好？", "怎么拒绝才不伤人？"],
    phrases: [
      l("哪里哪里，还差得远呢。", "Oh no, I still have a long way to go.", "Đâu có đâu có, còn kém xa lắm."),
      l("您太客气了。", "You're too kind.", "Anh/chị khách sáo quá."),
      l("来就来嘛，还带什么东西！", "Just come, you didn't need to bring anything!", "Đến là được rồi, còn mang quà làm gì!"),
      l("改天有空一起坐坐。", "Let's get together some time.", "Hôm nào rảnh cùng ngồi nói chuyện nhé."),
      l("那我就不客气了。", "Then I won't stand on ceremony.", "Vậy mình không khách sáo nữa nhé."),
    ],
    upgrades: [
      {
        from: "是的，我的中文很好。",
        to: "过奖了，还在学呢。",
        why: {
          en: "Plain agreement with praise can sound boastful. 过奖了 or 还在学呢 is the usual reply.",
          vi: "Nhận lời khen thẳng dễ bị coi là khoe. Thường đáp 过奖了 hoặc 还在学呢.",
        },
      },
      {
        from: "你什么时候请我吃饭？你说了的。",
        to: "上次说一起吃饭，这周有空吗？我来请。",
        why: {
          en: "Turn a vague promise into a real plan by offering a time yourself.",
          vi: "Biến lời hứa chung chung thành hẹn thật bằng cách tự đề nghị thời gian.",
        },
      },
    ],
    homework: l("录两句话：别人夸你，你客气地回，再夸回去。", "Record two lines: accept a compliment modestly, then return one.", "Ghi hai câu: khiêm tốn đáp lời khen, rồi khen lại."),
  },
  {
    unreviewed: true,
    id: "embarrassing-story",
    floor: 4,
    kind: "life",
    title: l("讲一件糗事", "Tell an embarrassing story", "Kể một chuyện xấu hổ"),
    scene: l(
      "讲故事最练口语：开头、意外、结果，一口气讲两分钟，教练只听不打断。",
      "Storytelling is the best speaking practice: a start, a surprise, an ending. Two minutes straight, the coach only listens.",
      "Kể chuyện là cách luyện nói tốt nhất: mở đầu, bất ngờ, kết quả. Nói liền hai phút, huấn luyện viên chỉ nghe.",
    ),
    openers: [
      l("说中文闹过什么笑话？", "Ever had a funny mix-up in Chinese?", "Bạn từng nói nhầm tiếng Trung chuyện gì buồn cười?"),
      l("最近一次特别尴尬是什么时候？", "When was the last time you felt really awkward?", "Lần gần nhất bạn thấy ngượng chín mặt là khi nào?"),
      l("当时周围的人什么反应？", "How did the people around you react?", "Lúc đó mọi người xung quanh phản ứng thế nào?"),
      l("现在想起来，你还觉得丢人吗？", "Looking back, does it still embarrass you?", "Giờ nghĩ lại bạn còn thấy xấu hổ không?"),
    ],
    followUps: ["（两分钟内不打断，只点头）", "讲到最好笑的地方，慢一点，再讲一遍。", "换成别人讲这件事，会怎么讲？"],
    phrases: [
      l("你猜怎么着？", "Guess what happened?", "Bạn đoán xem chuyện gì?"),
      l("我当时脸都红了。", "My face went bright red.", "Lúc đó mặt mình đỏ bừng."),
      l("恨不得找个地缝钻进去。", "I wanted the ground to swallow me up.", "Chỉ muốn độn thổ cho xong."),
      l("结果你知道吗，全搞错了！", "And you know what? It was all wrong!", "Kết quả bạn biết không, nhầm hết!"),
      l("现在想想还挺好笑的。", "Thinking about it now, it's pretty funny.", "Giờ nghĩ lại cũng thấy buồn cười."),
    ],
    upgrades: [
      {
        from: "我去商店，我买东西，我没有带钱。",
        to: "我去商店买东西，买完才发现没带钱。",
        why: {
          en: "Drop the repeated 我 and link events with 才发现, 结果, 后来.",
          vi: "Bỏ chữ 我 lặp lại và nối sự việc bằng 才发现, 结果, 后来.",
        },
      },
      {
        from: "我非常不好意思的时候。",
        to: "当时尴尬死了。",
        why: {
          en: "“…的时候” leaves the listener waiting. “尴尬死了” lands the feeling.",
          vi: "“…的时候” khiến người nghe chờ vế sau. “尴尬死了” diễn tả trọn cảm xúc.",
        },
      },
    ],
    homework: l("把今晚的故事再讲一遍，压到一分钟。", "Retell tonight's story in one minute.", "Kể lại câu chuyện tối nay trong một phút."),
  },
  {
    unreviewed: true,
    id: "write-to-client",
    floor: 4,
    kind: "work",
    title: l("写给客户的消息", "Messages to clients", "Tin nhắn gửi khách hàng"),
    scene: l(
      "口语和书面语不一样。把一段口头说明，改成能直接发给客户的消息。",
      "Spoken and written Chinese differ. Turn a spoken explanation into a message you could send a client as is.",
      "Văn nói và văn viết khác nhau. Biến một lời giải thích miệng thành tin nhắn gửi được ngay cho khách.",
    ),
    openers: [
      l("发给客户的第一句话写什么？", "What's your first line to a client?", "Câu đầu tiên gửi khách viết gì?"),
      l("坏消息放前面还是放后面？", "Do you put bad news first or last?", "Tin xấu để trước hay để sau?"),
      l("怎么催客户回复，又不让他烦？", "How do you nudge a client without annoying them?", "Nhắc khách trả lời thế nào mà không làm phiền?"),
      l("你最近写的一份报告，哪句最难写？", "In your latest report, which sentence was hardest?", "Báo cáo gần đây, câu nào khó viết nhất?"),
    ],
    followUps: ["这句再短一点，能不能只剩十个字？", "把“我觉得”去掉，怎么写？", "这段话客户看完，知道要做什么吗？"],
    phrases: [
      l("附件是本周的检验报告，请查收。", "Please find this week's inspection report attached.", "Đính kèm là báo cáo kiểm tra tuần này, vui lòng xem."),
      l("如有疑问，请随时联系我。", "If you have any questions, please contact me any time.", "Nếu có thắc mắc, xin liên hệ tôi bất cứ lúc nào."),
      l("经确认，该批产品可以正常出货。", "We confirm that this batch can ship as normal.", "Sau khi xác nhận, lô hàng này có thể xuất bình thường."),
      l("初步判断是运输过程中造成的。", "Our initial view is that it happened in transit.", "Nhận định ban đầu là phát sinh trong quá trình vận chuyển."),
      { ...l("想跟您确认一下，资料收到了吗？", "Just checking, did you receive the documents?", "Xin xác nhận với anh/chị, đã nhận được tài liệu chưa?"), tw: "想跟您確認一下，資料有收到嗎？" },
    ],
    upgrades: [
      {
        from: "我发给你报告了，你看看。",
        to: "您好，报告已发到您邮箱，请查收。",
        why: {
          en: "Written style: 您, 已 for “already”, 请查收 for “please check it”.",
          vi: "Văn viết: dùng 您, 已 cho “đã”, 请查收 cho “vui lòng kiểm tra”.",
        },
      },
      {
        from: "这个问题的原因是因为机器坏了。",
        to: "原因是设备故障，目前已修复。",
        why: {
          en: "Use 原因是 or 因为, never both. 设备故障 is the written form of 机器坏了.",
          vi: "Chỉ dùng 原因是 hoặc 因为, không dùng cả hai. 设备故障 là cách viết của 机器坏了.",
        },
      },
    ],
    homework: l("写一条三句话的客户消息，拍照发过来。", "Write a three-sentence client message and send a photo of it.", "Viết một tin nhắn ba câu cho khách, chụp ảnh gửi qua."),
  },
  {
    unreviewed: true,
    id: "boss-client-dinner",
    floor: 4,
    kind: "work",
    boss: true,
    title: l("陪客户吃饭", "Dinner with a client", "Đi ăn với khách hàng"),
    scene: l(
      "教练演客户。点菜、介绍越南菜、敬酒、闲聊、抢着买单，全程不谈工作。",
      "The coach plays the client. Order, introduce Vietnamese food, toast, chat and fight over the bill, without talking shop.",
      "Huấn luyện viên đóng vai khách. Gọi món, giới thiệu món Việt, mời rượu, tán gẫu, giành trả tiền, không nói chuyện công việc.",
    ),
    openers: [
      l("你来点吧，我第一次来，什么都不懂。", "You order, it's my first time, I know nothing.", "Bạn gọi đi, tôi mới đến lần đầu, không biết gì cả."),
      l("这个是什么？怎么吃？", "What's this? How do I eat it?", "Cái này là gì? Ăn thế nào?"),
      l("来，我敬你一杯，这几天辛苦了。", "Here, a toast to you, thanks for the last few days.", "Nào, tôi kính bạn một ly, mấy ngày nay vất vả rồi."),
      l("今天这顿我来，别跟我抢。", "This one's on me, don't fight me for it.", "Bữa này để tôi, đừng giành với tôi."),
    ],
    followUps: ["我不能吃辣，怎么办？", "你不喝酒，怎么推？", "你们越南人喝咖啡，是不是都很甜？"],
    phrases: [
      l("您有什么忌口的吗？", "Is there anything you don't eat?", "Anh/chị có kiêng món gì không?"),
      l("这是我们这儿的特色，您一定得尝尝。", "This is our local specialty, you have to try it.", "Đây là đặc sản chỗ chúng tôi, anh/chị nhất định phải thử."),
      l("我酒量不行，以茶代酒，敬您一杯。", "I can't drink much, so let me toast you with tea.", "Tửu lượng tôi kém, xin lấy trà thay rượu kính anh/chị."),
      l("别客气，就当在自己家。", "Make yourself at home.", "Đừng khách sáo, cứ tự nhiên như ở nhà."),
      l("您大老远过来，哪能让您买单！", "You came all this way, I can't let you pay!", "Anh/chị đi xa đến đây, sao để anh/chị trả tiền được!"),
    ],
    upgrades: [
      {
        from: "你吃这个，很好吃。",
        to: "您尝尝这个，看合不合口味。",
        why: {
          en: "“尝尝” invites, “吃” orders. “合不合口味” lets the guest decide.",
          vi: "“尝尝” là mời, “吃” như ra lệnh. “合不合口味” để khách tự nhận xét.",
        },
      },
      {
        from: "我不喝酒，不要给我。",
        to: "我真喝不了，以茶代酒，您随意。",
        why: {
          en: "Refuse the drink but accept the toast: 以茶代酒, then 您随意.",
          vi: "Từ chối rượu nhưng vẫn nhận lời chúc: 以茶代酒, rồi 您随意.",
        },
      },
    ],
    homework: l("录 30 秒：给中国客户介绍一道你最喜欢的越南菜。", "Record 30 seconds: introduce your favorite Vietnamese dish to a Chinese client.", "Ghi âm 30 giây: giới thiệu món Việt bạn thích nhất cho khách Trung Quốc."),
  },
];
