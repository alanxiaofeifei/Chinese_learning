import type { Line } from "./types.ts";
import { SOURCES } from "./listeningClips.ts";
import { soundKey } from "../shared/shadow.ts";

const t = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });
const say = (start: number, end: number, zh: string, en: string, vi: string) => ({ start, end, ...t(zh, en, vi) });

/** 原片按停顿或语义分句。保留重复和改口，不能把老师另写的说法当成原话。 */
const excerpts = [
  {
    id: "hotpot",
    title: t("好久没吃火锅了", "Hot pot at last", "Lâu lắm mới được ăn lẩu"),
    tip: t("两位重庆食客。听第一位说“哎呀”，再跟第二位数“一星期几次”。", "Two diners in Chongqing. Copy the first diner’s 哎呀, then the second diner’s weekly count.", "Hai thực khách ở Trùng Khánh. Bắt chước tiếng 哎呀 của người đầu, rồi nghe người sau nói mỗi tuần ăn mấy lần."),
    source: { author: "中国新闻网", title: "重庆部分火锅店恢复堂食 食客称感觉太棒了", commons: 90472715, youtube: "X5WqFaXnGeI", license: "CC BY 4.0" },
    lines: [
      say(63.85, 66.1, "一个多月、两个月没吃火锅，是非常的难受。", "Going a month or two without hot pot was really tough.", "Hơn một tháng, gần hai tháng không được ăn lẩu, khó chịu lắm."),
      say(66.1, 68.25, "今天终于可以尝到火锅的感觉。", "Today I finally get to enjoy hot pot again.", "Hôm nay cuối cùng cũng được ăn lẩu lại rồi."),
      say(68.25, 69.43, "哎呀，太棒了！", "Oh, it’s fantastic!", "Ôi, tuyệt quá!"),
      say(69.53, 73.29, "嗯，作为一个重庆人呢，嗯，以前哈，", "Well, as someone from Chongqing, I used to…", "Ừm, là người Trùng Khánh thì… hồi trước ấy mà,"),
      say(73.55, 77.87, "每一个星期最低都要吃两到三次火锅。", "I’d have hot pot at least two or three times a week.", "Tuần nào tôi cũng phải ăn lẩu ít nhất hai, ba lần."),
      say(78.18, 80.53, "现在一个月没吃火锅了。", "Now it’s been a month since I last had it.", "Giờ đã một tháng rồi tôi chưa ăn lẩu."),
      say(81.15, 86.67, "感觉现在吃了久、久违的火锅，", "It feels like having hot pot now after so, so long…", "Cảm giác được ăn lẩu sau bao… bao lâu chờ đợi ấy,"),
      say(86.77, 91.55, "确实对于我们重庆来说，是非常开心的一件事情。", "For us here in Chongqing, it really is a joy.", "đối với người Trùng Khánh chúng tôi, thật sự là một niềm vui lớn."),
    ],
  },
  {
    id: "shop",
    title: t("这家店，我来惯了", "My usual shop", "Cửa hàng quen của tôi"),
    tip: t("北京商场关店前的采访。跟着说“嘛”和“吧”，听尾音怎么落。", "A Beijing shop is closing. Copy how the shoppers end a phrase with 嘛 or 吧.", "Phỏng vấn trước khi một trung tâm thương mại ở Bắc Kinh đóng cửa. Hãy nói theo âm cuối 嘛 và 吧."),
    source: SOURCES.shop!,
    lines: [
      say(65.46, 68.53, "以前总来这个店嘛，就觉得顺脚儿了。", "I used to come here a lot. It’s second nature now.", "Trước đây tôi hay đến cửa hàng này, đi quen chân rồi."),
      say(68.73, 70.2, "一年得来两次吧。", "I’d come about twice a year, I’d say.", "Chắc mỗi năm cũng phải đến hai lần."),
      say(70.26, 72.06, "大概买了十多双。", "I bought a little over ten pairs, I think.", "Chắc tôi mua khoảng mười mấy đôi."),
      say(72.125, 76.335, "今天说是那个特价嘛，最后一天，所以又来的。", "I heard it was, you know, the last day of the sale, so I came back.", "Nghe nói hôm nay là ngày cuối của đợt giảm giá ấy mà, nên tôi lại đến."),
    ],
  },
  {
    id: "tofu",
    title: t("跟厨师做麻婆豆腐", "Mapo tofu with a chef", "Cùng đầu bếp làm đậu phụ Ma Bà"),
    tip: t("听厨师王刚说分量和步骤。先放慢听“适量”，再用原速跟一遍。", "Chef Wang Gang explains the prep. Slow down for 适量, then try at normal speed.", "Đầu bếp Vương Cương hướng dẫn sơ chế. Nghe chậm cụm 适量 rồi nói theo ở tốc độ thường."),
    source: { author: "美食作家王刚", title: "厨师长教你川菜麻婆豆腐的正宗做法", commons: 115925896, youtube: "RU-0vjjvSiI", license: "CC BY 3.0" },
    lines: [
      say(0.12, 1.81, "Hello，大家好，我是王刚。", "Hello everyone, I’m Wang Gang.", "Chào mọi người, tôi là Vương Cương."),
      say(1.81, 4.37, "今天我要教大家做麻婆豆腐的家常做法。", "Today I’ll show you how to make home-style mapo tofu.", "Hôm nay tôi sẽ hướng dẫn cách làm đậu phụ Ma Bà tại nhà."),
      say(4.37, 6.51, "首先我们选择嫩豆腐四百克。", "First, take 400 grams of soft tofu.", "Đầu tiên, dùng 400 gam đậu phụ non."),
      say(6.54, 10.1, "然后把豆腐切成一点二厘米左右的小正方形。", "Cut the tofu into small cubes about 1.2 centimeters across.", "Sau đó cắt đậu phụ thành những khối vuông nhỏ, cạnh khoảng 1,2 cm."),
      say(10.81, 13.56, "首先在豆腐碗中加入适量的盐。", "First, put some salt in the bowl of tofu.", "Trước tiên, cho một lượng muối vừa đủ vào bát đậu phụ."),
      say(13.87, 15.96, "碗中倒入九十度的开水。", "Pour in hot water at 90 degrees Celsius.", "Đổ nước đã đun sôi, còn nóng 90 độ C vào bát."),
      say(16.15, 18.37, "将豆腐浸泡五分钟备用。", "Leave the tofu to soak for five minutes.", "Ngâm đậu phụ năm phút rồi để sẵn."),
      say(18.59, 22.39, "豆腐用盐开水浸泡之后，可以有效去除豆腥味。", "Soaking tofu in hot salted water helps remove the raw bean smell.", "Ngâm đậu phụ trong nước muối nóng giúp khử mùi ngái của đậu."),
      say(22.41, 25.81, "去除腥味的同时，还能使豆腐更加的滑嫩。", "It also makes the tofu even silkier and more tender.", "Ngoài khử mùi, cách này còn giúp đậu phụ mềm mịn hơn."),
    ],
  },
  {
    id: "cuisine",
    title: t("一提中餐，你想到什么？", "What comes to mind when you hear “Chinese food”?", "Nhắc đến món Hoa, bạn nghĩ đến gì?"),
    tip: t("先模仿受访者列举时的停顿。“一种口味、一个菜品或者一种菜系”，再换成你自己的三个例子。", "Listen for the pauses between flavor, dish and cuisine. Copy the rhythm, then list three things of your own.", "Nghe chỗ ngắt khi kể lần lượt hương vị, món ăn và trường phái ẩm thực. Bắt chước nhịp đó rồi tự kể ba ví dụ."),
    source: { author: "中国新闻社", title: "专家：“中餐”申遗成功彰显整体性文化价值", commons: 204463436, youtube: "wZA6KoIK8xE", license: "CC BY 4.0" },
    lines: [
      say(42.19, 48.36, "因为以前中国老百姓讲到中餐，可能马上会想到一种口味、一个菜品或者一种菜系。", "In the past, when people in China talked about Chinese food, they might immediately think of a flavor, a dish or a regional cuisine.", "Trước đây, khi nhắc đến món Hoa, người dân Trung Quốc có thể nghĩ ngay đến một hương vị, một món ăn hoặc một trường phái ẩm thực."),
      say(48.39, 54.62, "但今天我们讲的中餐，是中国人关于烹饪和享用的知识和实践。", "But what we’re talking about today is what Chinese people know and do to cook and enjoy food.", "Nhưng ẩm thực Trung Hoa mà chúng ta nói tới hôm nay là những kiến thức và thực hành của người Trung Quốc về nấu nướng và thưởng thức món ăn."),
      say(54.63, 58.38, "呃，所以一下子把我们的知识维度就拓展开了。", "Um, so that broadens our understanding all at once.", "Ờ, như vậy là tầm hiểu biết của chúng ta bỗng được mở rộng."),
      say(58.42, 63.014, "呃，我们不只是看见，呃，某一个很具体的非遗项目，", "Um, what we see goes beyond, uh, one particular intangible heritage practice.", "Ờ, điều chúng ta thấy không chỉ là, ờ, một di sản văn hóa phi vật thể cụ thể,"),
      say(63.014, 69.24, "我们实际上看见了中国人关于餐饮和关于分享啊，这种社会维度上的价值。", "We’re actually seeing the social value in how Chinese people dine and share.", "mà thực sự còn thấy được giá trị xã hội trong cách người Trung Quốc ăn uống và chia sẻ với nhau."),
    ],
  },
  {
    id: "roujiamo",
    title: t("肉夹馍，香在哪儿？", "What makes roujiamo so good?", "Bánh kẹp thịt Tây An ngon ở đâu?"),
    tip: t("听西安师傅说“金圈儿、虎背、菊花心儿”，说的是馍上烤出来的花纹。跟读时抓住三处重音，换成你家乡的小吃试试。", "Listen for three strong beats as a maker in Xi’an describes the patterns baked into the bread. Try the rhythm with a snack from home.", "Nghe nghệ nhân Tây An nhấn ba nhịp khi tả hoa văn trên vỏ bánh nướng. Thử dùng nhịp ấy để tả món ăn quê bạn."),
    source: { author: "中国新闻社", title: "“西安肉夹馍”非遗传承人：愿“中国馍”漂洋过海、落地生根", commons: 143815884, youtube: "h__T0mgkWA4", license: "CC BY 3.0" },
    lines: [
      say(20.105, 26.165, "西安肉夹馍啊，是白吉馍与腊汁肉组合而成。", "Xi’an roujiamo is made with baiji flatbread and slow-braised pork.", "Bánh kẹp thịt Tây An gồm bánh mì dẹt bạch cát và thịt heo kho mềm."),
      say(26.17, 32.89, "白吉馍的这个感官，感官啊，就是金圈儿、虎背、菊花心儿。", "The look of baiji bread, well, it’s a golden ring, a tiger’s back and a chrysanthemum center.", "Nhìn bên ngoài, bánh bạch cát có viền vàng, vân lưng hổ và hình hoa cúc ở giữa."),
      say(33.03, 37.192, "呃，外酥里嫩，这是它的一个特点。", "Um, crisp outside and tender inside. That’s one of its hallmarks.", "Ừm, ngoài giòn trong mềm. Đó là một nét đặc trưng của bánh."),
      say(37.195, 38.56, "麦香味儿十足。", "It has a lovely, rich wheat aroma.", "Thơm nức mùi lúa mì."),
      say(38.62, 41.78, "腊汁肉呢，是香糯。", "As for the braised pork, it’s fragrant and meltingly soft.", "Còn thịt kho thì thơm, mềm dẻo."),
      say(41.91, 44.66, "这个，回味儿无穷，唇齿留香。", "Well, the flavor lingers. You can still taste it long after a bite.", "Ừm, dư vị cứ đọng mãi, hương thơm còn vương nơi đầu môi."),
    ],
  },
  {
    id: "team",
    title: t("这场比赛，有遗憾也有收获", "Looking back on the match", "Nhìn lại trận đấu"),
    tip: t("赛后怎么肯定队友？注意“我觉得”后面的停顿。", "How do you give teammates credit? Listen for pauses after 我觉得.", "Khen đồng đội sau trận đấu thế nào? Để ý chỗ ngắt sau 我觉得."),
    source: SOURCES.tableTennis!,
    lines: [
      say(36.22, 39.06, "但是从比分上，包括从最后的结果来说，", "But looking at the score and how it all turned out,", "Nhưng nếu nhìn vào tỉ số cũng như kết quả cuối cùng,"),
      say(39.06, 43.11, "我觉得我们团队今天发挥得都特、特别好。", "I think everyone on our team played really, really well today.", "tôi thấy hôm nay cả đội thi đấu rất, rất tốt."),
      say(43.403, 46.58, "在这次比赛当中，有遗憾也有收获。", "I have some regrets about this tournament, but I gained a lot too.", "Giải đấu lần này có điều đáng tiếc, nhưng tôi cũng học được nhiều điều."),
      say(46.58, 52.85, "嗯，我觉得最终还是要感谢自己身后的这样的一个强大的团队。", "Well, in the end, I really have to thank the incredible team behind me.", "Ừm, cuối cùng tôi vẫn muốn cảm ơn cả một tập thể vững mạnh luôn đứng sau mình."),
    ],
  },
  {
    id: "shot",
    title: t("那一球，我没犹豫", "I took the shot", "Cú ném không do dự"),
    tip: t("韩旭回忆投篮的瞬间。听“我、我”和“要、要”，模仿语气即可。", "Han Xu recalls a shot. Notice the repeated 我 and 要. Follow her rhythm.", "Hàn Húc kể lại một cú ném. Nghe cách cô lặp 我 và 要 rồi bắt chước nhịp nói."),
    source: SOURCES.basketball!,
    lines: [
      say(33.35, 37.385, "嗯，然后我记得当时有一个镜头，就是我投进了一个三分。", "Um, I remember this one moment when I hit a three-pointer.", "Ừm, tôi nhớ có một cảnh tôi ném thành công một quả ba điểm."),
      say(37.385, 42.78, "其实当队友传给我球的时候，我、我即将要出手那一瞬间，", "Actually, when my teammate passed me the ball, just as I, I was about to shoot,", "Thật ra lúc đồng đội chuyền bóng cho tôi, ngay khi tôi… tôi sắp ném bóng,"),
      say(42.78, 45.3, "我听到我右边好像还有人在喊我。", "I thought I heard someone else calling me on my right.", "tôi nghe hình như còn có người gọi mình bên phải."),
      say(45.3, 48.24, "就是她好像也空了，也可以投。", "I think she was open too, so she could shoot as well.", "Hình như cô ấy cũng không bị kèm, cũng có thể ném được."),
      say(48.36, 51.76, "但是我就是觉得，呃……", "But I just felt, uh…", "Nhưng lúc đó tôi chỉ thấy, ờ…"),
      say(51.83, 54.36, "当时我也没有想太多，我直接就出手了。", "I didn’t think too much about it. I just took the shot.", "Lúc đó tôi cũng chẳng nghĩ nhiều, cứ thế ném luôn."),
      say(54.48, 56.07, "然后，也进了。", "And it went in.", "Thế rồi bóng cũng vào rổ."),
      say(56.07, 59.48, "所以下来我总结就是，嗯，不要犹豫。", "So my takeaway afterwards was, um, don’t hesitate.", "Vậy nên sau đó tôi rút ra là, ừm, đừng do dự."),
      say(59.48, 61.64, "就是，还是要、要相信自己。", "You really have to, have to believe in yourself.", "Nói chung là vẫn phải, phải tin vào bản thân."),
    ],
  },
  {
    id: "cinema",
    title: t("心里那团火", "Keeping the fire alive", "Ngọn lửa trong lòng"),
    tip: t("张艺谋谈电影。这里的“一日游”指电影上映没多久就下线。", "Zhang Yimou on filmmaking. 一日游 describes a film with a very short theatrical run.", "Trương Nghệ Mưu nói về làm phim. Ở đây 一日游 chỉ phim vừa ra rạp đã phải ngừng chiếu."),
    source: SOURCES.director!,
    lines: [
      say(31.23, 34.32, "其实很多电影拍出来无人问津。", "The truth is, a lot of films get made and nobody takes any notice.", "Thật ra nhiều bộ phim làm xong chẳng ai đoái hoài."),
      say(34.94, 38.15, "一日游，连一日游都达不到。", "A day in theaters? Some don’t even get that.", "Chiếu một ngày ư? Có phim còn chẳng được một ngày."),
      say(38.53, 42.2, "很多年轻导演不断地遭受挫折。", "A lot of young directors face setback after setback.", "Nhiều đạo diễn trẻ liên tiếp gặp thất bại."),
      say(42.93, 46.42, "但是你看，他心中那团火不会熄灭。", "But you see, that fire inside them never goes out.", "Nhưng bạn thấy đấy, ngọn lửa trong lòng họ không bao giờ tắt."),
      say(47.74, 49.3, "这就是电影。", "That’s cinema.", "Điện ảnh là thế đấy."),
    ],
  },
];

export const passages = excerpts.map((p) => ({
  ...p, lines: p.lines.map((line, i) => ({ ...line, src: "/shadow/" + p.id + "-" + (i + 1) + ".mp3" })),
}));
export type Passage = (typeof passages)[number];
const recordings = new Map(passages.flatMap((p) => p.lines.map((line) => [soundKey(line.zh), { passage: p, line }] as const)));
export const matchVoice = (zh: string) => recordings.get(soundKey(zh));
