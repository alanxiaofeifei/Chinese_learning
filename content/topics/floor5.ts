import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor5: Topic[] = [
  {
    unreviewed: true,
    id: "give-and-take-compliments",
    floor: 5,
    kind: "life",
    title: l("夸人和被夸", "Giving and receiving compliments", "Khen người khác và đáp lại lời khen"),
    scene: l(
      "朋友带着自己烤的面包来做客，又夸你家布置得好。你尝了一口，怎么夸她，又怎么接她的话？",
      "A friend brings bread she baked and compliments your home. You take a bite. How do you praise her baking and respond to her compliment?",
      "Bạn đến chơi, mang theo bánh mì tự nướng và khen nhà bạn bài trí đẹp. Nếm một miếng xong, bạn khen bạn ấy và đáp lại lời khen thế nào?",
    ),
    openers: [
      l("最近有人夸过你吗？怎么夸的？", "Has anyone complimented you lately? What did they say?", "Gần đây có ai khen bạn không? Họ nói gì?"),
      l("什么样的夸奖，你听了会特别高兴？", "What kind of compliment really makes your day?", "Lời khen như thế nào khiến bạn thấy vui nhất?"),
      l("同样是夸人，怎么说才不像客套话？", "How can you make a compliment sound sincere rather than merely polite?", "Khen thế nào để người nghe thấy chân thành, không có cảm giác xã giao?"),
      l("我说你家真好看，你接一句，再把话题聊下去。", "I say your home looks lovely. Respond and keep the conversation going.", "Mình khen nhà bạn đẹp. Bạn đáp lại rồi nói tiếp để câu chuyện không bị ngắt nhé."),
    ],
    followUps: ["她后来怎么说？", "哪儿最让你惊喜？", "要是当着一桌人的面，你还会这么说吗？"],
    phrases: [
      l("你这面包烤得真香！", "Your bread smells amazing!", "Bánh mì bạn nướng thơm quá!"),
      l("外面脆，里面还挺软的。", "It's crisp outside and really soft inside.", "Bên ngoài giòn mà bên trong vẫn khá mềm."),
      l("你也太会挑了吧！", "You have such a good eye!", "Bạn khéo chọn thật đấy!"),
      l("你这么一说，我都不好意思了。", "Now you're making me blush.", "Bạn nói thế làm mình ngại quá."),
      l("谢谢，我也特别喜欢这个角落。", "Thanks, I love this corner too.", "Cảm ơn nhé, mình cũng thích góc này lắm."),
      l("你猜我在哪儿买的？", "Guess where I got it.", "Đố bạn biết mình mua ở đâu đấy?"),
    ],
    upgrades: [
      {
        from: "你的面包非常好。",
        to: "这面包越嚼越香。",
        why: {
          en: "Name what you notice. Here the flavor grows with each bite.",
          vi: "Nói rõ điều bạn cảm nhận được. Ở đây, bánh càng nhai càng thơm.",
        },
      },
      {
        from: "没有，我的家不好看。",
        to: "谢谢，光这盏灯我就挑了好久。",
        why: {
          en: "Accept the compliment, then share a small detail the other person can ask about.",
          vi: "Đón nhận lời khen rồi kể thêm một chi tiết nhỏ để người kia có thể hỏi tiếp.",
        },
      },
    ],
    homework: l(
      "夸一件朋友做的小事，再想象她回夸你，接着说两句。",
      "Compliment a small thing a friend did. Imagine she compliments you back and respond in two sentences.",
      "Khen một việc nhỏ bạn mình đã làm. Tưởng tượng bạn ấy khen lại rồi đáp bằng hai câu.",
    ),
  },
  {
    unreviewed: true,
    id: "say-no-kindly",
    floor: 5,
    kind: "life",
    title: l("怎么拒绝不伤感情", "Saying no without hurting feelings", "Từ chối mà vẫn giữ được tình cảm"),
    scene: l(
      "朋友约你周六去爬山，可你只想在家歇一天。她说好久没见了，还想再劝劝你。",
      "A friend wants to go hiking on Saturday, but you want a day at home. She says she hasn't seen you in ages and tries to persuade you.",
      "Một người bạn rủ bạn đi leo núi vào thứ Bảy, nhưng bạn chỉ muốn nghỉ ở nhà một ngày. Bạn ấy bảo lâu rồi chưa gặp và vẫn cố thuyết phục bạn.",
    ),
    openers: [
      l("上回有人约你，你没去，是怎么回事？", "What happened the last time you turned down an invitation?", "Lần gần nhất bạn từ chối một lời mời là vì sao?"),
      l("不想去的时候，你一般会直接说吗？", "When you don't want to go, do you usually say so directly?", "Khi không muốn đi, bạn có thường nói thẳng không?"),
      l("对方说“就去半天嘛”，你怎么接？", "How would you reply to “Come on, it's only half a day”?", "Nếu người kia nói “Đi nửa ngày thôi mà”, bạn trả lời thế nào?"),
      l("要是你也想见她，又实在不想爬山呢？", "What if you'd love to see her but really don't want to hike?", "Nếu bạn cũng muốn gặp bạn ấy nhưng thật sự không muốn leo núi thì sao?"),
    ],
    followUps: ["你担心她怎么想？", "要不要解释原因？", "换成刚认识的朋友呢？"],
    phrases: [
      l("谢谢你想着我。", "Thanks for thinking of me.", "Cảm ơn bạn đã nghĩ đến mình."),
      l("这回我就不去了。", "I'll sit this one out.", "Lần này mình xin phép không đi nhé."),
      l("这周太累了，想在家缓一缓。", "It's been a tiring week. I want to unwind at home.", "Tuần này mệt quá, mình muốn ở nhà nghỉ ngơi một chút."),
      l("你们去吧，玩得开心点儿。", "You all go ahead. Have fun!", "Mọi người cứ đi đi, chơi vui nhé!"),
      l("要不周日一起喝杯咖啡？", "How about coffee together on Sunday instead?", "Hay là Chủ nhật mình đi uống cà phê nhé?"),
      l("真的不用等我，你们先定吧。", "Really, don't wait for me. Go ahead and make your plans.", "Thật đấy, không cần đợi mình đâu, mọi người cứ chốt trước đi."),
    ],
    upgrades: [
      {
        from: "我不能参加你们的活动。",
        to: "这回我就不去了，你们玩得开心。",
        why: {
          en: "With friends, naming this particular outing keeps a refusal warm and clear.",
          vi: "Với bạn bè, nói rõ là lần này mình không đi vừa thân tình vừa dứt khoát.",
        },
      },
      {
        from: "我不知道，到时候再说。",
        to: "周六我想歇一天，周日你有空吗？",
        why: {
          en: "If you've decided, give a clear answer and suggest another time only if you want to.",
          vi: "Nếu đã quyết định rồi, hãy trả lời rõ ràng. Chỉ đề xuất hôm khác khi bạn thật sự muốn.",
        },
      },
    ],
    homework: l(
      "婉拒周六的邀请。朋友又劝了一次，你再回答一次。",
      "Decline Saturday's invitation politely. Your friend asks again. Answer a second time.",
      "Khéo léo từ chối lời mời vào thứ Bảy. Bạn ấy nài thêm một lần, bạn đáp lại nhé.",
    ),
  },
  {
    unreviewed: true,
    id: "ask-for-a-favor",
    floor: 5,
    kind: "life",
    title: l("请人帮忙，欠个人情", "Asking for a favor and returning it", "Nhờ giúp đỡ và đáp lại ân tình"),
    scene: l(
      "你出门两天，想请邻居帮忙给猫添点儿水。她最近也很忙，你得把事情说清楚，也让她方便拒绝。",
      "You'll be away for two days and want a neighbor to top up your cat's water. She's busy too. Explain what's involved and make it easy for her to say no.",
      "Bạn đi vắng hai ngày và muốn nhờ hàng xóm châm thêm nước cho mèo. Chị ấy cũng bận. Hãy nói rõ cần làm gì và để chị ấy dễ từ chối.",
    ),
    openers: [
      l("平时遇到麻烦，你会先找谁？", "Who do you turn to first when you need help?", "Khi gặp chuyện khó, bạn thường tìm ai đầu tiên?"),
      l("你最不好意思开口请人帮什么忙？", "What kind of favor do you find hardest to ask for?", "Bạn ngại mở lời nhờ người khác việc gì nhất?"),
      l("你想请邻居来几趟？每次做什么？你会怎么跟她说？", "How would you explain how often you need your neighbor to stop by and what to do each time?", "Bạn sẽ nói thế nào để chị hàng xóm biết cần ghé mấy lần và mỗi lần làm gì?"),
      l("上次别人帮了你的大忙，你后来怎么谢他的？", "The last time someone did you a big favor, how did you thank them afterward?", "Lần gần nhất có người giúp bạn một việc lớn, sau đó bạn cảm ơn họ thế nào?"),
    ],
    followUps: ["开口之前你犹豫了多久？", "她要是没空，你还有别的办法吗？", "如果她不肯收礼物呢？"],
    phrases: [
      l("想麻烦你帮个小忙。", "Could I ask you a small favor?", "Mình muốn nhờ bạn một việc nhỏ."),
      l("你明晚方便过来一趟吗？", "Could you stop by tomorrow evening?", "Tối mai bạn có tiện ghé qua một chút không?"),
      l("帮我给猫添点儿水就行。", "All you need to do is top up the cat's water.", "Bạn chỉ cần châm thêm chút nước cho mèo giúp mình thôi."),
      l("不方便也没事，我再问问别人。", "It's fine if you can't. I can ask someone else.", "Nếu không tiện thì không sao, để mình hỏi người khác."),
      l("这回多亏你了。", "You really saved me this time.", "Lần này may mà có bạn."),
      l("这顿我请，算我还你个人情。", "This meal's on me. Let me return the favor.", "Bữa này để mình mời, coi như đáp lại lần bạn giúp mình."),
    ],
    upgrades: [
      {
        from: "我需要你来我家。",
        to: "你明晚方便来我家一趟吗？",
        why: {
          en: "Ask about their availability. 一趟 makes the visit sound specific and manageable.",
          vi: "Hỏi xem người ta có tiện không. 一趟 cho biết bạn chỉ nhờ ghé qua một lần.",
        },
      },
      {
        from: "你只要给水给猫。",
        to: "你给猫添点儿水就行。",
        why: {
          en: "Put the recipient before the action. 就行 tells them that's all you need.",
          vi: "Đặt đối tượng nhận trước hành động. 就行 cho người nghe biết như vậy là đủ.",
        },
      },
    ],
    homework: l(
      "给邻居留条语音，说清楚请她帮什么忙、什么时候来。",
      "Leave a voice message for your neighbor. Explain what you need and when to come by.",
      "Để lại tin nhắn thoại cho hàng xóm, nói rõ bạn muốn nhờ việc gì và khi nào cần ghé qua.",
    ),
  },
  {
    unreviewed: true,
    id: "clear-up-a-misunderstanding",
    floor: 5,
    kind: "work",
    title: l("说错话了怎么圆", "Putting things right after a slip", "Lỡ lời rồi nói sao cho khéo"),
    scene: l(
      "会上你脱口而出“这不是早就说过了吗”，同事一下不说话了。你想把话说清楚，也想听完他的意见。",
      "In a meeting you blurt out “Didn't we go over this ages ago?” A colleague goes quiet. Clear the air and invite him to finish his point.",
      "Trong cuộc họp, bạn buột miệng nói “Chẳng phải đã nói chuyện này từ lâu rồi sao?” Đồng nghiệp bỗng im lặng. Hãy làm rõ ý mình và mời anh ấy nói tiếp.",
    ),
    openers: [
      l("你有没有话一出口就后悔的时候？", "Have you ever regretted something as soon as you said it?", "Có khi nào vừa nói xong bạn đã thấy hối hận không?"),
      l("你怎么发现对方不高兴了？", "How did you notice the other person was upset?", "Làm sao bạn nhận ra người kia không vui?"),
      l("这句话听起来哪里不太舒服？换你会怎么说？", "What sounds hurtful about that sentence? How would you rephrase it?", "Câu đó nghe khó chịu ở chỗ nào? Nếu là bạn, bạn sẽ nói lại thế nào?"),
      l("如果散会了才发现说重了，你会当面说还是发消息？", "If you realize after the meeting that you were too harsh, would you speak in person or send a message?", "Nếu tan họp rồi mới nhận ra mình đã nặng lời, bạn sẽ gặp trực tiếp hay nhắn tin?"),
    ],
    followUps: ["你当时急着说什么？", "哪一句可以不用解释？", "怎么把话再交给他？"],
    phrases: [
      l("不好意思，刚才我话说重了。", "I'm sorry. That came out too harsh.", "Xin lỗi, lúc nãy mình hơi nặng lời."),
      l("我刚才没说清楚，重新说一下。", "I didn't explain that clearly. Let me try again.", "Lúc nãy mình nói chưa rõ, để mình nói lại nhé."),
      l("我想问的是，后来有变化吗？", "What I meant to ask was whether anything changed afterward.", "Điều mình muốn hỏi là sau đó có gì thay đổi không?"),
      l("刚才打断你了，你接着说。", "I interrupted you. Please go on.", "Vừa rồi mình ngắt lời bạn. Bạn nói tiếp đi."),
      l("这事我也有责任。", "I share some responsibility for this.", "Chuyện này mình cũng có phần trách nhiệm."),
      l("咱们先把情况弄清楚。", "Let's get the facts straight first.", "Mình cùng làm rõ tình hình trước nhé."),
    ],
    upgrades: [
      {
        from: "你理解错我的意思了。",
        to: "我没表达清楚，让你误会了。",
        why: {
          en: "Taking responsibility for your wording makes it easier to clear up a misunderstanding.",
          vi: "Nhận phần trách nhiệm về cách diễn đạt của mình giúp hai bên dễ tháo gỡ hiểu lầm hơn.",
        },
      },
      {
        from: "你不要生气，我开玩笑的。",
        to: "刚才那句玩笑开得不合适，对不起。",
        why: {
          en: "Acknowledge the remark and apologize directly. Let the other person decide how they feel.",
          vi: "Thừa nhận câu đùa chưa phù hợp rồi xin lỗi thẳng thắn. Hãy tôn trọng cảm xúc của người nghe.",
        },
      },
    ],
    homework: l(
      "把会上那句重话换个说法，跟同事道个歉，再请他把话说完。",
      "Rephrase the harsh remark, apologize and invite your colleague to finish speaking.",
      "Nói lại câu nặng lời trong cuộc họp, xin lỗi đồng nghiệp rồi mời họ nói tiếp.",
    ),
  },
  {
    unreviewed: true,
    id: "boss-negotiate-delivery",
    floor: 5,
    kind: "work",
    boss: true,
    title: l("交期赶不上，跟客户谈", "Renegotiating a delivery date", "Thương lượng lại ngày giao hàng với khách"),
    scene: l(
      "你负责跟客户沟通，我来扮客户。原定周五到的货只能先送一部分。问清我急用哪一批，谈出一个双方能接受的办法，最后复述一遍。",
      "You're the customer contact and I'll play the customer. Only part of Friday's delivery can arrive on time. Find out what I need first, agree on a plan and repeat it back.",
      "Bạn phụ trách trao đổi với khách hàng, mình đóng vai khách. Chỉ một phần đơn hàng dự kiến đến vào thứ Sáu có thể đến đúng hẹn. Hãy hỏi xem mình cần gấp lô nào, thống nhất phương án rồi nhắc lại.",
    ),
    openers: [
      l("明明说好周五到，怎么现在才告诉我？", "We agreed on Friday. Why am I only hearing about this now?", "Đã hẹn thứ Sáu hàng đến rồi, sao giờ bạn mới báo?"),
      l("我们周一就要用，你能先送多少过来？", "We need it on Monday. How much can you get here first?", "Thứ Hai bên tôi cần dùng rồi. Bên bạn có thể giao trước bao nhiêu?"),
      l("你说的周五，是发货还是到货？", "When you say Friday, do you mean shipping or arrival?", "Thứ Sáu bạn vừa nói là ngày gửi hàng hay ngày hàng đến?"),
      l("剩下的万一又晚了，谁来跟我说？", "Who will let me know if the rest is delayed again?", "Nếu phần còn lại tiếp tục bị trễ thì ai sẽ báo cho tôi?"),
      l("那你再说一遍，咱们最后是怎么定的？", "Can you run through exactly what we've agreed on?", "Vậy bạn nhắc lại giúp tôi xem cuối cùng hai bên đã thống nhất thế nào nhé?"),
    ],
    followUps: ["我这边不能停，你还有别的办法吗？", "加急的费用怎么算？", "有哪件事你现在还不能答应我？"],
    phrases: [
      l("没能早点通知您，实在抱歉。", "I'm sorry we didn't let you know sooner.", "Thành thật xin lỗi vì bên tôi đã không báo cho anh/chị sớm hơn."),
      l("原定的交期赶不上了。", "We won't be able to meet the original delivery date.", "Bên tôi không kịp giao hàng theo lịch ban đầu."),
      l("您看，哪一批最急？", "Which batch do you need most urgently?", "Anh/chị cần gấp lô nào nhất ạ?"),
      l("要不我们分两批送？", "Could we split the delivery into two batches?", "Hay là bên tôi chia làm hai đợt giao, anh/chị thấy sao?"),
      { ...l("周五发货，周一送到。", "We'll ship on Friday for delivery on Monday.", "Thứ Sáu bên tôi gửi hàng, thứ Hai hàng sẽ đến."), tw: "週五出貨，週一送到。" },
      l("剩下的我再核实一下，下午给您回话。", "I'll double-check the rest and get back to you this afternoon.", "Để tôi kiểm tra lại phần còn lại rồi chiều nay phản hồi anh/chị."),
    ],
    upgrades: [
      {
        from: "我们的货会迟到。",
        to: "这批货要晚两天才能到。",
        why: {
          en: "Give the delivery a time frame. 迟到 is more common for people arriving late.",
          vi: "Nêu rõ hàng sẽ đến chậm bao lâu. 迟到 thường dùng khi nói về người đến muộn.",
        },
      },
      {
        from: "我们尽量快。",
        to: "我先跟仓库确认，三点前给您答复。",
        why: {
          en: "Commit to the next update you control when the delivery date is still uncertain.",
          vi: "Khi chưa chắc ngày giao hàng, hãy hẹn mốc phản hồi mà bạn có thể chủ động thực hiện.",
        },
      },
    ],
    homework: l(
      "给客户留条语音。说清哪批先到、哪批还得确认、什么时候再联系。",
      "Leave the customer a voice message. Say what arrives first, what is still unconfirmed and when you'll be in touch.",
      "Để lại tin nhắn thoại cho khách. Nói rõ lô nào đến trước, lô nào còn cần xác nhận và khi nào bạn sẽ liên hệ lại.",
    ),
  },
];
