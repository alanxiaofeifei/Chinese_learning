import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

/** 1 楼 · 下班进门：把每天都会说的话说顺。 */
export const floor1: Topic[] = [
  {
    unreviewed: true,
    id: "how-was-today",
    floor: 1,
    kind: "life",
    title: l("今天过得怎么样", "How was your day?", "Hôm nay của bạn thế nào?"),
    scene: l(
      "刚下班到家，朋友问你今天怎么样。别只说“很好”“很累”，说一件具体的小事。",
      "You just got home and a friend asks about your day. Go beyond “good” or “tired”: tell one small, specific thing.",
      "Bạn vừa đi làm về, một người bạn hỏi hôm nay thế nào. Đừng chỉ nói “tốt” hay “mệt”, hãy kể một chuyện nhỏ cụ thể.",
    ),
    openers: [
      l("今天忙不忙？几点下的班？", "Were you busy today? What time did you get off?", "Hôm nay có bận không? Mấy giờ bạn tan làm?"),
      l("今天有没有什么好玩的事？", "Did anything fun happen today?", "Hôm nay có chuyện gì vui không?"),
      l("有没有什么事让你有点烦？", "Did anything annoy you a little?", "Có chuyện gì làm bạn hơi bực không?"),
      l("到家以后，你第一件事做什么？", "What's the first thing you do when you get home?", "Về đến nhà, việc đầu tiên bạn làm là gì?"),
    ],
    followUps: ["然后呢？后来怎么样了？", "当时你心里怎么想的？", "如果明天还这样，你打算怎么办？"],
    phrases: [
      l("别提了，今天忙得要命。", "Don't even ask, today was insanely busy.", "Thôi đừng nhắc, hôm nay bận muốn chết."),
      l("总算下班了！", "Finally off work!", "Cuối cùng cũng tan làm rồi!"),
      l("累是累，但是挺充实的。", "Tiring, sure, but it felt worthwhile.", "Mệt thì mệt, nhưng khá là ý nghĩa."),
      l("今天没什么特别的，跟平时一样。", "Nothing special today, same as usual.", "Hôm nay không có gì đặc biệt, vẫn như mọi ngày."),
      l("我先歇一会儿，再做饭。", "I'll take a little break first, then cook.", "Mình nghỉ một lát đã rồi mới nấu cơm."),
    ],
    upgrades: [
      {
        from: "我今天很忙很累。",
        to: "今天忙死了，累得不想说话。",
        why: {
          en: "“很…很…” is correct but flat. “…死了” and “…得…” carry the feeling.",
          vi: "“很…很…” đúng nhưng hơi nhạt. “…死了” và “…得…” diễn tả cảm xúc rõ hơn.",
        },
      },
      {
        from: "我下班在五点半。",
        to: "我五点半下班。",
        why: {
          en: "Time goes before the verb in Chinese, not after it.",
          vi: "Trong tiếng Trung, thời gian đứng trước động từ, không đứng sau.",
        },
      },
    ],
    homework: l("用“总算”说一件今天终于做完的事。", "Use “总算” to say one thing you finally finished today.", "Dùng “总算” để kể một việc hôm nay cuối cùng cũng làm xong."),
  },
  {
    unreviewed: true,
    id: "what-to-eat",
    floor: 1,
    kind: "life",
    title: l("晚饭吃什么", "What's for dinner?", "Tối nay ăn gì?"),
    scene: l(
      "聊今晚吃什么、谁做饭，再教对方做一道家常菜。",
      "Talk about tonight's dinner and who cooks, then teach the other person one home dish.",
      "Nói chuyện tối nay ăn gì, ai nấu, rồi chỉ cho người kia một món ăn gia đình.",
    ),
    openers: [
      l("今晚你家吃什么？", "What's your family having tonight?", "Tối nay nhà bạn ăn gì?"),
      l("在家一般谁做饭？", "Who usually cooks at home?", "Ở nhà thường ai nấu cơm?"),
      l("你最拿手的菜是什么？怎么做？", "What's your best dish? How do you make it?", "Món tủ của bạn là gì? Nấu thế nào?"),
      l("中国菜里你最吃不惯的是哪个？", "Which Chinese dish can you just not get used to?", "Món Trung Quốc nào bạn ăn không quen nhất?"),
    ],
    followUps: ["先放什么，再放什么？", "孩子爱吃吗？不爱吃怎么办？", "要是客人来家里，你做什么招待？"],
    phrases: [
      l("随便吃点儿就行。", "Something simple is fine.", "Ăn đại gì đó là được."),
      l("这个我吃不惯。", "I'm not used to eating this.", "Món này mình ăn không quen."),
      l("我最拿手的是炸春卷。", "Fried spring rolls are my specialty.", "Món tủ của mình là nem rán."),
      l("味道有点儿淡，再加点儿鱼露。", "It's a bit bland, add a little more fish sauce.", "Hơi nhạt, cho thêm chút nước mắm."),
      l("吃饱了，真的吃不下了。", "I'm full, I really can't eat any more.", "No rồi, thật sự ăn không nổi nữa."),
    ],
    upgrades: [
      {
        from: "这个菜我不能吃，太辣。",
        to: "这个菜太辣了，我吃不了。",
        why: {
          en: "“吃不了” means you can't manage it. “不能吃” sounds like it's forbidden or unsafe.",
          vi: "“吃不了” là ăn không nổi. “不能吃” nghe như bị cấm hoặc không an toàn.",
        },
      },
      {
        from: "你吃饭了没有？我请你吃饭。",
        to: "吃了没？没吃的话一起吃点儿。",
        why: {
          en: "Friends keep it short. “一起吃点儿” is an easy invitation; “我请你” says who pays.",
          vi: "Bạn bè nói ngắn gọn. “一起吃点儿” là rủ nhẹ nhàng; “我请你” là nói ai trả tiền.",
        },
      },
    ],
    homework: l("用“先……再……最后……”说清楚一道菜怎么做。", "Explain how to cook one dish using “先…再…最后…”.", "Dùng “先…再…最后…” để nói cách nấu một món."),
  },
  {
    unreviewed: true,
    id: "at-home",
    floor: 1,
    kind: "life",
    title: l("家里那点事", "Life at home", "Chuyện trong nhà"),
    scene: l(
      "聊家里的日常：谁洗碗，谁管孩子，谁说了算。",
      "Chat about home life: who washes up, who looks after the kids, who has the final say.",
      "Nói chuyện thường ngày trong nhà: ai rửa bát, ai lo con cái, ai là người quyết định.",
    ),
    openers: [
      l("你们家的家务怎么分？", "How do you split the housework?", "Việc nhà nhà bạn chia thế nào?"),
      l("孩子最近迷上了什么？", "What are the kids into lately?", "Dạo này bọn trẻ mê cái gì?"),
      l("家里大事谁说了算？", "Who has the final say on big things?", "Chuyện lớn trong nhà ai quyết định?"),
      l("孩子不听话的时候你怎么办？", "What do you do when the kids won't listen?", "Khi con không nghe lời thì bạn làm thế nào?"),
    ],
    followUps: ["举个例子，上次是什么时候？", "你小时候，你爸妈也这样吗？", "你觉得这样公平吗？"],
    phrases: [
      l("家里的事都是我在操心。", "I'm the one who worries about everything at home.", "Việc trong nhà toàn mình lo."),
      l("孩子一天到晚抱着手机不放。", "The kid won't put the phone down all day long.", "Con cả ngày ôm điện thoại không rời."),
      l("我说了好几遍，他就是不听。", "I've told him several times, he just won't listen.", "Mình nói mấy lần rồi mà nó cứ không nghe."),
      l("谁有空谁做。", "Whoever's free does it.", "Ai rảnh thì người đó làm."),
      l("一家人在一起，比什么都强。", "Nothing beats the family being together.", "Cả nhà ở bên nhau là hơn tất cả."),
    ],
    upgrades: [
      {
        from: "我有二个孩子，第一十岁，第二六岁。",
        to: "我有两个孩子，老大十岁，老二六岁。",
        why: {
          en: "Before a measure word, 2 is 两, not 二. Children by birth order are 老大, 老二, 老三.",
          vi: "Trước lượng từ, số 2 là 两, không phải 二. Gọi con theo thứ tự là 老大, 老二, 老三.",
        },
      },
      {
        from: "我老公帮我洗碗每天。",
        to: "我老公每天都帮我洗碗。",
        why: {
          en: "“每天” goes before the verb, and usually brings “都” with it.",
          vi: "“每天” đứng trước động từ và thường đi kèm “都”.",
        },
      },
    ],
    homework: l("说一件孩子最近让你哭笑不得的事。", "Tell one thing your kids did that made you not know whether to laugh or cry.", "Kể một chuyện con bạn làm khiến bạn dở khóc dở cười."),
  },
  {
    unreviewed: true,
    id: "shift-handover",
    floor: 1,
    kind: "work",
    title: l("交接班说重点", "A clear shift handover", "Bàn giao ca cho rõ"),
    scene: l(
      "你要下班了，把今天产线的情况交代给下一班：正常的一句带过，异常的说清楚。",
      "You're going off shift. Brief the next shift: one line for what's normal, clear detail for what isn't.",
      "Bạn sắp hết ca. Bàn giao tình hình chuyền cho ca sau: bình thường thì nói một câu, bất thường thì nói rõ.",
    ),
    openers: [
      l("今天产线整体怎么样？", "How was the line overall today?", "Hôm nay tình hình chuyền nhìn chung thế nào?"),
      l("有没有什么异常要交代的？", "Any abnormalities to hand over?", "Có bất thường gì cần bàn giao không?"),
      l("那批货现在处理到哪一步了？", "Where are we with that batch?", "Lô hàng đó xử lý đến bước nào rồi?"),
      l("下一班要特别盯什么？", "What should the next shift keep a close eye on?", "Ca sau cần đặc biệt theo dõi cái gì?"),
    ],
    followUps: ["什么时候发现的？谁发现的？", "已经通知谁了？", "要是夜里又出现，找谁？"],
    phrases: [
      l("总的来说挺正常的，就一个地方要注意。", "Overall it's fine, just one thing to watch.", "Nhìn chung bình thường, chỉ có một chỗ cần chú ý."),
      l("那批货先隔离了，还没判。", "That batch is quarantined, not dispositioned yet.", "Lô đó đã cách ly, chưa phán định."),
      { ...l("你帮我盯着点儿三号机。", "Keep an eye on machine 3 for me.", "Bạn để ý máy số 3 giúp mình nhé."), tw: "麻煩你幫我顧一下三號機。" },
      l("有情况随时打我电话。", "Call me any time if something comes up.", "Có gì thì gọi mình bất cứ lúc nào."),
      l("剩下的就交给你了，辛苦了。", "The rest is yours, thanks for the hard work.", "Phần còn lại giao cho bạn, vất vả rồi."),
    ],
    upgrades: [
      {
        from: "今天有一个问题，三号机不好了。",
        to: "三号机今天出了点儿问题，下午停了半个小时。",
        why: {
          en: "Say which machine first, then “出了点儿问题”, then the facts: when and how long.",
          vi: "Nói máy nào trước, rồi “出了点儿问题”, sau đó là sự thật: khi nào, bao lâu.",
        },
      },
      {
        from: "你要看这个机器多一点。",
        to: "这台机器你多盯着点儿。",
        why: {
          en: "Machines take the measure word 台, and “多” goes before the verb.",
          vi: "Máy móc dùng lượng từ 台, và “多” đứng trước động từ.",
        },
      },
    ],
    homework: l("用三句话交接今天的工作：整体、异常、要盯的点。", "Hand over today's work in three sentences: overall, abnormal, what to watch.", "Bàn giao công việc hôm nay bằng ba câu: tổng thể, bất thường, điểm cần theo dõi."),
  },
  {
    unreviewed: true,
    id: "boss-line-tour",
    floor: 1,
    kind: "work",
    boss: true,
    title: l("带新客户进车间", "Taking a new client onto the line", "Dẫn khách mới vào xưởng"),
    scene: l(
      "教练演第一次来的中国客户，你带他进车间：打招呼、换防静电服、介绍流程、回答他随口问的问题。",
      "The coach plays a Chinese client on a first visit. Greet them, get them into ESD clothing, walk them through the process and handle casual questions.",
      "Huấn luyện viên đóng vai khách Trung Quốc đến lần đầu. Bạn chào hỏi, hướng dẫn mặc đồ chống tĩnh điện, giới thiệu quy trình và trả lời câu hỏi bất chợt.",
    ),
    openers: [
      l("你好你好，路上有点儿堵，不好意思来晚了。", "Hi, hi, traffic was bad, sorry I'm late.", "Chào chào, đường hơi tắc, xin lỗi tôi đến muộn."),
      l("进去之前要注意什么？", "Is there anything to know before we go in?", "Trước khi vào cần chú ý gì?"),
      l("这一站是做什么的？", "What happens at this station?", "Trạm này làm gì?"),
      l("你们的外观是人检还是机检？", "Is your visual inspection manual or automatic?", "Ngoại quan bên bạn kiểm bằng người hay bằng máy?"),
    ],
    followUps: ["那边那台是新设备吗？", "一天能出多少？", "你中文说得真好，在哪儿学的？"],
    phrases: [
      l("一路辛苦了，先喝口水再进去吧。", "You must be tired from the trip, have some water before we go in.", "Đi đường vất vả rồi, uống miếng nước rồi hãy vào."),
      l("麻烦您换一下防静电服和鞋套。", "Could you please change into the ESD coat and shoe covers.", "Phiền anh/chị thay áo chống tĩnh điện và bọc giày giúp."),
      l("我带您从头走一遍。", "I'll walk you through from the start.", "Tôi dẫn anh/chị đi một vòng từ đầu."),
      l("这边请，小心台阶。", "This way please, mind the step.", "Mời đi lối này, cẩn thận bậc thềm."),
      l("这个我得确认一下，回头给您准确的答复。", "Let me check that and get back to you with an exact answer.", "Cái này tôi cần xác nhận lại rồi sẽ trả lời chính xác cho anh/chị."),
    ],
    upgrades: [
      {
        from: "你穿这个衣服，然后我们进去。",
        to: "麻烦您先换上这件衣服，然后咱们就进去。",
        why: {
          en: "With clients, “麻烦您” turns an order into a request, and “咱们” sounds welcoming.",
          vi: "Với khách, “麻烦您” biến mệnh lệnh thành lời nhờ, “咱们” nghe thân thiện hơn.",
        },
      },
      {
        from: "我不知道这个。",
        to: "这个我得确认一下，回头给您答复。",
        why: {
          en: "“我不知道” closes the door. Promise to check, then follow up.",
          vi: "“我不知道” là khép cửa lại. Hãy hứa kiểm tra rồi trả lời sau.",
        },
      },
    ],
    homework: l("录一段：带客户进车间的头 30 秒，你会说什么。", "Record the first 30 seconds of taking a client onto the line.", "Ghi âm 30 giây đầu khi dẫn khách vào xưởng."),
  },
];
