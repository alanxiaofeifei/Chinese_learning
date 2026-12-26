import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor7: Topic[] = [
  {
    unreviewed: true,
    id: "moon-festival",
    floor: 7,
    kind: "life",
    title: l("中秋，分一块月饼", "Sharing a mooncake", "Chia nhau một chiếc bánh trung thu"),
    scene: l(
      "中秋晚上，有人没能回家。你切开最后一块月饼，给家里打个视频电话。",
      "Someone couldn't make it home for the Mid-Autumn Festival. Cut the last mooncake and video call the family.",
      "Đêm Trung thu có người không về nhà được. Bạn cắt chiếc bánh cuối cùng rồi gọi video cho cả nhà.",
    ),
    background: l(
      "有人中秋赏月盼团圆，有人从小最盼着提灯笼、看舞狮。你家的中秋，主角是谁？",
      "Some look forward to a reunion under the moon. Others grew up waiting for lanterns and lion dances. Who gets the spotlight in your family?",
      "Có người mong sum vầy ngắm trăng, có người từ bé đã háo hức rước đèn, xem múa lân. Nhà bạn đón Trung thu chủ yếu cho ai?",
    ),
    openers: [
      l("这块月饼，你想把哪一半留给谁？", "Which half would you save, and for whom?", "Bạn muốn để dành nửa bánh nào cho ai?"),
      l("你小时候过中秋，最盼着什么？", "What did you look forward to most at Mid-Autumn as a kid?", "Hồi bé, đến Trung thu bạn mong nhất điều gì?"),
      l("你家过节，有什么事年年都做？", "What does your family do every year for the festival?", "Năm nào đến dịp này nhà bạn cũng làm gì?"),
      l("家人不在身边，怎么也能过出点节日的味道？", "How do you make it feel like a holiday away from family?", "Ở xa gia đình, làm sao để vẫn có không khí ngày lễ?"),
    ],
    followUps: ["谁总把蛋黄那一半让给你？", "你那边会猜灯谜吗？出一道简单的。", "假如电话那头是奶奶，你怎么开口？"],
    phrases: [
      l("最大那块我给你留着呢。", "I saved the biggest piece for you.", "Miếng to nhất mình để dành cho bạn đấy."),
      l("我吃一小口，应个景。", "I'll have a bite to get in the spirit.", "Cho mình ăn một miếng cho có không khí."),
      l("一到中秋，我就想家。", "I get homesick every Mid-Autumn Festival.", "Cứ đến Trung thu là mình lại nhớ nhà."),
      l("你们那边看得见月亮吗？", "Can you see the moon where you are?", "Chỗ mọi người có thấy trăng không?"),
      l("人齐了才有过节的感觉。", "It only feels like a holiday when we're all together.", "Đủ mặt cả nhà mới có không khí ngày lễ."),
      l("咱们隔着屏幕也算团圆了。", "Even on a screen, this counts as a reunion.", "Gặp nhau qua màn hình cũng coi như đoàn viên rồi."),
    ],
    upgrades: [
      {
        from: "我吃月饼是为了参加节日。", to: "我就尝一口，应个景。",
        why: { en: "应个景 means doing a little something for the occasion.", vi: "应个景 là làm chút gì đó cho có không khí ngày lễ." },
      },
      {
        from: "我给妈妈保存了一块月饼。", to: "我给我妈留了块月饼。",
        why: { en: "留了块 is the everyday way to say you saved someone a piece.", vi: "Để phần cho ai một miếng thì nói 留了块." },
      },
    ],
    homework: l("给没回家的人留段语音，说你留了什么，再约个时间一起赏月。", "Leave a message saying what you saved and suggest a time to admire the moon together.", "Nhắn thoại cho người chưa về nhà, nói bạn để phần gì và hẹn giờ cùng ngắm trăng."),
  },
  {
    unreviewed: true,
    id: "shadow-play",
    floor: 7,
    kind: "life",
    title: l("皮影戏，幕布背后", "Behind the shadow screen", "Sau màn múa rối bóng"),
    scene: l(
      "看完一出皮影戏，师傅请你到幕后试试。马刚跑两步，就摔了一跤。",
      "After the show, the puppeteer lets you try. Your horse takes two steps and falls over.",
      "Xem xong màn rối bóng, bạn được nghệ nhân mời vào diễn thử. Ngựa mới chạy hai bước đã ngã.",
    ),
    background: l(
      "演皮影时，灯光把影人的动作投到幕布上。有的戏班还要一边操纵影人一边唱。越南的水上木偶戏又是怎么演的？",
      "Light projects the puppets' movements onto a screen. In some troupes the puppeteers sing too. How does Vietnamese water puppetry work?",
      "Ánh đèn chiếu bóng những con rối lên màn. Ở một số đoàn, người điều khiển rối còn hát. Thế còn múa rối nước Việt Nam thì diễn thế nào?",
    ),
    openers: [
      l("要是只能看一边，你选台前还是幕后？", "If you could watch just one side, would you choose the stage or backstage?", "Nếu chỉ được xem một phía, bạn chọn trước hay sau màn?"),
      l("不用说话，怎么让人看出这匹马在害怕？", "How could you show that the horse is scared without words?", "Không nói lời nào, làm sao diễn cho người ta thấy con ngựa đang sợ?"),
      l("哪件事你亲手试过，才知道有多难？", "What looked easy until you tried it yourself?", "Việc gì đến khi tự tay làm bạn mới biết là khó?"),
      l("把一出老戏剪成一分钟，什么一定要留？", "If you cut an old show down to a minute, what would you keep?", "Nếu rút một vở diễn xưa xuống còn một phút, bạn nhất định giữ đoạn nào?"),
    ],
    followUps: ["你刚才先动了哪根杆？", "请师傅慢一点再演一遍，你会怎么说？", "让皮影骑手遇上送外卖的，会发生什么？"],
    phrases: [
      l("原来还有这么多讲究。", "I had no idea there was so much to it.", "Hóa ra có nhiều điều phải để ý thế."),
      l("我也想上手试试。", "I'd love to try it myself.", "Tôi cũng muốn tự tay thử."),
      l("看着容易，做起来难。", "It looks easy until you try.", "Nhìn thì dễ, làm mới khó."),
      l("我这手一抖，马就摔了。", "My hand shook and down went the horse.", "Tay tôi run một cái là ngựa ngã ngay."),
      l("外行看热闹，内行看门道。", "A casual viewer sees the show. An expert sees the craft.", "Người ngoài nghề xem cho vui, người trong nghề nhìn ra kỹ thuật."),
      l("台上一分钟，台下十年功。", "A minute on stage takes years of practice.", "Một phút trên sân khấu là mười năm khổ luyện."),
    ],
    upgrades: [
      {
        from: "我想做一次这个。", to: "能让我上手试试吗？",
        why: { en: "上手试试 asks to try the skill yourself.", vi: "上手试试 là xin tự tay làm thử." },
      },
      {
        from: "我到现在明白了这个的难。", to: "我一试才知道有多难。",
        why: { en: "一…才… links the attempt to the realization.", vi: "一…才… nhấn mạnh phải thử mới hiểu." },
      },
    ],
    homework: l("讲一件自己出过糗的小事，结尾用“看着容易，做起来难”。", "Tell a funny story about a slip-up and end with “It looks easier than it is.”", "Kể một lần bạn bị quê rồi kết bằng câu “Nhìn thì dễ, làm mới khó”."),
  },
  {
    unreviewed: true,
    id: "old-lane",
    floor: 7,
    kind: "life",
    title: l("老街该怎么改", "A new look for an old street", "Phố cũ nên đổi thế nào"),
    scene: l(
      "常去的包子铺要搬走，街口又要开咖啡店。你和邻居在早餐摊前聊起老街的变化。",
      "Your regular bun shop is moving and another café is opening. Chat with a neighbor over breakfast.",
      "Tiệm bánh bao quen sắp chuyển đi, đầu phố lại sắp có quán cà phê. Bạn trò chuyện với hàng xóm ở quầy đồ ăn sáng.",
    ),
    background: l(
      "“打卡”原来常说上下班记时间，后来也指特意去某个地方拍照留念。你去过哪儿，照片很美，一到现场却有点失望？",
      "打卡 used to mean clocking in or out. Now it can mean visiting a popular spot for a photo. Has a place ever looked better in pictures?",
      "打卡 vốn hay dùng khi chấm công, giờ còn chỉ việc đến một nơi để chụp ảnh check-in. Bạn từng đến nơi nào đẹp trên ảnh mà ngoài đời lại hơi thất vọng chưa?",
    ),
    openers: [
      l("你逛老街，是为了吃、拍照，还是找回忆？", "Do you visit old streets for food, photos or memories?", "Bạn đi dạo phố cổ để ăn, chụp ảnh hay tìm lại kỷ niệm?"),
      l("哪家小店要是关了，你最舍不得？", "Which little shop would you miss the most?", "Quán nào đóng cửa thì bạn tiếc nhất?"),
      l("人来得多了，对住在这儿的人有什么好处和麻烦？", "What do visitors bring to residents, good and bad?", "Khách đến đông hơn thì người dân được lợi gì, gặp phiền gì?"),
      l("只有一笔钱，你先修路、减房租，还是修老房子？", "With one pot of money, would you fix roads, cut rent or restore old homes first?", "Chỉ có một khoản tiền, bạn ưu tiên sửa đường, giảm tiền thuê hay tu sửa nhà cổ?"),
    ],
    followUps: ["你家附近有排长队的网红店吗？", "如果你是房东呢？", "请你为想留下的那家店拉个票。"],
    phrases: [
      l("我也是来打卡的。", "I'm here to check out the famous spot too.", "Mình cũng đến đây để check-in."),
      l("这条街最有烟火气。", "This street is full of everyday life.", "Con phố này đầy hơi thở đời thường."),
      l("这家店我从小吃到大。", "I've eaten here since I was a kid.", "Mình ăn ở quán này từ bé đến giờ."),
      l("改完可别千篇一律。", "I hope they don't make it look like every other street.", "Mong là sửa xong đừng chỗ nào cũng y như nhau."),
      l("人气是旺了，房租也涨了。", "It's busier now, but rents went up too.", "Đông khách hơn thật, mà tiền thuê cũng tăng."),
      l("总得给老街坊留个买菜的地方吧。", "Surely the old neighbors still need somewhere to shop for groceries.", "Cũng phải chừa chỗ cho bà con ở đây lâu năm đi chợ chứ."),
    ],
    upgrades: [
      {
        from: "我从小到现在在这里吃。", to: "这家店我从小吃到大。",
        why: { en: "从小…到大 highlights a lifelong habit.", vi: "从小…到大 gợi một thói quen có từ bé đến lớn." },
      },
      {
        from: "大家的店变成同样了。", to: "怎么家家店都一个样了？",
        why: { en: "家家…都 and the question convey your surprise.", vi: "家家…都 kết hợp câu hỏi để bày tỏ ngạc nhiên." },
      },
    ],
    homework: l("给第一次来玩的朋友推荐一家小店，讲一个只有街坊才知道的细节。", "Recommend a small shop to a first-time visitor. Add one detail only a local would know.", "Giới thiệu một quán nhỏ cho người mới đến, kể thêm một chi tiết chỉ dân ở đó mới biết."),
  },
  {
    unreviewed: true,
    id: "tea-guests",
    floor: 7,
    kind: "work",
    title: l("客人说别倒了", "When a guest says that's enough", "Khi khách bảo thôi đừng rót nữa"),
    scene: l(
      "接待第一次见面的合作伙伴。你刚拿起茶壶，对方摆摆手。问清喜好，再自然地聊到正事。",
      "You're meeting a business partner for the first time. They wave off the teapot. Ask what they prefer and ease into business.",
      "Lần đầu đón đối tác, bạn vừa nhấc ấm trà lên thì khách xua tay. Hỏi ý khách rồi khéo léo vào việc.",
    ),
    background: l(
      "有些人说“别倒了”是客气，有些人是真的不喝。先停手，让对方自己选。换你当客人，怎么把意思说清楚？",
      "“That's enough” can be politeness or a real preference. Stop pouring and let the guest choose. As the guest, how would you be clear?",
      "“Thôi đừng rót nữa” có thể là lời khách sáo hoặc ý muốn thật. Hãy dừng tay và để khách chọn. Nếu là khách, bạn nói thế nào cho rõ?",
    ),
    openers: [
      l("对方一摆手，你先说什么？", "What would you say as soon as they wave their hand?", "Khách vừa xua tay, bạn nói gì trước?"),
      l("你去别人公司做客，最怕遇到什么情况？", "What makes you uncomfortable when visiting another company?", "Khi đến công ty khác, bạn ngại tình huống nào nhất?"),
      l("对方说“都行”，怎么问才好选？", "If they say anything is fine, how can you narrow it down?", "Khách nói “gì cũng được”, bạn hỏi sao cho dễ chọn?"),
      l("怎样从聊茶转到今天要谈的事？", "How would you move from tea to the meeting agenda?", "Bạn chuyển từ chuyện trà sang công việc hôm nay thế nào?"),
    ],
    followUps: ["客人说下午喝茶睡不着，你怎么接？", "主人一直劝你喝酒，怎么婉拒？", "对方还有十分钟就要走，你怎么开头？"],
    phrases: [
      l("您喝茶还是喝水？", "Would you like tea or water?", "Anh chị dùng trà hay nước lọc ạ?"),
      l("好，那我就不添了。", "Of course, I'll leave it there.", "Vâng, vậy tôi không rót thêm nữa ạ."),
      l("您随意，别客气。", "Please make yourself at home.", "Anh chị cứ tự nhiên, đừng ngại."),
      l("客随主便，您安排就好。", "I'm happy to go along with what you suggest.", "Tôi là khách, cứ theo sự sắp xếp của anh chị."),
      l("我以茶代酒，敬大家一杯。", "I'll raise a cup of tea to everyone.", "Cho tôi lấy trà thay rượu, mời cả nhà một ly."),
      l("那咱们说说今天的安排吧。", "Shall we go over today's plan?", "Vậy mình trao đổi về lịch hôm nay nhé."),
    ],
    upgrades: [
      {
        from: "你不喝吗？为什么？", to: "那给您换杯温水，好吗？",
        why: { en: "Offer an option without making your guest explain.", vi: "Đề nghị đổi đồ uống để khách khỏi phải giải thích." },
      },
      {
        from: "现在我们开始说工作。", to: "那咱们聊聊今天的安排吧。",
        why: { en: "那 and 吧 make the transition gentler.", vi: "那 và 吧 giúp chuyển chủ đề nhẹ nhàng." },
      },
    ],
    homework: l("演两个人，用三句话完成招呼、婉拒和回应。", "Play both parts. Greet, politely decline and respond in three lines.", "Đóng cả hai vai, dùng ba câu để mời, từ chối khéo và đáp lại."),
  },
  {
    unreviewed: true,
    id: "paper-cut-booth",
    floor: 7,
    kind: "work",
    boss: true,
    title: l("讲给来宾听的剪纸", "Explaining a paper cutting", "Giới thiệu tranh cắt giấy cho khách"),
    scene: l(
      "你在手艺市集接待来宾，我想买条红纸鱼送人。讲清寓意，再帮我挑一份合适的礼物。",
      "You're hosting a craft stall. I'd like a red paper fish as a gift. Explain the meaning and help me choose.",
      "Bạn đón khách ở hội chợ thủ công. Tôi muốn mua cá giấy đỏ làm quà. Hãy giải thích ý nghĩa rồi giúp tôi chọn.",
    ),
    background: l(
      "剪纸可以用剪刀剪，也可以用刻刀刻。过年贴在窗户上的剪纸常叫“窗花”。你家过年会贴什么？",
      "Paper designs can be cut with scissors or a craft knife. New Year window cuttings are often called 窗花. What does your family put up?",
      "Có thể dùng kéo hoặc dao trổ để tạo hình trên giấy. Tranh cắt giấy dán cửa sổ dịp Tết thường gọi là 窗花. Tết đến nhà bạn hay dán gì?",
    ),
    source: {
      name: l("中国非物质文化遗产网 · 中国剪纸", "China Intangible Cultural Heritage · Paper cutting", "Di sản văn hóa phi vật thể Trung Quốc · Nghệ thuật cắt giấy"),
      url: "https://www.ihchina.cn/jianzhi.html",
    },
    openers: [
      l("我没见过剪纸，你用一句话介绍一下？", "I've never seen a paper cutting. Can you explain it in one sentence?", "Tôi chưa thấy tranh cắt giấy bao giờ. Bạn giới thiệu bằng một câu nhé?"),
      l("为什么过年常能看到鱼？", "Why do we often see fish at Lunar New Year?", "Sao dịp Tết hay thấy hình cá vậy?"),
      l("我朋友刚搬家，送这个合适吗？", "My friend just moved. Would this make a good gift?", "Bạn tôi vừa dọn nhà. Tặng cái này có hợp không?"),
      l("来宾没听懂谐音，能换个说法再讲一遍吗？", "Your visitor missed the pun. Can you explain it another way?", "Khách chưa hiểu lối chơi chữ đồng âm. Bạn giải thích cách khác được không?"),
    ],
    followUps: ["你能边比画边介绍吗？", "贴在什么地方，从外面看才好看？", "客人赶时间，请把介绍缩成十秒。"],
    phrases: [
      l("这是师傅一刀一刀剪出来的。", "The artisan cut it by hand, snip by snip.", "Nghệ nhân tự tay cắt từng nhát một đấy."),
      l("您打算送给谁呀？", "Who do you have in mind for the gift?", "Anh chị định tặng ai ạ?"),
      l("“鱼”和“余”读音一样。", "The words for fish and extra sound the same.", "Chữ 鱼 nghĩa là cá và chữ 余 nghĩa là dư phát âm giống nhau."),
      l("图的就是个好彩头。", "It's a way of wishing for good luck.", "Cốt là lấy may ấy mà."),
      l("祝您年年有余！", "May you have more than enough every year!", "Chúc anh chị năm nào cũng dư dả!"),
      l("我帮您包好，路上别压着了。", "I'll wrap it up. Make sure it doesn't get crushed on the way.", "Tôi gói lại cho anh chị, đi đường nhớ đừng để bị đè nhé."),
    ],
    upgrades: [
      {
        from: "这个鱼有一个好的意思。", to: "这条鱼有个好寓意。",
        why: { en: "Use 条 for fish and 寓意 for a symbolic meaning.", vi: "Dùng 条 cho cá và 寓意 để nói về ý nghĩa tượng trưng." },
      },
      {
        from: "我希望你每年有剩余。", to: "祝您年年有余！",
        why: { en: "祝您 introduces a set wish naturally.", vi: "祝您 là cách tự nhiên để mở đầu một lời chúc quen thuộc." },
      },
    ],
    homework: l("给一位不懂中文的来宾介绍纸鱼，最后送一句祝福。", "Explain the paper fish in simple terms to a visitor new to Chinese and end with a wish.", "Giới thiệu con cá giấy thật dễ hiểu cho khách chưa biết tiếng Trung, cuối cùng gửi một lời chúc."),
  },
];
