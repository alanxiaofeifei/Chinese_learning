import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const floor10: Topic[] = [
  {
    unreviewed: true,
    id: "news-source",
    floor: 10,
    kind: "life",
    title: l("群里说地铁免费", "A free metro ride?", "Nhóm chat bảo đi tàu điện miễn phí"),
    scene: l(
      "模拟情境。群里转来一张没写城市和日期的“周末地铁免费”截图。到站了，你会怎么核实？",
      "Imagine getting a “free metro this weekend” screenshot with no city or date. You're at the station. How do you check?",
      "Giả sử nhóm chat gửi ảnh “cuối tuần đi tàu điện miễn phí” mà không ghi thành phố hay ngày tháng. Đến ga rồi, bạn kiểm tra thế nào?",
    ),
    background: l(
      "这是虚构截图练习。核实交通消息，要看发布单位、适用城市、日期和对象。少了哪一项，最可能让你白跑一趟？",
      "This screenshot is fictional. Check the issuer, city, dates and who qualifies. Which missing detail is most likely to waste you a trip?",
      "Đây là bài tập với ảnh chụp giả định. Hãy xem đơn vị phát hành, thành phố, ngày và đối tượng áp dụng. Thiếu mục nào dễ khiến bạn đi công cốc nhất?",
    ),
    openers: [
      l("你从哪儿看到这条消息的？", "Where did you see the message?", "Bạn thấy tin này ở đâu?"),
      l("截图少了什么，你就不敢直接转发？", "What's missing that makes you hesitate to forward it?", "Ảnh chụp thiếu thông tin gì khiến bạn chưa dám chuyển tiếp?"),
      l("朋友说“大家都在转”，怎么接话比较好？", "A friend says everyone's sharing it. What would you say?", "Bạn của bạn bảo “ai cũng chia sẻ mà”, bạn đáp sao?"),
      l("后来发现是别的城市去年的活动，怎么跟群里解释？", "You learn it was last year's promotion in another city. How do you tell the group?", "Sau đó mới biết là chương trình năm ngoái ở thành phố khác. Bạn giải thích với nhóm ra sao?"),
    ],
    followUps: ["地铁站里能找谁问？", "如果只有学生免费呢？", "你愿意公开更正自己转过的消息吗？"],
    phrases: [
      l("我也是听别人说的。", "I only heard it from someone else.", "Mình cũng chỉ nghe người khác nói thôi."),
      l("原来的通知在哪儿？", "Where's the original notice?", "Thông báo gốc ở đâu nhỉ?"),
      l("这消息靠谱吗？", "Is this information reliable?", "Tin này có đáng tin không?"),
      l("先别急着转，免得以讹传讹。", "Let's check before sharing so we don't spread a mistake.", "Khoan chia sẻ đã, kẻo tin sai cứ thế lan ra."),
      l("咱们以车站的公告为准。", "Let's go by the station announcement.", "Mình cứ theo thông báo của nhà ga nhé."),
      l("我刚才看岔了，跟大家说一声。", "I misread it earlier. Just letting you all know.", "Lúc nãy mình đọc nhầm, báo lại để mọi người biết."),
    ],
    upgrades: [
      {
        from: "全部的人发了就是真实的。", to: "转的人多，也不一定是真的。",
        why: { en: "也不一定 leaves room for doubt about a popular claim.", vi: "也不一定 cho thấy dù nhiều người chia sẻ thì vẫn chưa chắc đúng." },
      },
      {
        from: "你这个信息不对！", to: "这条通知好像是去年的，咱们再查查？",
        why: { en: "Mention the clue and invite a second look.", vi: "Nêu manh mối rồi rủ nhau kiểm tra lại." },
      },
    ],
    homework: l("假装自己转错了消息，录一句更正，再告诉大家去哪里查。", "Pretend you shared the wrong information. Record a correction and tell people where to check.", "Giả sử bạn chuyển nhầm tin, hãy thu lời đính chính rồi chỉ cho mọi người nơi kiểm tra."),
  },
  {
    unreviewed: true,
    id: "rainy-delivery",
    floor: 10,
    kind: "life",
    title: l("暴雨天还点外卖吗", "Ordering food in a downpour", "Mưa lớn có nên đặt đồ ăn?"),
    scene: l(
      "模拟情境。晚饭刚下单，外面下起暴雨。你和室友看法不同，商量怎么联系骑手、安排取餐。",
      "Imagine a downpour starts just after you order dinner. You and your roommate disagree. Discuss contacting the courier and collecting the food.",
      "Giả sử vừa đặt bữa tối thì mưa rất to. Bạn và người ở cùng phòng bất đồng ý kiến, hãy bàn cách liên hệ tài xế và nhận đồ.",
    ),
    background: l(
      "这是模拟讨论。送得快、路上安全、收入有保障，三件事有时会冲突。你在当地遇到过类似的取舍吗？",
      "This is a hypothetical discussion. Fast service, road safety and stable income can conflict. Have you seen a similar trade-off locally?",
      "Đây là tình huống giả định. Giao nhanh, an toàn và thu nhập ổn định đôi khi khó đi cùng nhau. Ở chỗ bạn có trường hợp nào tương tự không?",
    ),
    openers: [
      l("遇上大雨，你一般怎么解决晚饭？", "What do you do for dinner when it's pouring?", "Trời mưa to bạn thường lo bữa tối thế nào?"),
      l("骑手来电话说路上积水，你会回什么？", "The courier calls about a flooded road. What do you say?", "Tài xế gọi báo đường ngập, bạn nói gì?"),
      l("如果你靠送餐挣钱，听到“下雨就别点了”会怎么想？", "If deliveries were your income, how would you feel about “don't order when it rains”?", "Nếu bạn kiếm sống bằng giao đồ ăn, bạn nghĩ sao khi nghe “mưa thì đừng đặt”?"),
      l("如果能改一条平台规则，你想先改什么？", "If you could change one rule on the app, what would it be?", "Nếu được sửa một quy định của ứng dụng, bạn muốn sửa gì trước?"),
    ],
    followUps: ["你见过小区门口的外卖架吗？", "准时送到和路上安全冲突了怎么办？", "除了顾客和骑手，还有谁能做点什么？"],
    phrases: [
      l("我倒不是非吃这顿不可。", "It's not like I absolutely need this meal.", "Mình đâu nhất thiết phải ăn bữa này."),
      l("您先避避雨，我不着急。", "Find some shelter first. I'm in no hurry.", "Anh chị cứ trú mưa trước đi ạ, tôi không vội."),
      l("路上注意安全，别赶。", "Take care on the road. No need to rush.", "Đi đường cẩn thận, đừng vội nhé."),
      l("放在门口就行，我自己下去拿。", "Leave it by the entrance. I'll come down for it.", "Cứ để ở cửa, tôi tự xuống lấy."),
      l("将心比心，换我也会为难。", "Putting myself in their shoes, I'd be torn too.", "Đặt mình vào hoàn cảnh của họ, mình cũng khó xử."),
      l("不能光让骑手一个人承担。", "The burden shouldn't fall on the courier alone.", "Không thể để một mình tài xế gánh hết."),
    ],
    upgrades: [
      {
        from: "你开快一点但是要小心。", to: "您慢慢来，安全第一。",
        why: { en: "慢慢来 removes the pressure to hurry.", vi: "慢慢来 giúp người nghe không cảm thấy bị giục." },
      },
      {
        from: "我觉得所有骑手一定都不想送。", to: "要是我在送餐，我可能想先避避雨。",
        why: { en: "Speak from your own perspective without assuming everyone's wishes.", vi: "Nói từ góc nhìn của mình để tránh đoán ý tất cả tài xế." },
      },
    ],
    homework: l("轮流替顾客和骑手各说一句，再提一个双方都能接受的办法。", "Speak once as the customer and once as the courier. Suggest a solution both could accept.", "Nói một câu trong vai khách, một câu trong vai tài xế rồi đề xuất cách cả hai có thể chấp nhận."),
  },
  {
    unreviewed: true,
    id: "three-hosts",
    floor: 10,
    kind: "life",
    title: l("三个国家一起办世界杯", "Three countries, one World Cup", "Ba nước cùng tổ chức World Cup"),
    scene: l(
      "朋友们聊起 2026 年男足世界杯。你解释三个东道主是谁，选一座想去的城市，再聊聊比赛以外的生活。",
      "Friends are talking about the 2026 men's World Cup. Name the three hosts, choose a city and talk about life beyond football.",
      "Bạn bè nói về World Cup bóng đá nam 2026. Kể tên ba nước chủ nhà, chọn một thành phố rồi trò chuyện về cuộc sống ngoài sân bóng.",
    ),
    background: l(
      "2026 年男足世界杯由加拿大、墨西哥和美国合办。多伦多市政府介绍，当地办了六场比赛。如果你住在球场附近，会欢迎这样的热闹吗？",
      "Canada, Mexico and the US co-hosted the 2026 men's World Cup. Toronto says it hosted six matches. Would you welcome the crowds if you lived near a stadium?",
      "Canada, Mexico và Mỹ đồng tổ chức World Cup bóng đá nam 2026. Theo chính quyền Toronto, thành phố đã tổ chức sáu trận. Nếu sống gần sân, bạn có thích không khí náo nhiệt đó không?",
    ),
    source: {
      name: l("多伦多市政府 · 2026 年世界杯", "City of Toronto · 2026 World Cup", "Chính quyền Toronto · World Cup 2026"),
      url: "https://www.toronto.ca/explore-enjoy/festivals-events/fifa-world-cup-26/",
    },
    openers: [
      l("你看球更喜欢自己看，还是和大家一起看？", "Do you prefer watching football alone or with others?", "Bạn thích xem bóng đá một mình hay xem cùng mọi người?"),
      l("加拿大、墨西哥、美国，你最想去哪个国家看球？", "Would you most like to watch a match in Canada, Mexico or the US?", "Bạn muốn đi xem bóng đá ở Canada, Mexico hay Mỹ nhất?"),
      l("换一座城市，球迷最需要提前打听什么？", "What should fans find out before going to a new city?", "Sang thành phố khác, người hâm mộ cần tìm hiểu trước điều gì nhất?"),
      l("同一场球，游客和住在球场旁边的人会怎么评价？", "How might a visitor and a stadium neighbor describe the same match day?", "Du khách và người sống cạnh sân vận động có thể nhận xét khác nhau thế nào về cùng một ngày thi đấu?"),
    ],
    followUps: ["不会说当地语言，怎么加入旁边的庆祝？", "时差会影响你看球吗？", "如果你家门口办比赛，你想给游客推荐哪道菜？"],
    phrases: [
      l("这届有三个东道主。", "This edition had three host countries.", "Kỳ này có ba nước chủ nhà."),
      l("我平时不看球，今天来凑个热闹。", "I don't normally watch football. I'm here for the atmosphere.", "Bình thường mình không xem bóng đá, hôm nay đến góp vui."),
      l("我看的是球，也是气氛。", "I'm here for the game as much as the atmosphere.", "Mình vừa xem bóng vừa tận hưởng không khí."),
      l("一进球，整条街都沸腾了。", "As soon as they scored, the whole street erupted.", "Vừa có bàn thắng là cả phố vỡ òa."),
      l("好不容易来一趟，顺便逛逛当地的市场。", "It took a lot to get here. Might as well visit the local market.", "Hiếm khi mới đến đây, tiện thể ghé chợ địa phương luôn."),
      l("热闹归热闹，出门是真不方便。", "It's exciting, sure, but getting around is a real hassle.", "Vui thì vui thật, nhưng đi lại bất tiện lắm."),
    ],
    upgrades: [
      {
        from: "这次世界杯有三个主人。", to: "这届世界杯有三个东道主。",
        why: { en: "届 counts editions of an event. 东道主 means a host.", vi: "届 dùng cho từng kỳ sự kiện. 东道主 chỉ chủ nhà." },
      },
      {
        from: "我虽然不看足球但是参加热闹。", to: "我不太看球，就是来凑个热闹。",
        why: { en: "凑个热闹 means joining in for the atmosphere.", vi: "凑个热闹 nghĩa là tham gia cho vui." },
      },
    ],
    homework: l("选一个东道主，告诉朋友看完球还想去哪里，为什么。", "Choose a host country and tell a friend where you'd go after the match and why.", "Chọn một nước chủ nhà, nói với bạn bè sau trận đấu bạn muốn đi đâu và vì sao."),
  },
  {
    unreviewed: true,
    id: "repair-label",
    floor: 10,
    kind: "work",
    title: l("手机好不好修，看哪儿", "How easy is it to repair?", "Điện thoại có dễ sửa không?"),
    scene: l(
      "你在欧盟的一家数码店接待顾客。我想买台能多用几年的平板，你教我看标签，也提醒我还得问什么。",
      "You're working in an electronics shop in the EU. I want a tablet that lasts. Explain the label and tell me what else to ask.",
      "Bạn làm ở cửa hàng điện tử tại EU. Tôi muốn mua máy tính bảng dùng được lâu. Hãy chỉ tôi cách đọc nhãn và những điều cần hỏi thêm.",
    ),
    background: l(
      "从 2025 年 6 月 20 日起，欧盟对适用的新上市智能手机和平板电脑实行能效标签新规。看可维修性这一项，A 最容易修，E 最难修。图里是示意牌，实际标签见原文。",
      "From 20 June 2025, new EU energy label rules apply to eligible smartphones and slate tablets placed on the market. For repairability, A is easiest and E hardest. See the source for the actual label.",
      "Từ ngày 20 tháng 6 năm 2025, EU áp dụng quy định nhãn năng lượng mới cho điện thoại thông minh và máy tính bảng thuộc diện áp dụng khi đưa ra thị trường. Về khả năng sửa chữa, A dễ nhất, E khó nhất. Hình chỉ minh họa, xem nhãn thật ở nguồn.",
    ),
    source: {
      name: l("欧盟委员会 · 智能手机和平板电脑", "European Commission · Smartphones and tablets", "Ủy ban châu Âu · Điện thoại thông minh và máy tính bảng"),
      url: "https://energy-efficient-products.ec.europa.eu/product-list/smartphones-and-tablets_en",
    },
    openers: [
      l("买平板，你会先看价格还是看配置？", "When buying a tablet, do you check the price or specs first?", "Mua máy tính bảng, bạn xem giá hay cấu hình trước?"),
      l("能效和好不好修，分别跟哪笔开销有关？", "Which costs are linked to energy efficiency and ease of repair?", "Hiệu suất năng lượng và độ dễ sửa liên quan đến những khoản chi nào?"),
      l("维修等级是 A，就表示修起来一定便宜吗？", "Does an A for repairability guarantee a cheap repair?", "Hạng A về khả năng sửa chữa có đảm bảo sửa rẻ không?"),
      l("两款差价不小，怎么帮顾客挑，又让他自己拿主意？", "If the prices differ a lot, how would you help the customer choose without deciding for them?", "Giá chênh nhau khá nhiều, bạn tư vấn sao mà vẫn để khách tự quyết?"),
    ],
    followUps: ["你会把五年的使用成本算进去吗？", "问到当地零件价格，手边没资料怎么办？", "如果你家附近没有维修点呢？"],
    phrases: [
      l("您平时主要拿它来做什么？", "What will you mainly use it for?", "Anh chị thường dùng máy vào việc gì ạ?"),
      l("咱们先把这两款摆在一起比比。", "Let's compare these two side by side.", "Mình đặt hai mẫu cạnh nhau để so nhé."),
      l("买东西还是得货比三家。", "It's worth shopping around.", "Mua gì cũng nên tham khảo vài nơi."),
      l("这项说的是好不好修。", "This item tells you how easy it is to repair.", "Mục này cho biết máy có dễ sửa không."),
      l("好修不等于修起来便宜。", "Easy to fix doesn't always mean cheap to fix.", "Dễ sửa không có nghĩa là sửa rẻ."),
      l("零件多少钱，我帮您查一下。", "I'll check the part price for you.", "Để tôi tra giá linh kiện cho anh chị."),
    ],
    upgrades: [
      {
        from: "这个机器维修性非常优秀。", to: "这款坏了比较好修。",
        why: { en: "好修 is more conversational than a technical rating.", vi: "好修 dễ hiểu hơn thuật ngữ kỹ thuật khi tư vấn." },
      },
      {
        from: "您一定要买这个贵的。", to: "您要是常出差，可以先看看这款。",
        why: { en: "Tie a suggestion to a need rather than price alone.", vi: "Gắn lời khuyên với nhu cầu sử dụng của khách." },
      },
    ],
    homework: l("用顾客听得懂的话讲清一项等级，再说一句它没告诉你的事。", "Explain one rating in plain language, then mention something it can't tell you.", "Giải thích một mức xếp hạng cho khách dễ hiểu rồi nêu một điều nhãn không cho biết."),
  },
  {
    unreviewed: true,
    id: "news-brief",
    floor: 10,
    kind: "work",
    boss: true,
    title: l("两分钟国际新闻", "A two-minute world news brief", "Bản tin quốc tế hai phút"),
    scene: l(
      "你是主播，我是编辑。先看新闻背景，把中老铁路的消息讲给第一次听说它的人，再回应我对数字的追问。",
      "You're the presenter and I'm the editor. Read the background, explain the China–Laos Railway story to a newcomer and answer my question about the figures.",
      "Bạn là người dẫn, tôi là biên tập viên. Đọc tin nền rồi kể về đường sắt Trung Quốc – Lào cho người mới nghe lần đầu và trả lời câu hỏi về con số.",
    ),
    background: l(
      "中老铁路连接中国昆明和老挝万象。据新华社 2026 年 12 月 2 日报道，从 2023 年 4 月开办国际客运到报道当天，跨境旅客累计超过九十九万人次。",
      "Xinhua reported on 2 December 2026 that the China–Laos Railway links Kunming and Vientiane. From the start of international passenger service in April 2023 to that report, cross-border passenger trips exceeded 990,000.",
      "Ngày 2 tháng 12 năm 2026, Tân Hoa xã đưa tin đường sắt Trung Quốc – Lào nối Côn Minh và Viêng Chăn. Từ khi mở dịch vụ hành khách quốc tế tháng 4 năm 2023 đến lúc đưa tin, đã có hơn 990 nghìn lượt khách qua biên giới.",
    ),
    source: {
      name: l("新华社 · 2026 年 12 月 2 日", "Xinhua · 2 December 2026", "Tân Hoa xã · Ngày 2 tháng 12 năm 2026"),
      url: "https://english.news.cn/20261202/3ee0b9d984d94c4ea9dc462d566762b1/c.html",
    },
    openers: [
      l("这条铁路把哪两座城市连了起来？", "Which two cities does the railway connect?", "Tuyến đường sắt này nối hai thành phố nào?"),
      l("这条消息是哪天报道的？数字说的是哪类旅客？", "When was the story reported? Which passenger journeys does the figure cover?", "Tin đăng ngày nào? Con số nói về lượt hành khách nào?"),
      l("同一个人坐了一个来回，算几人次？", "If someone takes a round trip, how many passenger trips is that?", "Một người đi cả lượt đi lẫn lượt về thì tính mấy lượt khách?"),
      l("请把能查到的事实和你对当地生活的推测分开讲。", "Separate verifiable facts from your guesses about local life.", "Hãy tách thông tin kiểm chứng được khỏi suy đoán của bạn về đời sống địa phương."),
    ],
    followUps: ["如果听众没听清地名，你会怎么解释？", "“超过”和“正好”能换吗？", "只够再说十秒，哪句可以删掉？"],
    phrases: [
      l("先来关注一条交通消息。", "First, a transport story.", "Trước tiên là một tin giao thông."),
      l("这条铁路连接中国昆明和老挝万象。", "The railway connects Kunming in China with Vientiane in Laos.", "Tuyến đường sắt nối Côn Minh của Trung Quốc với Viêng Chăn của Lào."),
      l("据新华社报道，跨境客运量已超过九十九万人次。", "Xinhua reported over 990,000 cross-border passenger trips.", "Theo Tân Hoa xã, số lượt hành khách qua biên giới đã vượt 990 nghìn."),
      l("这里说的是人次。", "This figure counts passenger trips.", "Đây là số lượt hành khách."),
      l("举个例子，往返一趟就算两人次。", "For example, one round trip counts as two passenger trips.", "Ví dụ, một người đi khứ hồi tính là hai lượt."),
      l("至于影响有多大，还得看后续的数据。", "We'll need more data to gauge the impact.", "Còn tác động lớn đến đâu thì phải xem số liệu tiếp theo."),
    ],
    upgrades: [
      {
        from: "这条铁路有九十九万人去。", to: "报道说，跨境旅客超过九十九万人次。",
        why: { en: "Keep the qualifier, scope and unit when quoting a figure.", vi: "Khi dẫn số liệu cần giữ từ chỉ mức độ, phạm vi và đơn vị." },
      },
      {
        from: "所以每一家生意都更好了。", to: "我猜沿线有些小店可能会受益。",
        why: { en: "Mark your guess and limit its scope.", vi: "Nói rõ đây là suy đoán và giới hạn phạm vi nhận định." },
      },
    ],
    homework: l("把刚才的新闻压缩成三十秒，保留来源、日期、地点和一个数字。", "Cut your bulletin to thirty seconds. Keep the source, date, places and one figure.", "Rút bản tin còn ba mươi giây, giữ nguồn, ngày, địa điểm và một con số."),
  },
];
