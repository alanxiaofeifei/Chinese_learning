import type { Expression } from "./expressions.ts";
import type { Line } from "./types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const foodExpressions = {
  "steamed-buns": [
    {
      kind: "习语", term: "垫垫肚子", listener: "新同事",
      cue: l("朋友没吃早饭，午饭还得等两个钟头。你手里有一袋小包子。", "Your friend skipped breakfast. Lunch is two hours away and you have a bag of small buns.", "Bạn của bạn chưa ăn sáng, còn hai tiếng nữa mới đến bữa trưa. Bạn có sẵn một túi bánh bao nhỏ."),
      spoken: l("先吃个包子垫垫肚子吧，离午饭还早呢。", "Have a bun to tide you over. Lunch is still a while away.", "Ăn cái bánh bao lót dạ đi, còn lâu mới tới bữa trưa."),
      usage: l("先吃一点儿，别饿着，正餐待会儿再吃。", "A small bite to keep you going until your next meal.", "Ăn tạm một chút cho đỡ đói trong lúc chờ bữa chính."),
      retell: l("这儿有小包子，您先吃一个？", "I’ve got some little buns here. Would you like one?", "Tôi có ít bánh bao nhỏ đây, anh chị ăn tạm một cái nhé?"),
    },
    {
      kind: "习语", term: "趁热吃", listener: "客户",
      cue: l("包子刚端上来，朋友还忙着拍照。怎么提醒一句？", "The buns have arrived and your friend is still taking photos. What do you say?", "Bánh vừa bưng ra mà bạn đi cùng vẫn mải chụp hình. Bạn nhắc thế nào?"),
      spoken: l("来，趁热吃。里头有汤，小心烫啊。", "Dig in while they’re hot. Careful with the broth inside.", "Nào, ăn lúc còn nóng đi. Bên trong có nước, cẩn thận bỏng nhé."),
      usage: l("“趁”是抓住这个时候。招呼客人说一遍就好。", "趁 means making the most of the moment. One invitation is enough.", "趁 là tranh thủ lúc này. Mời khách một lần là được."),
      retell: l("刚出锅的味道最好，您慢慢尝。", "They’re best fresh out of the steamer. Take your time.", "Bánh vừa hấp xong là ngon nhất, anh chị cứ từ từ thưởng thức ạ."),
    },
  ],
  "tea-house": [
    {
      kind: "习语", term: "一盅两件", listener: "新朋友",
      cue: l("外婆说以前来茶楼，泡点儿茶，点两样点心就很满足。那句老话怎么说？", "Grandma remembers being happy with tea and two dim sum items. What’s the old expression?", "Bà kể ngày trước đi trà lâu chỉ cần trà và hai món điểm tâm là vui rồi. Cách nói xưa là gì?"),
      spoken: l("您常说的“一盅两件”，就是这么吃的呀？", "Is this what you mean when you say “one cup and two bites”?", "Hóa ra “một chung trà, hai món điểm tâm” bà thường nói là ăn thế này ạ?"),
      usage: l("广式饮茶的老说法。这里用普通话聊这个习惯，点心想点几样都行。", "An old Cantonese expression discussed here in Mandarin. Order as many dishes as you like.", "Cách nói xưa của người Quảng Đông, ở đây mình kể bằng tiếng Phổ thông. Gọi mấy món tùy thích."),
      retell: l("咱们先泡壶茶，点两样点心尝尝。", "Let’s get a pot of tea and try a couple of dishes.", "Mình gọi một ấm trà và hai món điểm tâm ăn thử nhé."),
    },
    {
      kind: "习语", term: "聊家常", listener: "长辈",
      cue: l("周日一早三代人坐到一桌。朋友问你们怎么能聊那么久。", "Three generations meet on Sunday morning. A friend wonders what keeps you talking.", "Sáng chủ nhật ba thế hệ ngồi chung bàn. Một người bạn thắc mắc sao cả nhà nói chuyện lâu thế."),
      spoken: l("一边喝茶一边聊家常，一上午就过去了。", "A bit of tea, a bit of catching up and the morning flies by.", "Uống trà, kể chuyện nhà, thế là hết cả buổi sáng."),
      usage: l("聊近况、孩子、家里的小事。刚认识的人可以先从吃的聊起。", "Talk about everyday life at home. With someone new, start with the food.", "Kể chuyện thường ngày trong nhà. Mới quen thì có thể bắt đầu bằng chuyện ăn uống."),
      retell: l("外婆，好久没见了，最近都忙些什么呀？", "Grandma, it’s been a while. What have you been up to?", "Bà ơi, lâu rồi không gặp, dạo này bà làm gì ạ?"),
    },
  ],
  "eight-cuisines": [
    {
      kind: "习语", term: "拿手菜", listener: "客户",
      cue: l("你做菜时，朋友总点名要吃你做的那道鱼。怎么介绍？", "Your friends always request the fish when you cook. How would you introduce it?", "Lần nào bạn nấu ăn, bạn bè cũng đòi món cá ấy. Bạn giới thiệu thế nào?"),
      spoken: l("这道鱼是我的拿手菜，酱汁是跟我爸学的。", "This fish is my specialty. Dad taught me the sauce.", "Món cá này là món tủ của mình, phần sốt mình học từ bố."),
      usage: l("“拿手”说的是做得好。夸别人时也能接着请教做法。", "拿手 means being good at something. Follow a compliment with a question about the recipe.", "拿手 nghĩa là làm rất giỏi. Khen người khác xong có thể hỏi thêm cách nấu."),
      retell: l("我最会做的就是这道鱼，下回有机会做给您尝尝。", "Fish is what I make best. I’d love to cook it for you sometime.", "Tôi làm món cá này giỏi nhất, có dịp mời anh chị nếm thử."),
    },
    {
      kind: "成语", term: "各有千秋", listener: "朋友",
      cue: l("客人问苏州的松鼠鳜鱼和湖南的剁椒鱼头哪个更好吃。你两样都喜欢。", "Your guest asks whether the Suzhou fish or the Hunan fish head is better. You like both.", "Khách hỏi cá tạo hình sóc của Tô Châu và đầu cá ớt băm Hồ Nam món nào ngon hơn. Bạn thích cả hai."),
      spoken: l("我觉得各有千秋，一个酸甜酥脆，一个鲜辣下饭。", "Both have their charms. One’s crisp and sweet and sour, the other’s spicy and great with rice.", "Tôi thấy mỗi món một vẻ, một món giòn chua ngọt, một món cay đậm đà ăn rất đưa cơm."),
      usage: l("用来夸两边各有长处。接一句具体的区别，听着更实在。", "Praise the merits of each, then give a concrete difference.", "Khen mỗi bên có cái hay riêng rồi nêu một điểm khác biệt cụ thể."),
      retell: l("想吃酸甜的就选这条鱼，想吃辣的就点鱼头。", "Get this fish for sweet and sour, or the fish head for chili heat.", "Thích chua ngọt thì chọn con cá này, thích cay thì gọi đầu cá."),
    },
  ],
  "hotpot-client": [
    {
      kind: "习语", term: "解腻", listener: "客户",
      cue: l("牛肉吃了几轮，朋友说嘴里有点儿油。推荐个清爽的小菜吧。", "After several rounds of beef your friend wants something lighter. Suggest a side.", "Ăn mấy lượt thịt bò, bạn đi cùng thấy hơi ngấy. Hãy gợi ý một món thanh mát."),
      spoken: l("来盘拍黄瓜吧，清清爽爽的，正好解腻。", "Let’s get some smashed cucumber. It’s refreshing and cuts through the richness.", "Gọi đĩa dưa chuột đập dập đi, vừa mát vừa đỡ ngấy."),
      usage: l("吃得太油、太甜时都可以说。“解辣”说的是减轻辣的感觉。", "Use 解腻 after rich or very sweet food. 解辣 refers to easing chili heat.", "Dùng 解腻 khi đồ ăn quá béo hoặc ngọt. 解辣 là làm dịu vị cay."),
      retell: l("咱们加个清爽的凉菜，您看怎么样？", "How about a light cold dish on the side?", "Mình gọi thêm món nguội thanh nhẹ, anh chị thấy sao ạ?"),
    },
    {
      kind: "习语", term: "过把瘾", listener: "新同事",
      cue: l("好几个月没吃火锅了，朋友刚约你周末去。你有多期待？", "A friend invites you for hot pot this weekend after months without it. How excited are you?", "Mấy tháng chưa ăn lẩu, một người bạn vừa rủ cuối tuần đi ăn. Bạn háo hức thế nào?"),
      spoken: l("我馋火锅好久了，周末终于能过把瘾了！", "I’ve been craving hot pot. I finally get my fix this weekend!", "Mình thèm lẩu lâu lắm rồi, cuối tuần này cuối cùng cũng được ăn cho đã!"),
      usage: l("盼了好久的事终于能做了。说自己的兴致，别用来劝人硬吃。", "Show your own enthusiasm for a long-awaited treat. Let others choose for themselves.", "Diễn tả niềm háo hức của mình khi sắp được làm điều mong đợi. Đừng dùng để ép người khác ăn."),
      retell: l("我好久没吃了，周末一起去吧。你喜欢什么锅底？", "It’s been ages. Shall we go this weekend? Which broth do you like?", "Lâu rồi mình chưa ăn, cuối tuần đi cùng nhé. Bạn thích nước lẩu gì?"),
    },
  ],
  "boss-xian-snacks": [
    {
      kind: "习语", term: "地道", listener: "游客",
      cue: l("这口凉皮跟你小时候在西安吃的很像。怎么夸夸店主？", "The liangpi tastes like the one you had growing up in Xi’an. Compliment the owner.", "Món liangpi này giống vị bạn từng ăn ở Tây An hồi nhỏ. Bạn khen chủ quán thế nào?"),
      spoken: l("您这凉皮真地道，跟我小时候吃的一个味儿！", "Your liangpi tastes just right, exactly as I remember it from childhood!", "Mì lạnh ở đây đúng vị quá, y như hồi nhỏ tôi ăn!"),
      usage: l("夸味道正时，“道”读轻声。说地下通道时，“道”读四声。", "In 地道 meaning authentic, 道 is light. In the word for a tunnel, it takes fourth tone.", "Khi 地道 nghĩa là đúng vị, 道 đọc thanh nhẹ. Khi có nghĩa là đường hầm, 道 đọc thanh 4."),
      retell: l("这家店的调料很像我记忆里的西安味儿。", "The seasoning here reminds me of Xi’an.", "Gia vị ở đây rất giống hương vị Tây An trong trí nhớ của tôi."),
    },
    {
      kind: "成语", term: "意犹未尽", listener: "客户",
      cue: l("才尝了两样小吃就得走了。你很尽兴，还想再来。", "Time to leave after only two snacks. You loved them and want more.", "Mới thử hai món đã phải đi. Bạn thích lắm và vẫn muốn quay lại."),
      spoken: l("这就得走啦？我还有点儿意犹未尽呢。", "Leaving already? I could happily stay for more.", "Phải đi rồi à? Mình vẫn còn thấy chưa đã."),
      usage: l("喜欢这次体验，还想继续。赶车时可以把期待留给下次。", "You enjoyed the experience and want it to continue. If a train is due, save it for next time.", "Đã rất thích mà vẫn muốn tiếp tục. Khi phải kịp tàu, hãy hẹn dịp sau."),
      retell: l("今天时间有点儿紧，下次您来，咱们再慢慢逛。", "We’re a bit short on time today. Next time you’re here, let’s take a leisurely walk around.", "Hôm nay hơi gấp, lần sau anh chị đến mình thong thả đi dạo nhé."),
    },
  ],
} satisfies Record<string, [Expression, Expression]>;
