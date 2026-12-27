import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor12: Topic[] = [
  {
    unreviewed: true,
    id: "steamed-buns",
    floor: 12,
    kind: "life",
    title: l("面点摊上，包子什么馅儿的？", "At the bun stall, what’s inside?", "Bánh bao ở quầy này nhân gì nhỉ?"),
    scene: l(
      "刚出锅的一笼包子，光看外皮分不出馅儿。同事想吃甜的，你想吃咸的。轮到你了，怎么点？",
      "A basket of buns comes out of the steamer. They all look alike. Your colleague wants a sweet one and you want a savory one. Your turn to order!",
      "Một xửng bánh bao vừa ra lò, nhìn vỏ chẳng biết nhân gì. Đồng nghiệp thích ngọt, bạn thích mặn. Đến lượt bạn gọi rồi!",
    ),
    background: l(
      "早餐摊上的包子、馒头、花卷都算面点。很多地方把带馅儿的叫包子，光面儿的叫馒头。到了上海，点份“生煎馒头”，咬开却可能有肉有汤。你家那边怎么叫？",
      "Baozi, mantou and twisted rolls are all flour-based foods. In many places baozi have a filling and mantou are plain. Order shengjian mantou in Shanghai and you may find meat and broth inside. What are they called back home?",
      "Bánh bao, màn thầu và bánh cuộn hoa đều là món làm từ bột. Ở nhiều nơi, bánh có nhân gọi là baozi, bánh không nhân gọi là mantou. Ở Thượng Hải, món shengjian mantou áp chảo lại có thể có thịt và nước dùng bên trong. Quê bạn gọi thế nào?",
    ),
    source: {
      name: l("包子和各地的叫法", "Regional names for filled buns", "Tên gọi bánh bao ở các vùng"),
      url: "https://zh.wikipedia.org/zh-cn/包子",
    },
    openers: [
      l("蒸笼里哪种面点最像你平时吃的早餐？", "Which item in the steamer looks most like your usual breakfast?", "Món nào trong xửng giống bữa sáng thường ngày của bạn nhất?"),
      l("店员说“肉的、菜的、豆沙的都有”，你给两个人各挑哪个？", "They have meat, vegetable and red bean buns. Which one will each of you have?", "Quán có nhân thịt, rau và đậu đỏ. Bạn chọn loại nào cho mỗi người?"),
      l("两个包子长得一样，怕拿错。你想请店员帮个什么忙？", "The buns look identical. What could the vendor do to help you tell them apart?", "Hai chiếc bánh giống hệt nhau, sợ lấy nhầm. Bạn nhờ người bán làm gì?"),
      l("要是请中国同事尝越南包子，你会让他猜里面有什么？", "If you brought a Vietnamese bánh bao to a Chinese colleague, what would you ask them to guess about the filling?", "Nếu mời đồng nghiệp Trung Quốc ăn bánh bao Việt Nam, bạn sẽ đố họ bên trong có gì?"),
    ],
    followUps: ["豆沙是甜的还是咸的？怎么问？", "赶着上班，哪样拿在手上吃方便？", "说一种你从小吃到大的面点，先别说名字，让我猜。"],
    phrases: [
      l("老板，这笼包子什么馅儿的？", "Excuse me, what’s in this batch of buns?", "Cho em hỏi, bánh bao trong xửng này nhân gì vậy ạ?"),
      l("还有刚出锅的吗？", "Do you have any fresh out of the steamer?", "Còn bánh vừa hấp xong không ạ?"),
      l("来个肉包，再来个豆沙包。", "One meat bun and one red bean bun, please.", "Cho em một bánh nhân thịt với một bánh nhân đậu đỏ."),
      l("麻烦分开装，甜的那袋打个结。", "Could you bag them separately and tie a knot in the bag with the sweet one?", "Phiền anh chị cho vào hai túi riêng, túi bánh ngọt thì thắt nút giúp em nhé."),
      l("这个卷着葱花的叫花卷。", "The twist with scallions is called a huajuan.", "Cái cuộn có hành lá này gọi là huajuan."),
      l("我常买的那种，里头还有鹌鹑蛋呢。", "The kind I usually get even has a quail egg inside.", "Loại mình hay mua còn có cả trứng cút bên trong đấy."),
    ],
    upgrades: [
      {
        from: "包子的内部是什么？", to: "这是什么馅儿的？",
        why: { en: "Point to the bun. 馅儿 is the word for the filling.", vi: "Chỉ vào bánh rồi dùng 馅儿 để hỏi về nhân bánh." },
      },
      {
        from: "请使用两个袋子进行包装。", to: "麻烦给我分两袋装。",
        why: { en: "麻烦 softens a short request at a busy stall.", vi: "Thêm 麻烦 để lời nhờ ngắn gọn mà vẫn lịch sự ở quầy đông khách." },
      },
    ],
    homework: l("录一段早餐摊的对话。店员报三种馅儿，你点两样，再说说怎么装。", "Record a breakfast order. Offer three fillings, choose two buns and say how to pack them.", "Thu đoạn gọi đồ ăn sáng. Người bán kể ba loại nhân, bạn chọn hai loại rồi dặn cách gói."),
  },
  {
    unreviewed: true,
    id: "tea-house",
    floor: 12,
    kind: "life",
    title: l("早茶要喝多久？", "How long does morning tea take?", "Đi uống trà sáng mất bao lâu?"),
    scene: l(
      "在广州，朋友约你周末陪外婆喝早茶。你以为喝杯茶就走，桌上却端来了好几笼点心。先尝哪样？",
      "In Guangzhou, a friend invites you to morning tea with Grandma. You expected a quick cup. Now the table is full of dim sum. What do you try first?",
      "Ở Quảng Châu, bạn được rủ đi uống trà sáng với bà ngoại của một người bạn. Tưởng chỉ uống chén trà rồi về, ai ngờ cả bàn đầy những xửng điểm tâm. Bạn thử món nào trước?",
    ),
    background: l(
      "广东人说的“饮茶”，常常还包括吃点心、聊家常。老说法“一盅两件”，指一盅茶、两件点心。几个人一起坐，想吃什么就商量着点。虾饺和烧卖通常按笼点。",
      "In Guangdong, yum cha often means tea, dim sum and a good chat. 一盅两件 is an old phrase for a cup of tea and two dim sum items. At a shared table, choose together. Shrimp dumplings and siu mai come by the basket.",
      "Ở Quảng Đông, đi uống trà thường còn là ăn điểm tâm và chuyện trò. 一盅两件 là cách nói xưa chỉ một chung trà và hai món điểm tâm. Đi đông thì cùng bàn xem nên gọi gì. Há cảo tôm và xíu mại có thể gọi theo xửng.",
    ),
    source: {
      name: l("广式饮茶和点心", "Cantonese yum cha and dim sum", "Văn hóa uống trà và ăn điểm tâm Quảng Đông"),
      url: "https://zh.wikipedia.org/zh-cn/早茶",
    },
    openers: [
      l("桌上哪一笼看得见里面的虾？你怎么形容它的皮？", "Which basket lets you see the shrimp inside? Describe the wrappers.", "Trong xửng nào bạn nhìn thấy tôm bên trong bánh? Bạn tả vỏ bánh thế nào?"),
      l("外婆让你点。你想先问问她平时爱吃什么，怎么开口？", "Grandma asks you to order. How do you find out what she usually likes?", "Bà bảo bạn gọi món. Bạn mở lời thế nào để hỏi bà thường thích ăn gì?"),
      l("三个人，一笼只有两只虾饺。你会再点一笼，还是换个花样？", "There are three of you and two shrimp dumplings. Order another basket or try something else?", "Ba người mà một xửng chỉ có hai cái há cảo. Gọi thêm một xửng hay đổi món?"),
      l("你家附近有没有那种能坐一上午的小店？大家去那儿聊什么？", "Is there a place near home where people spend all morning? What do they talk about?", "Gần nhà bạn có quán nào ngồi được cả buổi sáng không? Mọi người đến đó nói chuyện gì?"),
    ],
    followUps: ["你来倒茶，怎么问要不要再添一点儿？", "把越南的咖啡店介绍给外婆，她会对什么感兴趣？", "十一点得走，什么时候说比较自然？"],
    phrases: [
      l("原来喝早茶还能吃这么多花样啊！", "I had no idea there was so much to eat at morning tea!", "Hóa ra đi uống trà sáng có nhiều món thế này cơ à!"),
      l("您平时来这儿都点什么？", "What do you usually order here?", "Bình thường đến đây bà hay gọi món gì ạ?"),
      l("虾饺和烧卖先各来一笼吧。", "Let’s start with a basket each of shrimp dumplings and siu mai.", "Trước tiên cho một xửng há cảo tôm và một xửng xíu mại nhé."),
      l("这皮真薄，都能看见里面的虾了。", "The wrapper’s so thin I can see the shrimp.", "Vỏ mỏng thật, nhìn thấy cả tôm ở trong."),
      l("我给您添点儿茶吧。", "Let me top up your tea.", "Để cháu rót thêm trà cho bà nhé."),
      l("下回带您去尝尝我家楼下那家米粉。", "Next time I’ll take you for rice noodles downstairs from my place.", "Lần sau cháu mời bà đi ăn bún ở quán dưới nhà cháu nhé."),
    ],
    upgrades: [
      {
        from: "你想吃的食物是什么？", to: "您今天想吃点儿什么？",
        why: { en: "您 and 点儿 make a question to an elder sound warm.", vi: "Dùng 您 và 点儿 để hỏi người lớn tuổi một cách lễ phép, gần gũi." },
      },
      {
        from: "茶水不足了。", to: "我给您添点儿热茶？",
        why: { en: "Offer to refill the cup when you notice it’s nearly empty.", vi: "Thấy chén sắp cạn thì chủ động mời rót thêm trà." },
      },
    ],
    homework: l("给朋友留条语音，约他吃早茶。介绍两样点心，再问他能坐到几点。", "Leave a voice invitation to morning tea. Describe two dim sum dishes and ask how late your friend can stay.", "Nhắn thoại rủ bạn đi uống trà sáng. Giới thiệu hai món điểm tâm rồi hỏi bạn ấy ngồi được đến mấy giờ."),
  },
  {
    unreviewed: true,
    id: "eight-cuisines",
    floor: 12,
    kind: "life",
    title: l("八大菜系，先尝哪一道？", "Eight cuisines, which dish first?", "Tám trường phái ẩm thực, thử món nào trước?"),
    scene: l(
      "菜单上写着“松鼠鳜鱼”。朋友笑着问，鱼怎么跟松鼠扯上关系了？你们边看图边猜，再各挑一道家乡菜。",
      "The menu says “squirrel fish.” Your friend laughs. What does a squirrel have to do with a fish? Guess from the picture, then each pick a dish from home.",
      "Thực đơn ghi “cá quế hình con sóc”. Bạn đi cùng bật cười, cá thì liên quan gì đến sóc? Cùng nhìn hình đoán thử rồi mỗi người chọn một món quê mình.",
    ),
    background: l(
      "鲁、川、粤、苏、闽、浙、湘、徽，是常说的八大菜系。打开图菜单，选一道菜，问问对方家里怎么做。同一个地方也有不同吃法，八大菜系之外的小吃，比如西安的肉夹馍，也值得聊聊。",
      "The classic eight are Shandong, Sichuan, Guangdong, Jiangsu, Fujian, Zhejiang, Hunan and Anhui. Pick a dish in the picture menu and ask how it’s made at home. Recipes vary even within a region. Foods like Xi’an’s roujiamo take the conversation beyond the eight.",
      "Tám trường phái thường được nhắc đến là Sơn Đông, Tứ Xuyên, Quảng Đông, Giang Tô, Phúc Kiến, Chiết Giang, Hồ Nam và An Huy. Chọn một món trong thực đơn ảnh rồi hỏi cách nấu ở nhà. Cùng vùng cũng có nhiều cách ăn. Có thể kể thêm món ngoài tám nhóm như bánh kẹp thịt Tây An.",
    ),
    source: {
      name: l("中国菜系和其他地方风味", "Chinese regional cuisines", "Các trường phái ẩm thực Trung Quốc"),
      url: "https://zh.wikipedia.org/zh-cn/中国菜系",
    },
    openers: [
      l("看看桌上的鱼，你觉得哪儿像松鼠？", "Look at the fish. What reminds you of a squirrel?", "Nhìn đĩa cá trên bàn, bạn thấy chỗ nào giống con sóc?"),
      l("点开图菜单，找一道带茶香的菜。你猜第一口能尝出什么？", "Find the dish with tea in the picture menu. What might you taste first?", "Mở thực đơn ảnh, tìm món có hương trà. Bạn đoán miếng đầu tiên sẽ có vị gì?"),
      l("朋友说“我能吃辣，怕麻”。看着两道红红的菜，你会先问厨师什么？", "Your friend likes chili heat but dislikes the numbing tingle. Both dishes are red. What do you ask the chef?", "Bạn của bạn ăn được cay nhưng ngại tê lưỡi. Nhìn hai món đỏ au, bạn hỏi đầu bếp điều gì trước?"),
      l("要把一道越南家常菜加进菜单，你会选哪道？怎么让第一次来的人也想尝尝？", "Which Vietnamese home-style dish would you add? How would you tempt a first-time visitor to try it?", "Nếu thêm một món cơm nhà Việt Nam vào thực đơn, bạn chọn món gì? Bạn tả sao cho khách lần đầu tới cũng muốn thử?"),
    ],
    followUps: ["不说地名，光凭味道能猜出是哪儿的菜吗？", "这道菜在你家谁做得最好？他有什么小窍门？", "对方说“我们家可不这么做”，你怎么接？"],
    phrases: [
      l("这道菜的名字挺有意思，怎么来的？", "What an interesting name. Where did it come from?", "Tên món này nghe thú vị thật, vì sao lại gọi thế?"),
      l("你看这鱼尾巴，翘得多高啊！", "Look how high that fish tail curls up!", "Nhìn đuôi cá cong vút lên kìa!"),
      l("我能吃辣，就是不太习惯那个麻味儿。", "I can take the heat. I’m still getting used to that tingle.", "Mình ăn cay được, chỉ chưa quen vị tê tê ấy."),
      l("这虾仁里还放了茶叶啊？", "There are tea leaves in the shrimp?", "Món tôm này còn có cả lá trà à?"),
      l("同一道菜，到我家就换了个做法。", "We make that same dish a different way at home.", "Cũng món đó mà nhà mình lại nấu kiểu khác."),
      l("要是只能推荐一道家乡菜，您选哪道？", "If you could recommend just one dish from home, which would it be?", "Nếu chỉ giới thiệu một món quê mình, anh chị sẽ chọn món nào ạ?"),
    ],
    upgrades: [
      {
        from: "你的家乡属于什么菜系？", to: "你一回老家，最想吃哪道菜？",
        why: { en: "An actual dish invites a story about home.", vi: "Hỏi về một món cụ thể sẽ gợi chuyện quê nhà." },
      },
      {
        from: "四川人都很能吃辣吧？", to: "您平时爱吃辣的吗？",
        why: { en: "Ask about your guest’s own taste. People in one region have different preferences.", vi: "Hỏi khẩu vị riêng của khách. Người cùng một vùng vẫn có sở thích khác nhau." },
      },
    ],
    homework: l("点一道菜，先别说名字。用三句话说说它的样子、味道和做法，让教练猜。", "Pick a dish and keep the name secret. Give your coach three clues about looks, taste and preparation.", "Chọn một món và giấu tên. Nói ba câu gợi ý về hình dáng, hương vị và cách nấu để người hướng dẫn đoán."),
  },
  {
    unreviewed: true,
    id: "hotpot-client",
    floor: 12,
    kind: "work",
    title: l("客户说“微辣就行”", "The client says “just a little spicy”", "Khách bảo “hơi cay là được”"),
    scene: l(
      "重庆的火锅店里，客户看着红汤停了停，说“微辣就行”。店员过来等你点锅底。怎么问才让大家都吃得舒服？",
      "At a Chongqing hot pot restaurant, your client pauses at the red broth and says “just a little spicy.” The server is waiting. How do you check what works for everyone?",
      "Ở quán lẩu Trùng Khánh, khách nhìn nồi nước đỏ, ngập ngừng rồi nói “hơi cay là được”. Nhân viên đang chờ chọn nước lẩu. Bạn hỏi sao cho ai cũng ăn được thoải mái?",
    ),
    background: l(
      "火锅里的“麻”常来自花椒，“辣”常来自辣椒。鸳鸯锅能放两种汤底，各家的微辣也有差别。要是有人对食物过敏，先跟店家核对配料和共用的厨具。隔一块锅板也可能串汤，拿不准就换个安排。",
      "Sichuan peppercorns give a tingle and chilies bring heat. A divided pot holds two broths. “Mild” varies by restaurant. For an allergy, check ingredients and shared utensils with the staff. Broth can splash across the divider. Change plans if unsure.",
      "Hoa tiêu tạo vị tê, ớt tạo vị cay. Lẩu uyên ương có hai ngăn nước dùng. Mức cay nhẹ tùy quán. Nếu có người dị ứng, hãy hỏi quán về thành phần và dụng cụ dùng chung. Nước lẩu vẫn có thể bắn sang ngăn kia. Nếu chưa rõ thì đổi phương án.",
    ),
    source: {
      name: l("麻辣火锅和锅底", "Mala hot pot and its broth", "Lẩu cay tê và nước dùng"),
      url: "https://zh.wikipedia.org/zh-cn/麻辣火锅",
    },
    openers: [
      l("图里的锅分成两边，你想先尝哪边？", "The pot has two sides. Which would you try first?", "Nồi lẩu trong hình chia làm hai ngăn. Bạn muốn thử bên nào trước?"),
      l("客户说能吃一点儿辣。你怎么跟店员打听这儿的微辣到底有多辣？", "Your guest can handle a little heat. How do you find out what “mild” means here?", "Khách ăn cay được một chút. Bạn hỏi nhân viên thế nào để biết mức cay nhẹ ở đây cay đến đâu?"),
      l("有人不吃牛肉。除了那盘牛肉卷，还要问清哪些东西？", "Someone avoids beef. Beyond the plate of beef rolls, what else should you check?", "Có người không ăn thịt bò. Ngoài đĩa bò cuộn, bạn còn cần hỏi rõ những gì?"),
      l("第一口就把客人辣着了。怎么给他换个选择，又不让他觉得尴尬？", "The first bite is too hot for your guest. How do you offer a different option without embarrassing them?", "Miếng đầu đã làm khách cay quá. Bạn gợi ý đổi món thế nào để khách khỏi ngại?"),
    ],
    followUps: ["店员说“锅底里有牛油”，你怎么跟客人确认？", "过敏和不爱吃，跟店员说的时候有什么区别？", "想换个轻松的话题，怎么聊起越南的酸汤火锅？"],
    phrases: [
      l("点菜前我先问一下，您有什么忌口吗？", "Before we order, is there anything you don’t eat?", "Trước khi gọi món, cho tôi hỏi anh chị có kiêng gì không ạ?"),
      l("您是怕辣，还是不太习惯花椒的麻？", "Is it the chili heat or the tingle of the peppercorns that bothers you?", "Anh chị ngại cay hay chưa quen vị tê của hoa tiêu ạ?"),
      l("咱们点个鸳鸯锅，一边清汤，一边微辣。", "Let’s get a divided pot, clear broth on one side and mildly spicy on the other.", "Mình gọi lẩu hai ngăn nhé, một bên nước trong, một bên cay nhẹ."),
      l("麻烦问一下，清汤是用什么熬的？", "Could you tell me what goes into the clear broth?", "Cho tôi hỏi nước lẩu trong được hầm từ gì vậy ạ?"),
      l("这位客人对花生过敏，蘸料里有花生吗？", "Our guest is allergic to peanuts. Does the dipping sauce contain any?", "Vị khách này dị ứng đậu phộng. Nước chấm có đậu phộng không ạ?"),
      l("我也想换个口味，咱们再看看菜单吧。", "I’d like a change of flavor too. Let’s take another look at the menu.", "Tôi cũng muốn đổi vị, mình xem lại thực đơn nhé."),
    ],
    upgrades: [
      {
        from: "微辣你肯定没问题。", to: "这家微辣也挺辣，要不要来个清汤的？",
        why: { en: "Give a useful warning and let the guest choose.", vi: "Báo trước độ cay rồi để khách tự chọn." },
      },
      {
        from: "不吃的东西挑出来就行。", to: "咱们先请店员帮忙确认一下配料。",
        why: { en: "If an allergy is involved, picking pieces out can still leave traces.", vi: "Nếu có dị ứng thì gắp bỏ nguyên liệu vẫn có thể để lại dấu vết." },
      },
    ],
    homework: l("模拟点火锅。先问忌口，再确认汤底，最后给怕辣的客人留一个选择。", "Role-play a hot pot order. Ask about restrictions, check the broth, then offer an option for a guest sensitive to chili.", "Đóng vai gọi lẩu. Hỏi món kiêng, xác nhận nước dùng rồi gợi ý một lựa chọn cho khách ngại cay."),
  },
  {
    unreviewed: true,
    id: "boss-xian-snacks",
    floor: 12,
    kind: "work",
    boss: true,
    title: l("赶高铁，来得及吃碗凉皮吗？", "Time for liangpi before the train?", "Kịp ăn một bát mì lạnh trước giờ tàu chạy không?"),
    scene: l(
      "你在西安送客户去车站。展会刚结束，他想尝点儿本地小吃，又怕误车。教练演客户，临时加一个要求。你来问时间、介绍两样小吃，再敲定去处。",
      "You’re taking a client to the station in Xi’an after a trade show. They want a local snack but have a train to catch. Your coach plays the client and adds a request. Check the time, describe two snacks and agree on a plan.",
      "Sau hội chợ ở Tây An, bạn đưa khách ra ga. Khách muốn thử đặc sản nhưng sợ lỡ tàu. Người hướng dẫn đóng vai khách và đưa thêm một yêu cầu. Hỏi giờ, giới thiệu hai món rồi chốt phương án.",
    ),
    background: l(
      "在西安，常能看到肉夹馍、凉皮、冰峰汽水凑成一套，有人管它叫“三秦套餐”。腊汁肉夹馍常用猪肉，也有店卖牛肉夹馍。凉皮有米做的，也有面做的。问清食材再推荐。",
      "In Xi’an you may see roujiamo, cold liangpi noodles and Bingfeng soda sold as a Sanqin combo. Lazhi roujiamo usually has braised pork. Some shops offer beef. Liangpi can be made from rice or wheat. Check the ingredients first.",
      "Ở Tây An, bánh kẹp thịt roujiamo, mì lạnh liangpi và nước ngọt Bingfeng thường đi cùng nhau, có người gọi là suất Tam Tần. Loại kẹp thịt kho thường dùng thịt heo, một số quán bán nhân bò. Liangpi có thể làm từ gạo hoặc lúa mì. Hỏi rõ nguyên liệu trước khi gợi ý.",
    ),
    source: {
      name: l("肉夹馍和不同的馅料", "Roujiamo and its fillings", "Bánh roujiamo và các loại nhân"),
      url: "https://zh.wikipedia.org/zh-cn/肉夹馍",
    },
    openers: [
      l("我这趟车六点发，想顺路吃点儿东西。你要先跟我确认什么？", "My train leaves at six and I’d like a bite on the way. What do you need to check first?", "Tàu của tôi chạy lúc sáu giờ, tôi muốn ăn nhẹ dọc đường. Bạn cần hỏi tôi điều gì trước?"),
      l("这个肉夹馍跟越南的法棍三明治有什么不一样？", "How is this roujiamo different from Vietnamese bánh mì?", "Bánh kẹp thịt này khác bánh mì Việt Nam thế nào?"),
      l("我不吃猪肉，辣椒也得少放。你能帮我问问店员吗？", "I don’t eat pork and I go easy on chili. Could you check with the vendor?", "Tôi không ăn thịt heo và chỉ ăn ít ớt. Bạn hỏi giúp người bán được không?"),
      l("前面排了十几个人，我有点儿担心。咱们现在怎么办？", "There are more than ten people in line. I’m getting worried. What should we do?", "Có hơn mười người xếp hàng phía trước, tôi hơi lo. Bây giờ mình tính sao?"),
    ],
    followUps: ["我还得取行李，你打算怎么改？", "店员说今天只有猪肉，你能换个提议吗？", "下次来不赶时间，你想带我去哪儿慢慢吃？"],
    phrases: [
      l("您最晚几点得进站？", "What’s the latest you need to be at the station?", "Muộn nhất mấy giờ anh chị cần vào ga ạ?"),
      l("这儿的馍外头酥，里头夹的是炖得软烂的肉。", "The bread here is crisp outside, with tender braised meat inside.", "Bánh ở đây vỏ giòn, bên trong kẹp thịt hầm mềm."),
      l("凉皮吃着挺筋道，酸辣的，特别开胃。", "Liangpi has a springy bite. It’s tangy, spicy and really whets your appetite.", "Mì lạnh dai dai, chua cay, ăn rất bắt miệng."),
      l("请问你们家有牛肉夹馍吗？", "Do you have beef roujiamo?", "Quán mình có bánh kẹp thịt bò không ạ?"),
      l("辣子能单独装吗？我们自己加。", "Could we have the chili on the side? We’ll add it ourselves.", "Cho ớt ra riêng được không ạ? Chúng tôi tự thêm."),
      l("要不咱们先去车站，时间宽裕再吃？", "Shall we head to the station and eat there if we have time?", "Hay mình ra ga trước, còn dư thời gian thì ăn nhé?"),
    ],
    upgrades: [
      {
        from: "吃完肯定不会迟到。", to: "我先看看路上得多久，再问问要排多久。",
        why: { en: "Check travel and waiting time before making a promise.", vi: "Kiểm tra cả thời gian đi đường lẫn xếp hàng trước khi hứa." },
      },
      {
        from: "你必须试一下这个特产。", to: "这儿的凉皮挺有名，您想尝尝吗？",
        why: { en: "Name the snack and leave the decision to the guest.", vi: "Nêu tên đặc sản rồi để khách tự quyết định." },
      },
    ],
    homework: l("发条三十秒语音。先说两样小吃的区别，听到“我得赶车”后换个安排，最后请客户确认。", "In 30 seconds, compare the two snacks. When you hear “I have a train to catch,” change the plan and check it with the client.", "Thu âm 30 giây so sánh hai món. Khi nghe “tôi phải kịp chuyến tàu”, đổi kế hoạch và hỏi lại xem khách thấy ổn không."),
  },
];
