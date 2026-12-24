import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor6: Topic[] = [
  {
    unreviewed: true,
    id: "childhood-back-home",
    floor: 6,
    kind: "life",
    title: l("老家和小时候", "Growing up back home", "Quê nhà và tuổi thơ"),
    scene: l(
      "你带朋友走一遍小时候放学回家的路。说说当年的小店、路上碰到的人，还有现在找不到的东西。",
      "Take a friend along the route you walked home from school as a child. Describe the shops, the people and what's gone now.",
      "Hãy dẫn một người bạn đi lại con đường từ trường về nhà hồi nhỏ. Kể về những cửa hàng, những người từng gặp và những thứ giờ không còn nữa.",
    ),
    openers: [
      l("一说起老家，你最先想到什么？", "What's the first thing you picture when you think of your hometown?", "Nhắc đến quê nhà, bạn nghĩ đến điều gì đầu tiên?"),
      l("小时候放了学，你一般先去哪儿？", "Where did you usually go first after school as a child?", "Hồi nhỏ tan học bạn thường đi đâu đầu tiên?"),
      l("有没有一种味道，一闻到就想起小时候？", "Is there a smell that takes you right back to childhood?", "Có mùi hương nào mà chỉ cần ngửi thấy là bạn nhớ ngay đến tuổi thơ không?"),
      l("现在再走那条路，什么变了，什么还跟以前一样？", "If you took that route now, what would be different and what would still be the same?", "Giờ đi lại con đường ấy, có gì đã đổi khác, có gì vẫn như xưa?"),
    ],
    followUps: ["当时是谁带你去的？", "你还记得那家店叫什么吗？", "要是带我回去，你最想让我尝什么？"],
    phrases: [
      l("我就是在这儿长大的。", "I grew up right here.", "Mình lớn lên ngay ở đây."),
      l("那会儿一放学，我们就往河边跑。", "Back then, we'd run to the river as soon as school let out.", "Hồi ấy cứ tan học là bọn mình chạy ra bờ sông."),
      l("拐个弯就到我家了。", "My house is just around the corner.", "Rẽ qua một khúc là tới nhà mình rồi."),
      l("我到现在还记得那个味儿。", "I still remember that taste.", "Đến giờ mình vẫn nhớ hương vị ấy."),
      l("那条小路早就没了。", "That little path disappeared long ago.", "Con đường nhỏ ấy không còn từ lâu rồi."),
      l("以前没觉得，现在还挺想念的。", "I took it for granted then, but now I miss it.", "Hồi ấy thấy bình thường, giờ lại nhớ lắm."),
    ],
    upgrades: [
      {
        from: "我的小时候经常在这里玩。",
        to: "小时候我老在这儿玩。",
        why: {
          en: "小时候 already means “when I was little.” 老 can mean “all the time” in casual speech.",
          vi: "小时候 đã có nghĩa là “hồi nhỏ”. Trong khẩu ngữ, 老 còn có nghĩa là “suốt, thường xuyên”.",
        },
      },
      {
        from: "这里跟以前比较变化很多。",
        to: "这儿跟以前比，变化可大了。",
        why: {
          en: "跟以前比 sets up the comparison. 可大了 adds a natural note of surprise.",
          vi: "跟以前比 mở đầu phần so sánh. 可大了 thể hiện sự ngạc nhiên một cách tự nhiên.",
        },
      },
    ],
    homework: l(
      "闭上眼想一个老地方，从怎么走到那儿说起，再讲一个小故事。",
      "Picture a familiar place from childhood. Start with how to get there, then tell a short story.",
      "Hình dung một nơi quen thuộc thời thơ ấu. Hãy chỉ đường đến đó rồi kể một mẩu chuyện.",
    ),
  },
  {
    unreviewed: true,
    id: "when-stressed",
    floor: 6,
    kind: "life",
    title: l("压力大的时候", "When you're under pressure", "Những lúc bị áp lực"),
    scene: l(
      "朋友发现你这两天话少了，问你是不是有心事。可以讲一件小事，也可以编个故事，练习怎么说自己需要什么。",
      "A friend notices you've been quiet and asks if something's on your mind. Use a small example or make one up to practice saying what you need.",
      "Một người bạn thấy mấy hôm nay bạn ít nói nên hỏi có tâm sự gì không. Bạn có thể kể một chuyện nhỏ hoặc tự nghĩ ra một tình huống để tập nói mình cần gì.",
    ),
    openers: [
      l("忙起来的时候，你最容易忘了做什么？", "What do you tend to forget when you get busy?", "Khi bận rộn bạn hay quên làm gì nhất?"),
      l("哪种小事堆在一起，会让你觉得吃不消？", "What little things start to feel overwhelming when they pile up?", "Những việc nhỏ nào dồn lại sẽ khiến bạn thấy đuối sức?"),
      l("你心里烦的时候，希望朋友怎么陪你？", "When you're upset, what would you like a friend to do for you?", "Khi thấy bực bội, bạn mong bạn bè ở bên mình thế nào?"),
      l("如果对方一直出主意，可你只是想说说，怎么告诉他？", "What would you say if someone kept offering advice when you just wanted to talk?", "Nếu người kia cứ đưa ra lời khuyên trong khi bạn chỉ muốn giãi bày, bạn sẽ nói thế nào?"),
    ],
    followUps: ["你一般什么时候才发现自己累了？", "这时候你最不想听哪句话？", "如果换成你当听众呢？"],
    phrases: [
      l("最近事情都赶到一块儿了。", "Everything's come at once lately.", "Dạo này bao nhiêu việc cứ dồn vào một lúc."),
      l("脑子里乱糟糟的。", "My head's all over the place.", "Đầu óc mình cứ rối tung lên."),
      l("我想一个人静一静。", "I need a little time to myself.", "Mình muốn ở một mình cho tĩnh tâm một lát."),
      l("你听我说说就好。", "I just need you to listen.", "Bạn cứ nghe mình nói một chút là được."),
      l("等我缓过来再聊，好吗？", "Can we talk when I've had a moment to recover?", "Đợi mình bình tâm lại rồi nói chuyện tiếp nhé?"),
      l("说出来以后，心里轻松多了。", "I feel a lot lighter now that I've said it.", "Nói ra rồi mình thấy nhẹ lòng hơn hẳn."),
    ],
    upgrades: [
      {
        from: "最近我有很多压力。",
        to: "我最近压力挺大的。",
        why: {
          en: "In everyday Chinese, describe pressure as big or small with 大 or 小.",
          vi: "Trong tiếng Trung thường ngày, người ta hay dùng 大 hoặc 小 để nói về mức độ áp lực.",
        },
      },
      {
        from: "我想你听我，不要给我方法。",
        to: "我就想跟你说说，你听着就好。",
        why: {
          en: "就 softens a request and clarifies the small thing you're asking for.",
          vi: "就 làm lời đề nghị nhẹ nhàng hơn và cho biết bạn chỉ cần người kia lắng nghe.",
        },
      },
    ],
    homework: l(
      "给朋友留条语音，说说最近忙什么，也说清楚你希望他怎么陪你。",
      "Leave a friend a voice note about what's keeping you busy and how you'd like them to be there for you.",
      "Nhắn thoại cho một người bạn, kể dạo này bạn bận việc gì và mong bạn ấy ở bên mình như thế nào.",
    ),
  },
  {
    unreviewed: true,
    id: "different-customs",
    floor: 6,
    kind: "life",
    title: l("两国习惯不一样的地方", "Everyday differences between two countries", "Những thói quen khác nhau giữa hai nước"),
    scene: l(
      "你和中国朋友聊到去别人家做客。从自己遇到的一件事聊起，互相问问各家的习惯，别急着下结论。",
      "You're talking with a Chinese friend about visiting someone's home. Start with one experience and compare how your families do things without jumping to conclusions.",
      "Bạn và một người bạn Trung Quốc đang nói chuyện đi làm khách. Hãy kể một trải nghiệm rồi hỏi nhau về thói quen của từng gia đình, đừng vội kết luận.",
    ),
    openers: [
      l("朋友来你家吃饭，一般会带点儿什么？", "When friends come over for a meal, what do they usually bring?", "Khi bạn bè đến nhà bạn ăn cơm, họ thường mang theo gì?"),
      l("有没有一件事，你第一次见觉得奇怪，后来才弄明白？", "Was there something you found odd at first but came to understand later?", "Có chuyện gì lúc đầu bạn thấy lạ, về sau mới hiểu ra không?"),
      l("同样是请客，你家和朋友家有什么不同？", "When hosting a meal, what does your family do differently from a friend's?", "Cùng là mời khách ăn cơm, nhà bạn và nhà người bạn có gì khác nhau?"),
      l("要是有人问“你们那儿都这样吗”，你会怎么回答？", "How would you answer if someone asked, “Does everyone there do that?”", "Nếu có người hỏi “Ở chỗ bạn ai cũng vậy à?”, bạn sẽ trả lời thế nào?"),
    ],
    followUps: ["当时你有没有问为什么？", "你家里谁最讲究这个？", "换个城市也一样吗？"],
    phrases: [
      l("拿我们家来说吧。", "Take my family, for example.", "Lấy nhà mình làm ví dụ nhé."),
      l("我们那儿倒是反过来的。", "It's actually the other way around where I'm from.", "Ở chỗ mình thì lại ngược lại."),
      l("我头一回碰上，也愣了一下。", "I was taken aback the first time too.", "Lần đầu gặp chuyện đó mình cũng hơi sững lại."),
      l("后来一问才知道，原来是这个意思。", "It was only when I asked that I found out what it meant.", "Sau đó hỏi ra mình mới biết hóa ra là ý này."),
      l("也不一定，得看各家的习惯。", "Not necessarily. It depends on the family.", "Cũng chưa chắc, còn tùy thói quen mỗi nhà."),
      l("你们家一般怎么做？", "How does your family usually do it?", "Nhà bạn thường làm thế nào?"),
    ],
    upgrades: [
      {
        from: "我们国家的人都是这样的。",
        to: "我认识的人里，好多都这么做。",
        why: {
          en: "Limit the claim to people you know, leaving space for other experiences.",
          vi: "Chỉ nói về những người bạn biết để chừa chỗ cho những trải nghiệm khác.",
        },
      },
      {
        from: "我不理解你们这个习惯。",
        to: "我有点儿好奇，这有什么讲究吗？",
        why: {
          en: "好奇 invites an explanation. 讲究 asks whether there's a custom or reason behind it.",
          vi: "好奇 gợi người kia giải thích. 讲究 hỏi xem đằng sau có tập tục hay lý do gì đặc biệt không.",
        },
      },
    ],
    homework: l(
      "讲一件两边做法不一样的事。你一开始怎么想？后来又发现了什么？",
      "Choose a difference you've experienced. Say what you first thought and what you learned later.",
      "Chọn một khác biệt bạn từng gặp, kể lúc đầu bạn nghĩ gì và sau đó phát hiện ra điều gì.",
    ),
  },
  {
    unreviewed: true,
    id: "explain-improvement",
    floor: 6,
    kind: "work",
    title: l("把改善报告讲明白", "Explaining an improvement report clearly", "Trình bày rõ báo cáo cải tiến"),
    scene: l(
      "包装台的标签经常贴歪。你们试用了一个定位框，现在要向没去过现场的同事讲清楚改了什么、怎么验证、还有什么没弄清楚。",
      "Labels often went on crooked at the packing station. Your team tried an alignment guide. Explain the change, the checks and what remains unclear to a colleague who hasn't visited the site.",
      "Ở bàn đóng gói, nhãn thường bị dán lệch. Nhóm bạn đã dùng thử một khung định vị. Hãy giải thích cho đồng nghiệp chưa đến hiện trường biết đã thay đổi gì, kiểm chứng thế nào và còn điều gì chưa rõ.",
    ),
    openers: [
      l("先不用看报告，一句话说说原来出了什么问题。", "Without looking at the report, describe the original problem in one sentence.", "Không nhìn báo cáo, hãy nói trong một câu xem trước đây có vấn đề gì."),
      l("你们怎么发现问题出在这一步的？", "How did you work out that the problem arose at this step?", "Nhóm bạn phát hiện vấn đề nằm ở công đoạn này bằng cách nào?"),
      l("如果我没见过这个定位框，你怎么解释它的用处？", "If I've never seen the guide, how would you explain what it does?", "Nếu tôi chưa từng thấy khung định vị này, bạn sẽ giải thích công dụng của nó thế nào?"),
      l("你拿什么跟什么比？还有哪些情况没试过？", "What did you compare, and what conditions haven't you tested yet?", "Bạn so sánh những gì với nhau? Còn trường hợp nào chưa thử?"),
      l("明天换个班组，还能照这个办法做吗？", "Could another team follow the same process tomorrow?", "Ngày mai đổi sang tổ khác, họ có thể làm theo cách này không?"),
    ],
    followUps: ["这是已经查清楚的，还是你们推测的？", "两次检查的条件一样吗？", "如果还会贴歪，下一步查什么？"],
    phrases: [
      l("我先说一下原来的情况。", "Let me start with how things used to work.", "Trước hết tôi xin nói qua tình hình trước đây."),
      l("原来全靠眼睛看，很容易贴歪。", "We used to line it up by eye, so it was easy to put it on crooked.", "Trước đây hoàn toàn căn bằng mắt nên rất dễ dán lệch."),
      l("现在多了一道定位的工序。", "We've added a step to align the label.", "Hiện nay đã có thêm một công đoạn định vị."),
      l("前后用的是同一套标准。", "We used the same criteria before and after.", "Trước và sau đều dùng cùng một bộ tiêu chuẩn."),
      l("目前只试了一个班次。", "We've tried it on just one shift so far.", "Đến giờ mới thử trong một ca thôi."),
      l("还得再跟几天，才能下结论。", "We need a few more days of follow-up before drawing a conclusion.", "Cần theo dõi thêm vài ngày nữa mới có thể kết luận."),
    ],
    upgrades: [
      {
        from: "标签有不好的问题。",
        to: "标签一贴歪，就会盖住旁边的字。",
        why: {
          en: "Describe the visible issue and what it affects. 一…就… connects the two.",
          vi: "Nói rõ lỗi nhìn thấy được và ảnh hưởng của nó. 一…就… nối hai ý này lại.",
        },
      },
      {
        from: "改善以后已经没有任何问题。",
        to: "这次抽查没发现贴歪的，别的班次还要再看。",
        why: {
          en: "Separate what you observed in the sample from what still needs checking.",
          vi: "Phân biệt kết quả quan sát được khi kiểm tra mẫu với những gì vẫn cần kiểm tra thêm.",
        },
      },
    ],
    homework: l(
      "用“原来、现在、接下来”讲一次改善。只用假设的例子。",
      "Describe an improvement using “before,” “now” and “next.” Use a fictional example.",
      "Dùng “trước đây, bây giờ, tiếp theo” để trình bày một cải tiến. Chỉ dùng ví dụ giả định.",
    ),
  },
  {
    unreviewed: true,
    id: "boss-joint-meeting",
    floor: 6,
    kind: "work",
    boss: true,
    title: l("大陆客户和台湾同事一起开会", "A joint meeting with a mainland Chinese client and a Taiwanese colleague", "Họp cùng khách hàng Trung Quốc đại lục và đồng nghiệp Đài Loan"),
    scene: l(
      "你主持视频会，我轮流扮客户和同事。两边都说“周三可以”，可一边指发货，一边指到货。先把分歧找出来，再说清谁负责什么、什么时候确认。",
      "You chair a video call and I'll play the client and your colleague in turn. Both say Wednesday works, but one means dispatch and the other means arrival. Clarify the difference, assign responsibilities and agree on a time to confirm.",
      "Bạn chủ trì cuộc họp trực tuyến, mình lần lượt đóng vai khách và đồng nghiệp. Cả hai đều nói thứ Tư được, nhưng một bên nói ngày gửi, bên kia nói ngày nhận. Hãy làm rõ điểm khác nhau, phân công công việc và hẹn giờ xác nhận.",
    ),
    openers: [
      l("我是客户。今天开这个会，主要想跟我确认什么？", "I'm the client. What's the main thing you need to confirm with me today?", "Tôi là khách hàng. Hôm nay bạn chủ yếu muốn xác nhận với tôi điều gì?"),
      l("换我当同事。我们周三可以出货，你怎么转达给客户？", "Now I'm your colleague. We can dispatch on Wednesday. How will you relay that to the client?", "Giờ mình là đồng nghiệp. Bên mình có thể xuất hàng vào thứ Tư. Bạn sẽ nói lại với khách thế nào?"),
      l("客户说“周三我们就要收到”，你怎么把两边的话对一下？", "The client says they need to receive it on Wednesday. How will you reconcile the two statements?", "Khách nói “Thứ Tư chúng tôi phải nhận được hàng rồi”. Bạn sẽ đối chiếu ý của hai bên thế nào?"),
      l("如果运输时间还没定，谁去问，什么时候给答复？", "If transit time is still uncertain, who will check it and when will you respond?", "Nếu chưa rõ thời gian vận chuyển, ai sẽ đi hỏi và khi nào sẽ trả lời?"),
      l("会快结束了，你怎么让两边都确认自己听明白了？", "As the meeting ends, how do you check that both sides have the same understanding?", "Sắp kết thúc cuộc họp, bạn làm sao để hai bên xác nhận đã hiểu thống nhất?"),
    ],
    followUps: ["对方一直没说话，你怎么请他补充？", "哪一句最容易让人误会？", "有件事还没谈妥，怎么写进会议记录？"],
    phrases: [
      l("今天主要想跟两位确认一下时间。", "I'd like to confirm the timing with both of you today.", "Hôm nay tôi chủ yếu muốn xác nhận lại thời gian với hai anh chị."),
      l("我先把刚才两边的说法对一下。", "Let me compare what each side just said.", "Để tôi đối chiếu lại ý hai bên vừa nêu."),
      l("您说的周三，是指周三收到，对吗？", "When you say Wednesday, you mean it needs to arrive that day, right?", "Ý anh/chị là cần nhận hàng vào thứ Tư, đúng không ạ?"),
      { ...l("我们这边说的是发货时间。", "We were referring to the dispatch time.", "Phía chúng tôi đang nói đến thời điểm gửi hàng."), tw: "我們這邊說的是出貨時間。" },
      { ...l("运输这块儿我来跟进。", "I'll follow up on transport.", "Phần vận chuyển để tôi theo dõi tiếp."), tw: "運輸這部分我來追蹤。" },
      { ...l("会后我把会议纪要发给大家。", "I'll send everyone the meeting minutes afterward.", "Sau cuộc họp tôi sẽ gửi biên bản cho mọi người."), tw: "會後我把會議紀錄寄給大家。" },
    ],
    upgrades: [
      {
        from: "你们说的都不一样。",
        to: "咱们说的可能是两个不同的时间。",
        why: {
          en: "Name the possible mismatch without blaming either person.",
          vi: "Nêu khả năng hai bên đang nói về hai mốc thời gian khác nhau mà không trách ai.",
        },
      },
      {
        from: "好了，大家都懂了吧？",
        to: "我再确认一遍，看看有没有漏掉的。",
        why: {
          en: "Summarize and invite corrections instead of assuming everyone understood.",
          vi: "Tóm tắt rồi mời mọi người bổ sung để kiểm tra xem còn thiếu gì không.",
        },
      },
    ],
    homework: l(
      "用半分钟做个会议小结。说清发货和到货的区别，再说谁来跟进。",
      "Give a half-minute meeting recap. Distinguish dispatch from arrival and name who will follow up.",
      "Trong nửa phút, hãy tóm tắt cuộc họp, phân biệt thời điểm gửi và nhận hàng rồi nói rõ ai sẽ theo dõi tiếp.",
    ),
  },
];
