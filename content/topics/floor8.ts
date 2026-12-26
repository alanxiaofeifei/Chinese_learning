import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor8: Topic[] = [
  {
    unreviewed: true,
    id: "concert-buddy",
    floor: 8,
    kind: "life",
    title: l("找个搭子听现场", "Finding a concert buddy", "Tìm bạn đi nghe nhạc trực tiếp"),
    scene: l(
      "周末有场露天演出，你在同好群里找人一起去。和刚认识的搭子约好碰头、看演出和散场。",
      "Find someone in a fan group to join you for an outdoor show. Agree where to meet and what to do before and after.",
      "Bạn tìm người trong nhóm cùng sở thích đi xem buổi diễn ngoài trời cuối tuần. Hẹn chỗ gặp và bàn xem lúc xem diễn và tan buổi sẽ làm gì.",
    ),
    background: l(
      "“饭搭子”“球搭子”常指只约着做某件事的人。一起吃饭挺聊得来，算不算已经成了朋友？",
      "饭搭子 and 球搭子 can be people you only meet for meals or sports. If you hit it off over lunch, are you friends yet?",
      "饭搭子 và 球搭子 có thể chỉ là bạn ăn cùng hay chơi bóng cùng. Ăn chung nói chuyện hợp thì đã là bạn bè chưa?",
    ),
    openers: [
      l("一个人看演出，你自在吗？", "Are you comfortable going to a show alone?", "Đi xem biểu diễn một mình bạn có thấy thoải mái không?"),
      l("只能挑一场，你会为了谁去蹲票？", "If you could pick one show, whose tickets would you wait for?", "Nếu chỉ được chọn một buổi diễn, bạn sẽ canh vé xem ai?"),
      l("你想往前挤，搭子想坐后排，怎么商量？", "You want to get up front, your buddy prefers the back. How would you work it out?", "Bạn muốn lên gần sân khấu, người đi cùng thích ngồi phía sau. Hai bạn bàn thế nào?"),
      l("散场以后不想续摊，怎么说不扫兴？", "How would you skip the after-show hangout without spoiling the mood?", "Tan buổi bạn không muốn đi chơi tiếp. Từ chối sao cho khỏi mất vui?"),
    ],
    followUps: ["在哪个公共场所碰头最好找？", "如果只听过一首歌，算粉丝吗？", "对方突然放你鸽子，你还去吗？"],
    phrases: [
      l("有人缺个看演出的搭子吗？", "Anyone looking for a concert buddy?", "Có ai cần bạn đi xem biểu diễn cùng không?"),
      l("这场票我蹲了好几天。", "I kept checking for tickets for days.", "Mình canh vé buổi này mấy ngày liền."),
      l("这首歌越听越上头。", "The more I hear this song, the more hooked I get.", "Bài này càng nghe càng cuốn."),
      l("现场比视频里带劲多了。", "It's way more exciting live than on video.", "Xem trực tiếp đã hơn xem video nhiều."),
      l("咱们各看各的，散场再碰头？", "Shall we watch from different spots and meet up after?", "Hay mình cứ xem ở chỗ mình thích, tan buổi gặp lại nhé?"),
      l("我就不续摊了，你们玩得开心！", "I'll head home after this. Have fun!", "Mình không đi tăng hai đâu, mọi người chơi vui nhé!"),
    ],
    upgrades: [
      {
        from: "我要找一起听音乐的人。", to: "想找个搭子一起去听现场。",
        why: { en: "搭子 means someone who joins you for this activity.", vi: "搭子 là người cùng tham gia một hoạt động cụ thể với mình." },
      },
      {
        from: "我多听多喜欢这个歌。", to: "这首歌我越听越喜欢。",
        why: { en: "越…越… shows how your feelings grow.", vi: "越…越… diễn tả càng nghe càng thích." },
      },
    ],
    homework: l("给新搭子发段语音，约好见面地点，也说清散场后的打算。", "Send your new concert buddy a voice note with a meeting place and plans for after the show.", "Nhắn thoại cho bạn đi xem cùng để hẹn chỗ gặp và nói rõ dự định sau buổi diễn."),
  },
  {
    unreviewed: true,
    id: "pin-trade",
    floor: 8,
    kind: "life",
    title: l("第一次逛同人展", "First time at a fan art fair", "Lần đầu đi hội chợ sáng tác của fan"),
    scene: l(
      "朋友带你逛同人展。你看中一枚小猫徽章，想问能不能拿自己的兔子徽章换。",
      "A friend takes you to a fan art fair. Ask if you can trade your rabbit pin for a cat pin you like.",
      "Bạn theo bạn bè đi hội chợ tranh do fan sáng tác, thấy thích huy hiệu mèo và muốn hỏi đổi bằng huy hiệu thỏ của mình.",
    ),
    background: l(
      "在一些动漫圈里，“谷子”指周边，“吧唧”常指徽章。听到“吃谷”先别找饭馆。你们圈里有什么外人听不懂的词？",
      "In some fan circles, 谷子 means merchandise and 吧唧 often means a pin. 吃谷 can mean buying merch. What words do outsiders miss in your group?",
      "Trong một số nhóm fan hoạt hình, 谷子 là đồ liên quan đến tác phẩm, 吧唧 thường là huy hiệu. 吃谷 có thể là mua đồ fan. Nhóm bạn hay dùng từ nào người ngoài không hiểu?",
    ),
    openers: [
      l("图里的小动物，你最想带哪个回家？", "Which little animal from the picture would you take home?", "Trong tranh bạn muốn mang con vật nhỏ nào về nhà nhất?"),
      l("别人说“换谷”，你没听懂，怎么问？", "You hear 换谷 and don't understand. How would you ask?", "Nghe người ta nói 换谷 mà không hiểu, bạn hỏi thế nào?"),
      l("你只有一枚，怎么拒绝才不尴尬？", "If it's your only pin, how could you turn down a trade tactfully?", "Bạn chỉ có một chiếc, từ chối đổi thế nào cho đỡ ngại?"),
      l("家人问“这东西有什么用”，你怎么解释？", "How would you answer a relative who asks what it's good for?", "Người nhà hỏi “Mua cái này để làm gì?”, bạn giải thích sao?"),
    ],
    followUps: ["你小时候收集过什么？", "想拍别人的展示包，要怎么问？", "如果摊主是画这只猫的人，你想问什么？"],
    phrases: [
      l("我刚入坑，还不太懂。", "I'm new to this. I'm still figuring it out.", "Mình mới nhập hội, vẫn chưa rành lắm."),
      l("你说的“谷子”是指周边吗？", "By 谷子, do you mean fan merchandise?", "Bạn nói 谷子 là chỉ đồ lưu niệm của fan à?"),
      l("这枚吧唧也太可爱了吧！", "This pin is ridiculously cute!", "Cái huy hiệu này dễ thương quá trời!"),
      l("我拿这只兔子跟你换，行吗？", "Would you trade for this rabbit?", "Mình lấy con thỏ này đổi với bạn được không?"),
      l("不好意思，这枚我想自己留着。", "Sorry, I'd like to keep this one.", "Ngại quá, chiếc này mình muốn giữ lại."),
      l("我买的是个念想。", "I bought it to remember the moment.", "Mình mua để giữ làm kỷ niệm."),
    ],
    upgrades: [
      {
        from: "我昨天开始掉在这个圈子。", to: "我昨天才入坑。",
        why: { en: "入坑 is an informal way to say you got into a hobby.", vi: "入坑 là cách nói thân mật khi vừa mê một thú vui mới." },
      },
      {
        from: "你可以交换我这个吗？", to: "我能拿这个跟你换吗？",
        why: { en: "拿…跟你换 makes it clear what you're offering.", vi: "拿…跟你换 cho biết bạn dùng món gì để đổi." },
      },
    ],
    homework: l("先向同好提议换徽章，再用家人听得懂的话讲一遍。", "Suggest a pin trade to another fan, then retell it in words your family would understand.", "Đề nghị đổi huy hiệu với bạn cùng sở thích, sau đó kể lại sao cho người nhà dễ hiểu."),
  },
  {
    unreviewed: true,
    id: "park-reset",
    floor: 8,
    kind: "life",
    title: l("午休去公园发会儿呆", "A park break at noon", "Ra công viên thảnh thơi giờ nghỉ trưa"),
    scene: l(
      "午休只剩二十分钟。朋友想赶去网红店，你更想在树下坐坐。说服对方一起歇会儿。",
      "You have twenty minutes left for lunch. A friend wants to rush to a trendy café. Persuade them to relax under a tree instead.",
      "Giờ nghỉ trưa còn hai mươi phút. Bạn của bạn muốn chạy tới quán đang nổi. Rủ bạn ấy ngồi nghỉ dưới bóng cây đi.",
    ),
    background: l(
      "“公园二十分钟”在网上是个休息的提议。有人爱散步，有人宁愿坐着。二十分钟只是个说法，你最喜欢怎么放松？",
      "The “twenty-minute park break” is an idea people share online. Some walk and others sit. The duration is flexible. How do you unwind?",
      "“Hai mươi phút ở công viên” là một gợi ý nghỉ ngơi trên mạng. Có người đi dạo, có người ngồi yên. Thời lượng tùy bạn. Bạn thích thư giãn thế nào?",
    ),
    openers: [
      l("空出二十分钟，你最想干什么？", "What would you do with twenty free minutes?", "Rảnh hai mươi phút, bạn muốn làm gì nhất?"),
      l("上一次没看手机、光坐着，是什么时候？", "When did you last just sit without looking at your phone?", "Lần gần nhất bạn ngồi yên mà không xem điện thoại là khi nào?"),
      l("别人夸一个人有松弛感，通常在夸什么？", "When someone praises a person's 松弛感, what do they mean?", "Khi khen ai đó có 松弛感, người ta thường khen điều gì?"),
      l("看上去很悠闲，跟心里真的轻松，是一回事吗？", "Is looking relaxed the same as feeling relaxed?", "Trông thảnh thơi và thật sự thấy nhẹ lòng có giống nhau không?"),
    ],
    followUps: ["你会约谁来坐一会儿？", "心里还惦记着工作怎么办？", "怎么跟特别忙的同事提这个建议？"],
    phrases: [
      l("我就想发会儿呆。", "I just want to zone out for a bit.", "Mình chỉ muốn ngồi thẩn thơ một lát."),
      l("咱们别赶场了。", "Let's stop rushing from place to place.", "Mình đừng chạy hết chỗ này đến chỗ khác nữa."),
      l("出来透口气，给自己充充电。", "Let's get some air and recharge.", "Ra ngoài hít thở, nạp lại năng lượng chút đi."),
      l("这松弛感，我可太羡慕了。", "I wish I could be that laid-back.", "Mình mê cái vẻ thư thái ấy quá."),
      l("今天就想躺平一会儿。", "I just want to do nothing for a bit today.", "Hôm nay mình chỉ muốn nghỉ xả hơi một lát."),
      l("忙里偷闲，也挺好。", "It feels good to snatch a break on a busy day.", "Tranh thủ nghỉ giữa lúc bận rộn cũng thích thật."),
    ],
    upgrades: [
      {
        from: "我需要在这里做休息。", to: "我想在这儿歇会儿。",
        why: { en: "歇会儿 is a relaxed way to ask for a short break.", vi: "歇会儿 là cách nói thoải mái khi muốn nghỉ một lát." },
      },
      {
        from: "给我的身体加一点电。", to: "出来给自己充充电。",
        why: { en: "充充电 can mean restoring your energy.", vi: "充充电 còn có nghĩa là lấy lại năng lượng cho bản thân." },
      },
    ],
    homework: l("给忙碌的朋友留个邀请，说清去哪儿、待多久、为什么。", "Invite a busy friend out. Include where, how long and why.", "Rủ một người bạn bận rộn đi nghỉ một chút, nói rõ đi đâu, bao lâu và tại sao."),
  },
  {
    unreviewed: true,
    id: "group-reply",
    floor: 8,
    kind: "work",
    title: l("工作群里能接梗吗", "Jokes in the work chat", "Có nên đùa trong nhóm công việc?"),
    scene: l(
      "同事问周五能不能交稿，有人回了个表情包。先在熟人群里接一句，再给等答复的客户回消息。",
      "A coworker asks about a Friday deadline and gets a meme. Reply to friends at work, then to the client waiting for an answer.",
      "Đồng nghiệp hỏi thứ Sáu nộp bản thảo được không, có người trả lời bằng ảnh chế. Đáp lại trong nhóm thân rồi nhắn cho khách đang đợi.",
    ),
    background: l(
      "“包的”在熟人之间可以表示“肯定行”，也可能是在开玩笑。换个群，对方会不会把玩笑当承诺？",
      "Among friends, 包的 can mean “absolutely” or be a joke. Could someone in another group mistake it for a promise?",
      "Giữa bạn bè, 包的 có thể nghĩa là “chắc chắn được”, cũng có thể chỉ là đùa. Sang nhóm khác, liệu có ai tưởng bạn đang hứa thật không?",
    ),
    openers: [
      l("你最常回的表情是什么意思？", "What does your most-used emoji mean?", "Biểu tượng bạn hay gửi nhất có ý nghĩa gì?"),
      l("只收到一个笑脸，你会当成答应了吗？", "Would you take a smiley alone as a yes?", "Chỉ nhận được mặt cười, bạn có coi là đồng ý không?"),
      l("对方回“包的”，你还需要追问什么？", "If someone replies 包的, what would you still ask?", "Người ta nhắn 包的, bạn còn cần hỏi gì?"),
      l("不确定能不能按时交，怎么回才能让客户放心？", "If you're unsure about the deadline, what would reassure the client?", "Chưa chắc kịp hạn, bạn trả lời sao để khách yên tâm?"),
    ],
    followUps: ["这个梗你第一次在哪儿听到的？", "如果新同事没听懂呢？", "要是交稿时间变了，第一句怎么说？"],
    phrases: [
      l("这个梗我没接住。", "I missed the joke.", "Mình không bắt được ý đùa này."),
      l("包的，交给我吧！", "You bet. Leave it to me!", "Chắc kèo, cứ để mình lo!"),
      l("你这表情是答应了，还是在逗我？", "Is that a yes, or are you teasing me?", "Gửi mặt này là đồng ý hay trêu mình đấy?"),
      l("说正经的，周五几点交？", "Seriously though, what time on Friday is it due?", "Nói nghiêm túc nhé, mấy giờ thứ Sáu phải nộp?"),
      l("我怕有歧义，跟您确认一下。", "Let me double-check so there's no misunderstanding.", "Tôi xin xác nhận lại với anh chị để tránh hiểu nhầm."),
      l("我下午三点前给您个准信儿。", "I'll give you a definite answer by three this afternoon.", "Trước ba giờ chiều tôi sẽ trả lời anh chị chính xác."),
    ],
    upgrades: [
      {
        from: "我不懂笑在哪里。", to: "这个梗我没接住。",
        why: { en: "没接住 admits that a joke went over your head.", vi: "没接住 là cách tự nhận mình chưa bắt được ý đùa." },
      },
      {
        from: "客户您放心，包的。", to: "我周五中午前把初稿发给您。",
        why: { en: "With a client, name the deliverable and a deadline you can meet.", vi: "Khi nói với khách, nêu rõ thứ sẽ gửi và thời hạn có thể giữ." },
      },
    ],
    homework: l("用两种语气答复“能按时交吗”，一条给熟人，一条给客户。", "Answer “Will it be on time?” once for a close colleague and once for a client.", "Trả lời “Có kịp hạn không?” một lần cho đồng nghiệp thân và một lần cho khách."),
  },
  {
    unreviewed: true,
    id: "live-shop",
    floor: 8,
    kind: "work",
    boss: true,
    title: l("直播间里卖杯子", "Selling a mug on a livestream", "Bán bình giữ nhiệt trên livestream"),
    scene: l(
      "你当主播，我当助播兼观众。演示杯盖的用法，回应漏水的疑问，再劝一位不合适的买家先别下单。",
      "You're the host. I'm your assistant and a viewer. Show how the lid works, answer a leak question and talk one unsuitable buyer out of ordering.",
      "Bạn dẫn livestream, tôi vừa hỗ trợ vừa đóng vai người xem. Hãy chỉ cách dùng nắp, trả lời về rò nước và khuyên một khách chưa phù hợp khoan đặt.",
    ),
    background: l(
      "“种草”让人想买，“劝退”让人打消念头。“闭眼入”是很强的推荐。听到这句话，你还会去查什么？",
      "种草 makes you want to buy. 劝退 puts you off. 闭眼入 is a very strong recommendation. What would you still check?",
      "种草 khiến người ta muốn mua, 劝退 khiến người ta chùn bước. 闭眼入 là lời khuyên mua rất chắc nịch. Nghe vậy bạn vẫn sẽ kiểm tra gì?",
    ),
    openers: [
      l("不用“好用”，你怎么介绍这个杯子？", "How would you pitch this mug without saying it's handy?", "Không dùng từ “tiện”, bạn giới thiệu chiếc bình này thế nào?"),
      l("哪句推荐让你当场被种草了？", "What pitch once made you want something right away?", "Lời giới thiệu nào từng khiến bạn muốn mua ngay?"),
      l("我把杯子横着放进包里，会漏吗？", "Will it leak if I put it sideways in my bag?", "Tôi đặt bình nằm ngang trong túi thì có rò nước không?"),
      l("没有测过保温时间，观众却追着问，怎么办？", "You haven't timed how long it stays hot. What do you tell a persistent viewer?", "Bạn chưa đo thời gian giữ nhiệt mà người xem cứ hỏi, bạn trả lời thế nào?"),
    ],
    followUps: ["助播只给你十秒，先展示哪儿？", "观众手小，单手拿得住吗？", "有人刷屏问最低价，怎么回应？"],
    phrases: [
      l("我先给大家演示一下。", "Let me show you how it works.", "Để mình làm thử cho mọi người xem."),
      l("我是被这个杯盖种草的。", "The lid is what sold me on it.", "Mình mê chiếc bình này là vì cái nắp."),
      l("先别急着下单。", "Hold off on ordering for a moment.", "Khoan đặt hàng đã nhé."),
      l("咱们拿清水试一下。", "Let's test it with plain water.", "Mình thử bằng nước lọc nhé."),
      l("实话实说，这个我没测过。", "Honestly, I haven't tested that.", "Nói thật là mình chưa thử phần đó."),
      l("想单手开盖的话，这款可能不太合适。", "If you need to open it one-handed, this one may not suit you.", "Nếu muốn mở nắp bằng một tay thì mẫu này có lẽ chưa phù hợp."),
    ],
    upgrades: [
      {
        from: "你们都可以闭眼入，肯定不漏。", to: "我把盖子拧紧，倒过来给大家看。",
        why: { en: "Show the actual test instead of promising it never leaks.", vi: "Hãy cho xem cách thử cụ thể thay vì cam đoan không bao giờ rò nước." },
      },
      {
        from: "这个产品让我产生购买欲望。", to: "我一看这个杯盖就被种草了。",
        why: { en: "种草 is a casual way to talk about wanting a product.", vi: "种草 là cách nói thân mật khi thấy món gì rồi muốn mua." },
      },
    ],
    homework: l("录一段直播，展示一个细节，说一个优点，再提醒谁可能用不惯。", "Record a mini sales demo. Show one detail, name a benefit and say who might find it awkward.", "Thu một đoạn bán hàng ngắn, mô tả một chi tiết, nêu một ưu điểm rồi nhắc ai có thể thấy khó dùng."),
  },
];
