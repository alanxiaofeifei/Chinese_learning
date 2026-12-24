import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

/** 3 楼 · 有主见：讲理由、表态度、客气地不同意。 */
export const floor3: Topic[] = [
  {
    unreviewed: true,
    id: "online-shopping",
    floor: 3,
    kind: "life",
    title: l("网购、砍价、退货", "Shopping, haggling, returns", "Mua online, trả giá, trả hàng"),
    scene: l(
      "聊最近买了什么、值不值，再演一段：你要退货，教练演不想退的卖家。",
      "Talk about something you bought and whether it was worth it. Then role-play returning it to a reluctant seller.",
      "Kể món đồ mới mua, có đáng tiền không. Sau đó đóng vai: bạn muốn trả hàng, người bán thì không muốn.",
    ),
    openers: [
      l("最近买了什么东西？值不值？", "What did you buy lately? Was it worth it?", "Gần đây mua gì? Có đáng không?"),
      l("你买东西先看价格还是先看评价？", "Do you check the price first or the reviews?", "Mua đồ bạn xem giá trước hay xem đánh giá trước?"),
      l("你会砍价吗？怎么砍？", "Do you haggle? How?", "Bạn có biết trả giá không? Trả thế nào?"),
      l("买过最后悔的东西是什么？", "What purchase do you regret most?", "Món đồ nào bạn mua mà hối hận nhất?"),
    ],
    followUps: ["我是卖家，我说“拆了就不能退”，你怎么说？", "便宜没好货，你同意吗？", "同样的东西，贵一百块你买不买？"],
    phrases: [
      l("便宜点儿呗，我多拿两件。", "Give me a better price, I'll take a couple more.", "Bớt chút đi, mình lấy thêm hai cái."),
      l("这个性价比挺高的。", "This is good value for money.", "Cái này đáng đồng tiền."),
      l("买回来就后悔了。", "I regretted it as soon as I bought it.", "Mua về là hối hận ngay."),
      l("跟图片上完全不一样。", "It's nothing like the picture.", "Khác hẳn trong hình."),
      l("能退就退，不能退就算了。", "If I can return it, great; if not, forget it.", "Trả được thì trả, không được thì thôi."),
    ],
    upgrades: [
      {
        from: "这个东西贵，你可以便宜一点吗？",
        to: "有点儿贵啊，能不能便宜点儿？",
        why: {
          en: "An adjective alone sounds like a comparison. Soften it with 有点儿 or 挺.",
          vi: "Tính từ đứng một mình nghe như đang so sánh. Thêm 有点儿 hoặc 挺 cho tự nhiên.",
        },
      },
      {
        from: "我买这个衣服在网上。",
        to: "这件衣服我在网上买的。",
        why: {
          en: "Place goes before the verb; clothes take 件. Putting the item first is very native.",
          vi: "Nơi chốn đứng trước động từ; quần áo dùng 件. Đưa món đồ lên đầu câu rất tự nhiên.",
        },
      },
    ],
    homework: l("说一件买了以后后悔的东西，为什么。", "Talk about something you regret buying, and why.", "Kể một món đồ mua xong thì hối hận và lý do."),
  },
  {
    unreviewed: true,
    id: "kids-school",
    floor: 3,
    kind: "life",
    title: l("孩子上学那些事", "Kids and school", "Chuyện học hành của con"),
    scene: l(
      "聊补习班、作业、手机，说出你的看法，还要说出为什么。",
      "Discuss tutoring, homework and phones. Give your view, and your reasons.",
      "Nói về học thêm, bài tập, điện thoại. Nêu ý kiến và cả lý do.",
    ),
    openers: [
      l("这边的孩子也上补习班吗？", "Do kids here go to cram school too?", "Trẻ con ở đây có đi học thêm không?"),
      l("作业你管不管？谁陪着写？", "Do you supervise homework? Who sits with them?", "Bạn có kèm bài tập không? Ai ngồi cùng con?"),
      l("你想让孩子学中文吗？", "Would you like your kids to learn Chinese?", "Bạn có muốn con học tiếng Trung không?"),
      l("成绩重要，还是开心重要？", "Which matters more, grades or being happy?", "Điểm số quan trọng hay vui vẻ quan trọng?"),
    ],
    followUps: ["我不同意，你说服我。", "你小时候成绩怎么样？", "要是孩子说不想上大学呢？"],
    phrases: [
      l("我觉得没必要逼得太紧。", "I don't think there's any need to push so hard.", "Mình thấy không cần ép quá."),
      l("话是这么说，可是现实不一样。", "That's true in theory, but reality is different.", "Nói thì nói vậy, nhưng thực tế khác."),
      l("只要他尽力了就行。", "As long as he's done his best, that's enough.", "Chỉ cần con cố gắng hết sức là được."),
      l("别人家的孩子都在学，我也着急。", "Everyone else's kids are studying, so I worry too.", "Con nhà người ta đều học, mình cũng sốt ruột."),
      l("说到底，还是看孩子自己。", "In the end it's up to the child.", "Suy cho cùng vẫn là do bản thân đứa trẻ."),
    ],
    upgrades: [
      {
        from: "我想孩子要快乐。",
        to: "我觉得孩子开心最重要。",
        why: {
          en: "For opinions use 我觉得. 我想 usually means “I want to”.",
          vi: "Nêu ý kiến thì dùng 我觉得. 我想 thường nghĩa là “tôi muốn”.",
        },
      },
      {
        from: "虽然学习很忙，他也很开心。",
        to: "虽然学习很忙，但是他挺开心的。",
        why: {
          en: "虽然 pairs with 但是. English drops one of the pair; Chinese keeps both.",
          vi: "虽然 đi với 但是, giống “tuy… nhưng…” trong tiếng Việt.",
        },
      },
    ],
    homework: l("用“话是这么说，可是……”说一件你不完全同意的事。", "Use “话是这么说，可是…” about something you only half agree with.", "Dùng “话是这么说，可是…” cho một điều bạn chỉ đồng ý một nửa."),
  },
  {
    unreviewed: true,
    id: "see-a-doctor",
    floor: 3,
    kind: "life",
    title: l("身体不舒服", "Feeling unwell", "Khi không khỏe"),
    scene: l(
      "跟同事说自己哪儿不舒服、请半天假，再安慰一个生病的朋友。",
      "Tell a colleague what's wrong and ask for half a day off, then comfort a friend who is ill.",
      "Nói với đồng nghiệp bạn khó chịu ở đâu, xin nghỉ nửa ngày, rồi an ủi một người bạn đang ốm.",
    ),
    openers: [
      l("你脸色不太好，怎么了？", "You don't look well, what's wrong?", "Sắc mặt bạn không tốt, sao vậy?"),
      l("什么时候开始不舒服的？", "When did it start?", "Bắt đầu khó chịu từ khi nào?"),
      l("你感冒了一般去医院，还是自己扛？", "When you catch a cold, do you see a doctor or tough it out?", "Cảm thì bạn đi viện hay tự chịu?"),
      l("你们家有什么土办法？", "Any home remedies in your family?", "Nhà bạn có mẹo dân gian nào không?"),
    ],
    followUps: ["我是你领导，你怎么请假？", "朋友说“没事”，可是看着很难受，你怎么说？", "你信中医吗？"],
    phrases: [
      l("我嗓子疼，好像有点儿发烧。", "My throat hurts and I think I have a fever.", "Mình đau họng, hình như hơi sốt."),
      l("我想请半天假，去趟医院。", "I'd like half a day off to go to the hospital.", "Tôi muốn xin nghỉ nửa ngày để đi bệnh viện."),
      l("别硬撑着，身体要紧。", "Don't push through it, your health comes first.", "Đừng cố quá, sức khỏe là quan trọng."),
      l("多喝点儿热水，早点儿睡。", "Drink plenty of hot water and sleep early.", "Uống nhiều nước ấm, ngủ sớm nhé."),
      l("好多了，让你担心了。", "Much better, sorry to have worried you.", "Đỡ nhiều rồi, làm bạn lo lắng."),
    ],
    upgrades: [
      {
        from: "我的头很痛，我要休息今天。",
        to: "我头疼得厉害，今天想请个假。",
        why: {
          en: "Say 我头疼, no 的 needed. “疼得厉害” shows how bad; “请个假” is asking for leave.",
          vi: "Nói 我头疼, không cần 的. “疼得厉害” chỉ mức độ; “请个假” là xin nghỉ.",
        },
      },
      {
        from: "我吃药完了。",
        to: "我吃完药了。",
        why: {
          en: "The result word 完 sticks to the verb: 吃完药, 写完报告, 看完了.",
          vi: "Từ chỉ kết quả 完 dính liền động từ: 吃完药, 写完报告, 看完了.",
        },
      },
    ],
    homework: l("给领导发一条请假语音，礼貌、简短、说清楚。", "Record a voice message asking your manager for leave: polite, short, clear.", "Ghi một tin thoại xin nghỉ gửi sếp: lịch sự, ngắn gọn, rõ ràng."),
  },
  {
    unreviewed: true,
    id: "disagree-in-meeting",
    floor: 3,
    kind: "work",
    title: l("开会提不同意见", "Disagreeing in a meeting", "Nêu ý kiến khác trong cuộc họp"),
    scene: l(
      "生产说赶交期先出货，你作为品质不同意。不吵架，把理由和办法说出来。",
      "Production wants to ship to meet the deadline. As QC you disagree. No fighting: give reasons and a way forward.",
      "Sản xuất muốn xuất hàng cho kịp hạn. Bạn bên chất lượng không đồng ý. Không cãi nhau, hãy nêu lý do và cách làm.",
    ),
    openers: [
      l("客户催得很紧，今天能不能先出？", "The client is pushing hard, can we ship today?", "Khách giục gấp lắm, hôm nay xuất trước được không?"),
      l("就几个外观不良，有那么严重吗？", "It's just a few cosmetic defects, is it that serious?", "Chỉ vài lỗi ngoại quan, có nghiêm trọng vậy không?"),
      l("那你说怎么办？", "So what do you suggest?", "Vậy bạn nói phải làm sao?"),
      l("出了问题谁负责？", "Who's responsible if something goes wrong?", "Có vấn đề thì ai chịu trách nhiệm?"),
    ],
    followUps: ["你说的“风险”，具体是什么？", "领导站在生产那边，你怎么办？", "能不能各让一步？"],
    phrases: [
      l("我理解大家着急，不过我有个担心。", "I understand everyone's in a hurry, but I have a concern.", "Tôi hiểu mọi người đang gấp, nhưng tôi có một lo ngại."),
      l("我说一下我的看法，不一定对。", "Here's my view, I may be wrong.", "Tôi xin nói quan điểm của mình, có thể chưa đúng."),
      l("要是客户退回来，损失更大。", "If the client sends it back, the loss is bigger.", "Nếu khách trả lại thì thiệt hại còn lớn hơn."),
      l("能不能先挑一批好的出，剩下的明天再说？", "Can we sort and ship the good ones first, and handle the rest tomorrow?", "Có thể chọn hàng tốt xuất trước, phần còn lại mai tính không?"),
      { ...l("这件事我们会后再单独沟通一下。", "Let's talk about this separately after the meeting.", "Việc này sau họp mình trao đổi riêng nhé."), tw: "這件事我們會後再私下對一下。" },
    ],
    upgrades: [
      {
        from: "不行，不可以出货。",
        to: "我的意见是先别出，原因有两个。",
        why: {
          en: "Same decision, but “原因有两个” makes people listen instead of argue.",
          vi: "Cùng một quyết định, nhưng “原因有两个” khiến người ta lắng nghe thay vì cãi.",
        },
      },
      {
        from: "你说的不对。",
        to: "这一点我有不同的看法。",
        why: {
          en: "Disagree with the point, not the person.",
          vi: "Phản đối ý kiến, không phản đối con người.",
        },
      },
    ],
    homework: l("用“我理解……，不过……”说一次不同意见。", "Disagree once using “我理解…，不过…”.", "Nêu một ý kiến khác bằng “我理解…，不过…”."),
  },
  {
    unreviewed: true,
    id: "boss-audit",
    floor: 3,
    kind: "work",
    boss: true,
    title: l("客户来稽核", "Client audit", "Khách hàng đánh giá nhà máy"),
    scene: l(
      "教练演客户的稽核员，边走边问。回答要短、要有依据；不确定的不要猜。",
      "The coach plays the client's auditor, asking questions while walking the line. Answer briefly, with evidence, and never guess.",
      "Huấn luyện viên đóng vai người đánh giá, vừa đi vừa hỏi. Trả lời ngắn, có căn cứ, không chắc thì đừng đoán.",
    ),
    openers: [
      l("首件检查是谁做的？记录在哪儿？", "Who does the first-article inspection? Where's the record?", "Ai kiểm tra hàng đầu ca? Hồ sơ ở đâu?"),
      l("发现不良以后，你们怎么处理？", "What do you do when you find a defect?", "Phát hiện lỗi thì các bạn xử lý thế nào?"),
      l("这个检验员上岗之前培训过吗？", "Was this inspector trained before starting?", "Nhân viên kiểm tra này đã được đào tạo chưa?"),
      l("这台仪器上次校准是什么时候？", "When was this instrument last calibrated?", "Thiết bị này hiệu chuẩn lần cuối khi nào?"),
    ],
    followUps: ["能不能现在拿给我看？", "这里为什么没签字？", "如果检验员请假了，谁顶上？"],
    phrases: [
      l("我们是按作业指导书来做的。", "We follow the work instruction.", "Chúng tôi làm theo hướng dẫn công việc."),
      l("记录都在这儿，您可以翻一下。", "The records are all here, please have a look.", "Hồ sơ ở đây cả, anh/chị có thể xem."),
      l("不良品放红色的盒子，跟良品分开。", "Defects go in the red box, separate from good parts.", "Hàng lỗi để hộp đỏ, tách khỏi hàng tốt."),
      l("您说得对，这一点我们马上改。", "You're right, we'll fix that right away.", "Anh/chị nói đúng, điểm này chúng tôi sửa ngay."),
      l("这个我不太确定，我请负责的同事过来说明。", "I'm not sure about this, let me get the colleague in charge to explain.", "Cái này tôi không chắc, để tôi mời đồng nghiệp phụ trách giải thích."),
    ],
    upgrades: [
      {
        from: "应该有做吧。",
        to: "有做，记录我现在拿给您看。",
        why: {
          en: "To an auditor, “应该…吧” means you don't know. State it and show proof.",
          vi: "Với người đánh giá, “应该…吧” nghĩa là bạn không biết. Khẳng định và đưa bằng chứng.",
        },
      },
      {
        from: "这个问题以前没有人问过。",
        to: "谢谢您提醒，这一点我们记下来，会补上。",
        why: {
          en: "Don't defend a gap. Thank them, write it down, commit to closing it.",
          vi: "Đừng biện hộ cho thiếu sót. Cảm ơn, ghi lại và cam kết bổ sung.",
        },
      },
    ],
    homework: l("录 30 秒：介绍“发现不良以后，我们怎么处理”。", "Record 30 seconds: “what we do when we find a defect”.", "Ghi âm 30 giây: “phát hiện lỗi thì chúng tôi xử lý thế nào”."),
  },
];
