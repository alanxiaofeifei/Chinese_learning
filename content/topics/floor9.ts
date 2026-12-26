import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor9: Topic[] = [
  {
    unreviewed: true,
    id: "phone-upgrade",
    floor: 9,
    kind: "life",
    title: l("手机修还是换", "Fix the phone or replace it?", "Sửa hay đổi điện thoại?"),
    scene: l(
      "手机屏幕碎了，电池也不耐用。修理店旁边就在卖新款，你给朋友算一笔账。",
      "Your phone screen is cracked and the battery is fading. New models are on sale next door. Talk through the costs with a friend.",
      "Điện thoại vỡ màn hình, pin cũng nhanh hết. Ngay cạnh tiệm sửa có bán máy đời mới. Bạn thử tính chi phí với bạn mình.",
    ),
    background: l(
      "数码评论里说“真香”，常常带着自嘲，前几天还嫌贵，今天自己先下单了。你上次改口是因为什么？",
      "In tech reviews 真香 can be self-mocking. You complained about the price and then ordered it yourself. What last changed your mind?",
      "Trong các bài đánh giá công nghệ, 真香 thường mang ý tự trêu. Mới chê đắt hôm trước, hôm sau đã đặt mua. Lần gần nhất bạn đổi ý vì sao?",
    ),
    openers: [
      l("你现在这部手机，最满意和最不满意的地方是什么？", "What do you like most and least about your phone?", "Bạn ưng nhất và không ưng nhất điểm nào ở điện thoại đang dùng?"),
      l("只能改善一样，你选续航、拍照还是手感？", "If you could improve one thing, would you pick battery life, photos or feel?", "Nếu chỉ được cải thiện một điểm, bạn chọn thời lượng pin, ảnh chụp hay cảm giác cầm?"),
      l("哪件数码产品你买前嫌贵，买完觉得真香？", "Which gadget seemed overpriced until you tried it?", "Món đồ công nghệ nào trước khi mua bạn chê đắt, mua rồi lại thấy đáng tiền?"),
      l("假如修要八百，换要三千，还能用两年，你怎么选？", "Say a repair costs 800 and a new one 3,000. If the old one could last two more years, what would you do?", "Giả sử sửa hết 800 tệ, mua mới 3.000 tệ. Nếu máy cũ dùng thêm được hai năm, bạn chọn thế nào?"),
    ],
    followUps: ["出门一天你得带充电宝吗？", "哪项功能只在刚买那天用过？", "买二手手机，你最担心什么？"],
    phrases: [
      l("这电池撑不到下班。", "The battery won't last until I get off work.", "Pin này không trụ nổi đến giờ tan làm."),
      { ...l("我先打听一下换屏多少钱。", "I'll ask how much a new screen costs first.", "Để mình hỏi thay màn hình hết bao nhiêu đã."), tw: "我先問問換螢幕要多少錢。" },
      l("这款主打续航。", "Battery life is this model's big selling point.", "Điểm ăn tiền của mẫu này là thời lượng pin."),
      l("嘴上说不买，用完直呼真香。", "I said I'd never buy it. Then I tried it and loved it.", "Miệng bảo không mua, dùng thử xong lại mê tít."),
      l("我怕买回去又吃灰。", "I'm afraid it'll just gather dust again.", "Mình sợ mua về rồi lại để bám bụi."),
      l("算下来，还是修一下划算。", "When you do the math, a repair makes more sense.", "Tính ra sửa vẫn lợi hơn."),
    ],
    upgrades: [
      {
        from: "我的手机很快没有电。", to: "我这手机掉电特别快。",
        why: { en: "掉电快 describes a battery draining fast.", vi: "掉电快 diễn tả pin tụt nhanh." },
      },
      {
        from: "我的平板在房间里没有使用。", to: "我那平板一直搁家里吃灰。",
        why: { en: "吃灰 jokes about something you bought but barely use.", vi: "吃灰 là cách nói đùa về đồ mua về rồi bỏ xó." },
      },
    ],
    homework: l("给朋友一条语音建议，带上一个价格、一个取舍和你的结论。", "Send a friend a voice note with a price, a trade-off and your decision.", "Nhắn thoại tư vấn cho bạn, nêu một mức giá, một điều phải cân nhắc và kết luận."),
  },
  {
    unreviewed: true,
    id: "ai-photo",
    floor: 9,
    kind: "life",
    title: l("这张图是 AI 做的吗", "Was this image AI-generated?", "Ảnh này do AI tạo à?"),
    scene: l(
      "群里有人发了一张巨猫趴在楼顶的图。你想转给朋友，又怕有人当真。给图片配一句说明。",
      "Someone shares a picture of a giant cat on a roof. You want to pass it on without misleading friends. Write a caption.",
      "Trong nhóm có ảnh mèo khổng lồ nằm trên nóc nhà. Bạn muốn chia sẻ mà sợ bạn bè tưởng thật. Hãy đặt lời chú thích.",
    ),
    background: l(
      "“有图有真相”常被拿来开玩笑。画面夸张只能说明值得查一查，不能单凭这一点认定是 AI 做的。你会去哪里核实？",
      "People joke that “a picture proves it.” An odd detail is a reason to check, but it doesn't prove AI made the image. Where would you look?",
      "Người ta hay đùa “có ảnh là có bằng chứng”. Chi tiết lạ đáng để kiểm tra, nhưng chỉ thế chưa đủ kết luận ảnh do AI tạo. Bạn sẽ kiểm chứng ở đâu?",
    ),
    openers: [
      l("你第一眼先看到了什么？", "What caught your eye first?", "Thoạt nhìn, bạn thấy gì trước tiên?"),
      l("哪一个细节让你觉得不对劲？", "Which detail made you suspicious?", "Chi tiết nào khiến bạn thấy có gì đó không ổn?"),
      l("看起来不真实，会不会也可能是道具或合成的？", "If it looks unreal, could it be a prop or a composite?", "Trông không thật thì có thể là đạo cụ hoặc ảnh ghép không?"),
      l("朋友已经信了，怎么提醒才不让人难堪？", "A friend believes it. How could you raise a doubt without embarrassing them?", "Bạn của bạn đã tin rồi. Bạn nhắc sao để họ khỏi ngượng?"),
    ],
    followUps: ["如果只看到猫的脸呢？", "知道是 AI 做的，会影响你喜欢这张图吗？", "谁发的更容易让你相信？"],
    phrases: [
      l("我第一眼还真信了。", "I actually bought it at first.", "Thoạt nhìn mình tin thật đấy."),
      l("我怎么越看越觉得不对劲？", "Why does it look stranger the longer I look?", "Sao càng nhìn mình càng thấy có gì đó sai sai?"),
      l("光看这张图还说不准。", "It's hard to tell from this image alone.", "Chỉ nhìn tấm này thì chưa nói chắc được."),
      l("我对这事儿半信半疑。", "I'm still on the fence about whether it's true.", "Mình vẫn bán tín bán nghi chuyện này."),
      l("咱们找找原图是从哪儿来的。", "Let's find out where the original came from.", "Mình thử tìm xem ảnh gốc từ đâu ra."),
      l("图个乐，别当真。", "It's just for fun. Don't take it seriously.", "Xem cho vui thôi, đừng tưởng thật."),
    ],
    upgrades: [
      {
        from: "这个照片一定是人工智能。", to: "这张图看着像是用 AI 做的。",
        why: { en: "张 counts images. 像是 keeps your guess open.", vi: "Dùng 张 cho ảnh, 像是 để nêu phỏng đoán khi chưa chắc." },
      },
      {
        from: "你的新闻是假的。", to: "这图的出处咱们再核实一下？",
        why: { en: "Suggest checking the source together to avoid blame.", vi: "Rủ nhau kiểm tra nguồn để tránh làm người kia mất mặt." },
      },
    ],
    homework: l("给一张离奇的图片配音，讲一个疑点和一个可以核实的线索。", "Narrate an odd picture. Mention a doubt and a clue you could check.", "Thuyết minh một bức ảnh lạ, nêu một điểm nghi vấn và một manh mối có thể kiểm tra."),
  },
  {
    unreviewed: true,
    id: "feed-loop",
    floor: 9,
    kind: "life",
    title: l("刷视频停不下来", "One more video", "Lướt video mãi không dừng"),
    scene: l(
      "本来只想查一道菜怎么做，回过神来已经过去一小时。和朋友交换手机使用习惯，试着改一条。",
      "You meant to look up one recipe. Suddenly an hour is gone. Compare phone habits and choose one change to try.",
      "Bạn chỉ định tìm cách nấu một món, hoàn hồn thì đã qua một tiếng. Kể cho nhau thói quen dùng điện thoại và chọn một việc thử đổi.",
    ),
    background: l(
      "“刷视频”是自己一条条看，“刷屏”常说同一件事反复出现。“信息茧房”比喻总接触相似的观点。你最近刷到过反方的声音吗？",
      "刷视频 means scrolling through clips. 刷屏 is when the same thing fills the feed. 信息茧房 is a bubble of similar views. Have you seen a different view lately?",
      "刷视频 là lướt video, 刷屏 là khi cùng một chuyện tràn ngập màn hình. 信息茧房 ví việc chỉ tiếp xúc với ý kiến giống nhau. Dạo này bạn có thấy ý kiến trái chiều không?",
    ),
    openers: [
      l("你最容易在哪类视频上停下来？", "What kind of video makes you stop scrolling?", "Loại video nào dễ khiến bạn dừng lại xem nhất?"),
      l("有没有哪次推荐让你觉得手机太懂你了？", "Has a recommendation ever felt uncannily accurate?", "Lần nào bạn thấy điện thoại gợi ý đúng ý mình đến bất ngờ?"),
      l("你和朋友搜同一件事，看到的内容会一样吗？", "Would a friend see the same things if you searched for the same topic?", "Bạn và bạn bè cùng tìm một chủ đề thì thấy nội dung giống nhau không?"),
      l("如果想听到不一样的观点，你会主动做什么？", "How would you seek out a different point of view?", "Muốn nghe một góc nhìn khác, bạn sẽ chủ động làm gì?"),
    ],
    followUps: ["你刷到过什么意外有用的东西？", "你有没有把一条视频看了好几遍？", "你试过把通知关掉吗？效果怎么样？"],
    phrases: [
      l("本来就想看一眼。", "I only meant to take a quick look.", "Ban đầu mình chỉ định xem qua thôi."),
      l("刷着刷着，一小时就没了。", "I kept scrolling and there went an hour.", "Cứ lướt lướt thế là mất cả tiếng."),
      l("这算法把我拿捏得死死的。", "This algorithm has me figured out completely.", "Thuật toán này bắt bài mình quá rồi."),
      l("这两天到处都在刷屏。", "It's been all over my feeds for two days.", "Hai hôm nay mở đâu cũng thấy tin này."),
      l("我怕自己困在信息茧房里。", "I'm worried I'm stuck in a filter bubble.", "Mình sợ bị kẹt trong bong bóng thông tin."),
      l("说好再看一条就睡的。", "I told myself one more video and then bed.", "Đã tự hứa xem nốt một cái rồi ngủ mà."),
    ],
    upgrades: [
      {
        from: "我一直滑动一个小时过去。", to: "我刷着刷着，一个小时就过去了。",
        why: { en: "Repeating the verb with 着 conveys time slipping away.", vi: "Lặp động từ kèm 着 diễn tả thời gian trôi đi lúc nào không hay." },
      },
      {
        from: "它推荐给我的都是我喜欢看的东西。", to: "它净给我推我爱看的。",
        why: { en: "净 adds a hint of “nothing but” to a casual observation.", vi: "净 mang sắc thái “toàn là” trong lời nói hằng ngày." },
      },
    ],
    homework: l("从“本来就想看一眼”说起，讲一次越刷越晚的经历。", "Start with “I only meant to take a quick look” and describe a late-night scroll.", "Bắt đầu bằng “Mình chỉ định xem qua thôi” rồi kể một lần lướt điện thoại đến khuya."),
  },
  {
    unreviewed: true,
    id: "ai-minutes",
    floor: 9,
    kind: "work",
    title: l("AI 把建议写成了决定", "When AI turns a suggestion into a decision", "Khi AI biến đề xuất thành quyết định"),
    scene: l(
      "会上有人提议周五交稿，AI 纪要却写成了“已确定”。你和同事对照笔记，商量怎么改、谁来确认。",
      "Friday was suggested, but AI meeting notes say it was agreed. Compare notes and decide what to change and who will check.",
      "Trong cuộc họp có người đề xuất nộp bài thứ Sáu, biên bản AI lại ghi “đã chốt”. Hãy đối chiếu ghi chép, bàn cách sửa và ai sẽ xác nhận.",
    ),
    background: l(
      "同事说一段话“AI 味儿重”，可能是嫌它套话多、细节少。试把“加强协作”换成谁在几点前做什么。",
      "A colleague saying writing has an “AI feel” may mean it's full of vague phrases. Replace “improve collaboration” with who does what by when.",
      "Đồng nghiệp chê một đoạn “sặc mùi AI” có thể vì nhiều câu sáo, ít chi tiết. Thử thay “tăng cường phối hợp” bằng ai làm gì trước mấy giờ.",
    ),
    openers: [
      l("你开会时一般记哪几样东西？", "What do you usually jot down in a meeting?", "Trong cuộc họp bạn thường ghi lại những gì?"),
      l("“争取周五交”和“周五肯定交”差在哪儿？", "How is “aim for Friday” different from “definitely Friday”?", "“Cố gắng nộp thứ Sáu” và “chắc chắn nộp thứ Sáu” khác nhau thế nào?"),
      l("笔记和纪要对不上，你先找谁确认？", "If the notes disagree, who would you check with first?", "Ghi chép không khớp với biên bản thì bạn hỏi ai trước?"),
      l("纪要已经发出去了，怎么在群里更正？", "The minutes went out. How would you correct them in the chat?", "Biên bản gửi đi rồi, bạn đính chính trong nhóm ra sao?"),
    ],
    followUps: ["除了时间，还有什么最怕写错？", "对方说“差不多就行”，你怎么回应？", "一眼看出是 AI 写的，你会怎么改？"],
    phrases: [
      l("我先对一下手头的笔记。", "Let me check my notes first.", "Để tôi đối chiếu với ghi chép của mình trước."),
      l("这句写得太满了。", "That line sounds too definite.", "Câu này khẳng định chắc quá."),
      l("会上只是提了一嘴。", "It only came up in passing.", "Trong cuộc họp chỉ nhắc qua thôi."),
      l("时间还没拍板。", "The timing isn't final yet.", "Thời gian vẫn chưa chốt."),
      l("发出去之前，麻烦你再把把关。", "Could you check it over before we send it?", "Trước khi gửi, nhờ bạn soát lại giúp nhé."),
      l("我更正一下，具体日期待确认。", "A correction from me. The date still needs confirming.", "Tôi xin đính chính, ngày cụ thể vẫn chờ xác nhận."),
    ],
    upgrades: [
      {
        from: "我们已经决定争取可能周五交。", to: "我们争取周五交，日期还没定。",
        why: { en: "Separate the goal from what has been decided.", vi: "Tách mục tiêu phấn đấu khỏi điều đã quyết định." },
      },
      {
        from: "我要检查你写错的东西。", to: "咱俩一起把纪要核对一下吧。",
        why: { en: "A joint check makes it easier to correct an error.", vi: "Rủ nhau đối chiếu giúp việc sửa sai nhẹ nhàng hơn." },
      },
    ],
    homework: l("假装纪要已经发错，用三句话更正、说明现状并约好回复时间。", "Pretend incorrect minutes went out. Correct them, state what is known and say when you'll follow up.", "Giả sử biên bản gửi đi có lỗi. Dùng ba câu để đính chính, nêu hiện trạng và hẹn giờ phản hồi."),
  },
  {
    unreviewed: true,
    id: "robot-demo",
    floor: 9,
    kind: "work",
    boss: true,
    title: l("机器狗现场演示", "A live robot dog demo", "Trình diễn chó robot"),
    scene: l(
      "你是展会工程师，我是来考察的买家。机器狗在台阶前停住了，请解释现象、回应质疑，再约一次测试。",
      "You're the engineer, I'm the buyer. The robot dog stops at a step. Describe what happened, take questions and arrange another test.",
      "Bạn là kỹ sư ở triển lãm, tôi là khách tìm hiểu sản phẩm. Chó robot dừng trước bậc thềm. Hãy mô tả, trả lời thắc mắc và hẹn thử lại.",
    ),
    background: l(
      "“翻车”在网上常指事情没按预想发展，出了洋相。和朋友能说“演示翻车了”，面对买家该把哪个细节说清楚？",
      "Online, 翻车 can mean an embarrassing flop. You can tell friends a demo flopped. What detail would a buyer need?",
      "Trên mạng, 翻车 có thể chỉ một phen thất bại bẽ mặt. Với bạn bè có thể nói “màn diễn bị hố”, còn với khách mua cần nói rõ chi tiết nào?",
    ),
    openers: [
      l("要我先看它做哪件事？", "What should I watch it do first?", "Trước tiên tôi nên xem nó làm gì?"),
      l("它突然停下了，你能肯定的只有什么？", "It stopped suddenly. What do you know for sure?", "Nó đột ngột dừng lại. Bạn biết chắc được điều gì?"),
      l("有人说这只是个噱头，怎么回应？", "Someone calls it a gimmick. How do you respond?", "Có người bảo đây chỉ là chiêu quảng cáo, bạn đáp sao?"),
      l("我要知道它能不能在仓库用，你会提议怎么测？", "I need to know whether it works in a warehouse. What test would you suggest?", "Tôi muốn biết nó có dùng trong kho được không. Bạn đề xuất thử ra sao?"),
    ],
    followUps: ["台阶再高一点儿会怎样？", "观众催你再来一次，你会先检查什么？", "最后怎么确认双方对测试结果的理解一样？"],
    phrases: [
      l("您看，它正在绕开障碍物。", "Look, it's going around the obstacle.", "Anh chị thấy đấy, nó đang đi vòng qua vật cản."),
      l("光看视频不过瘾，眼见为实。", "Video isn't enough. Seeing is believing.", "Xem video chưa đã, trăm nghe không bằng một thấy."),
      l("刚才那一下确实卡住了。", "It did get stuck just then.", "Vừa rồi đúng là nó bị khựng lại."),
      l("具体原因还得再查。", "We still need to find out why.", "Nguyên nhân cụ thể thì vẫn phải kiểm tra thêm."),
      l("咱们用同样的条件再试一次。", "Let's try again under the same conditions.", "Mình thử lại một lần với cùng điều kiện nhé."),
      l("能不能派上用场，要看实际环境。", "Whether it's useful depends on the actual setting.", "Có dùng được việc hay không còn tùy môi trường thực tế."),
    ],
    upgrades: [
      {
        from: "它坏了，一定是地的问题。", to: "它在台阶前停了，原因还不清楚。",
        why: { en: "Describe the observation before offering a cause.", vi: "Nêu điều quan sát được trước khi đưa ra nguyên nhân." },
      },
      {
        from: "你不应该说这是噱头。", to: "您最关心它能解决什么问题？",
        why: { en: "Ask about the buyer's needs instead of disputing their reaction.", vi: "Hỏi nhu cầu của khách để tránh tranh cãi về cảm nhận." },
      },
    ],
    homework: l("用工程师的口气讲一次演示失误，再换成朋友间的说法讲一遍。", "Explain a demo mishap as an engineer, then tell a friend the same story.", "Kể sự cố lúc trình diễn với tư cách kỹ sư, rồi kể lại như đang nói với bạn."),
  },
];
