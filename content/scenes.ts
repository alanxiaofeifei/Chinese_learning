import { foodScenes } from "./foodScenes.ts";
import { listeningScenes } from "./listeningScenes.ts";
import { cultureScenes } from "./cultureScenes.ts";
import type { Line } from "./types.ts";

interface Spot {
  /** 原图上的位置，从左上角起算的百分比。 */
  x: number;
  y: number;
  question: Line;
  example: Line;
}

export interface Picture {
  caption: Line;
  spots: [Spot, Spot, Spot];
}

/** 仅在打开场景时加载。示例只是接话的一种方式，不计分。 */
export const SCENES: Readonly<Record<string, Picture>> = {
  ...cultureScenes,
  ...listeningScenes,
  ...foodScenes,
  "how-was-today": {
    caption: { zh: "夕阳照进客厅。她拎着一袋菜推开门，橘猫在脚边伸懒腰。", en: "In the evening light, she opens the door with a bag of groceries. A ginger cat stretches at her feet.", vi: "Nắng chiều chiếu vào phòng khách. Cô ấy xách túi rau mở cửa, chú mèo vàng vươn vai bên chân cô." },
    spots: [
      {
        x: 11, y: 43,
        question: { zh: "刚推开门，她最想说什么？", en: "What might she say as she opens the door?", vi: "Vừa mở cửa, cô ấy muốn nói gì nhất?" },
        example: { zh: "总算下班了！今天连水都没顾上喝。", en: "Off work at last! I barely had time for a drink of water today.", vi: "Cuối cùng cũng tan làm rồi! Hôm nay tôi bận đến mức chẳng kịp uống nước." },
      },
      {
        x: 63, y: 44,
        question: { zh: "手上这袋菜哪儿来的？编件路上的小事。", en: "Where did the groceries come from? Make up a little story about the trip home.", vi: "Túi rau này ở đâu ra? Hãy nghĩ ra một chuyện nhỏ trên đường về." },
        example: { zh: "路过菜市场，卖菜的阿姨多送了我一把葱。", en: "I stopped by the market. The lady at the stall threw in some spring onions.", vi: "Tôi ghé qua chợ, cô bán rau tặng thêm một bó hành lá." },
      },
      {
        x: 72, y: 72,
        question: { zh: "你来演这只猫。你等了她一天，想说什么？", en: "Be the cat. You've waited all day. What would you say?", vi: "Đóng vai chú mèo đã đợi cả ngày đi. Bạn muốn nói gì?" },
        example: { zh: "你可算回来了！我都快饿扁了。", en: "You're finally home! I'm starving.", vi: "Cuối cùng cũng về rồi! Tôi đói meo đây này." },
      },
    ],
  },
  "what-to-eat": {
    caption: { zh: "厨房里，一个人正翻炒蔬菜，另一个人端着小碗尝味道。", en: "One person stir-fries vegetables while the other takes a taste from a little bowl.", vi: "Trong bếp, một người đang xào rau, người kia cầm bát nhỏ nếm thử." },
    spots: [
      {
        x: 52, y: 70,
        question: { zh: "选一样食材，晚饭做什么？", en: "What's on the counter? Pick one thing and plan dinner.", vi: "Trên bàn có gì? Chọn một thứ để làm bữa tối nhé." },
        example: { zh: "有西红柿。家里要是有鸡蛋，就做西红柿炒鸡蛋吧。", en: "There are tomatoes. If we have eggs, let's stir-fry them with the tomatoes.", vi: "Có cà chua. Nếu nhà còn trứng thì làm trứng xào cà chua nhé." },
      },
      {
        x: 21, y: 67,
        question: { zh: "你来掌勺。先放什么，再放什么？", en: "You're the cook. What goes in first, and what comes next?", vi: "Bạn đứng bếp nhé. Cho gì vào trước, rồi đến gì?" },
        example: { zh: "先把蒜炒香，再下青菜，大火翻几下就行。", en: "Fry the garlic until fragrant. Add the greens and toss a few times over high heat.", vi: "Phi thơm tỏi trước, rồi cho rau vào đảo vài cái trên lửa lớn là được." },
      },
      {
        x: 71, y: 53,
        question: { zh: "对方问「咸淡怎么样？」你尝一口，怎么回？", en: "The cook asks if the seasoning is right. Take a bite and respond.", vi: "Người nấu hỏi đã vừa miệng chưa. Bạn nếm thử rồi trả lời thế nào?" },
        example: { zh: "味道有点儿淡，再加点儿鱼露。", en: "It's a little bland. Add a dash more fish sauce.", vi: "Hơi nhạt, cho thêm chút nước mắm đi." },
      },
    ],
  },
  "at-home": {
    caption: { zh: "一个人在水池边洗碗，另一个人抱着一篮衣服。两人笑着看向对方。", en: "One person washes dishes while the other holds a laundry basket. They smile at each other.", vi: "Một người đang rửa bát, người kia ôm giỏ quần áo. Cả hai nhìn nhau cười." },
    spots: [
      {
        x: 10, y: 69,
        question: { zh: "他手上在忙什么？还有什么没做完？", en: "What's he doing? What's left to do?", vi: "Anh ấy đang làm gì? Còn việc gì chưa xong?" },
        example: { zh: "他在洗碗呢，锅还没刷。", en: "He's doing the dishes. He still has to scrub the pan.", vi: "Anh ấy đang rửa bát, còn cái chảo chưa cọ." },
      },
      {
        x: 87, y: 77,
        question: { zh: "这篮衣服谁来晾？你们家怎么分工？", en: "Who'll hang up this laundry? How do you split chores at home?", vi: "Ai sẽ phơi giỏ đồ này? Nhà bạn chia việc thế nào?" },
        example: { zh: "我们家谁有空谁做。我洗碗，他就去晾衣服。", en: "Whoever's free does it. If I'm washing up, he hangs out the laundry.", vi: "Nhà tôi ai rảnh thì làm. Tôi rửa bát thì anh ấy đi phơi đồ." },
      },
      {
        x: 47, y: 27,
        question: { zh: "一个泡泡飘过来了。你想逗对方笑，怎么说？", en: "A soap bubble floats over. What could you say to make your partner laugh?", vi: "Một bong bóng xà phòng bay qua. Bạn nói gì để chọc người kia cười?" },
        example: { zh: "你看，连泡泡都跑去帮你晾衣服了！", en: "Look, even the bubble's gone over to help you with the laundry!", vi: "Nhìn kìa, đến bong bóng cũng bay sang giúp bạn phơi đồ!" },
      },
    ],
  },
  "shift-handover": {
    caption: { zh: "两位同事拿着一张勾过的清单交班。身后的设备上，有的亮红灯，有的亮绿灯。", en: "Two coworkers hand over a checklist. Red and green lights are visible on different machines behind them.", vi: "Hai đồng nghiệp đang giao ca với một bảng kiểm đã đánh dấu. Có máy sáng đèn đỏ, có máy sáng đèn xanh phía sau họ." },
    spots: [
      {
        x: 26, y: 67,
        question: { zh: "交班只有十秒钟。看着这张表，你先说哪一句？", en: "You have ten seconds for the handover. What's your first sentence?", vi: "Bạn chỉ có mười giây để giao ca. Nhìn bảng này, bạn nói câu nào trước?" },
        example: { zh: "总的来说挺正常的，就一个地方要注意。", en: "Overall, things are running normally. There's just one thing to watch.", vi: "Nhìn chung mọi thứ vẫn bình thường, chỉ có một điểm cần chú ý." },
      },
      {
        x: 10, y: 34,
        question: { zh: "那边亮着红灯。只说看得见的情况，你会怎么交代？", en: "There's a red light. What can you report based on what you see alone?", vi: "Đằng kia có đèn đỏ. Nếu chỉ nói điều nhìn thấy, bạn sẽ báo thế nào?" },
        example: { zh: "那台机器的红灯还亮着，原因我还没确认。", en: "That machine's red light is still on. I haven't confirmed why yet.", vi: "Đèn đỏ trên máy kia vẫn sáng, tôi chưa xác nhận được nguyên nhân." },
      },
      {
        x: 45, y: 77,
        question: { zh: "你来接班。对方要走了，你还得问清什么？", en: "You're taking over. What do you need to ask before your colleague leaves?", vi: "Bạn nhận ca. Trước khi đồng nghiệp về, bạn cần hỏi rõ điều gì?" },
        example: { zh: "这事已经跟谁说过了？等会儿我找谁跟进？", en: "Who's been told? Who should I follow up with later?", vi: "Việc này đã báo cho ai rồi? Lát nữa tôi liên hệ ai để theo dõi tiếp?" },
      },
    ],
  },
  "boss-line-tour": {
    caption: { zh: "客户站在车间门口，接待员拿着蓝色工作服。旁边架子上摆着衣服和鞋。", en: "A visitor stands at the workshop entrance. The host holds blue workwear beside a rack of clothes and shoes.", vi: "Khách đứng ở cửa xưởng. Người đón khách cầm bộ đồ bảo hộ màu xanh bên cạnh giá quần áo và giày." },
    spots: [
      {
        x: 20, y: 61,
        question: { zh: "客户刚到，还有点儿喘。你先怎么招呼？", en: "Your visitor just arrived and looks out of breath. How do you greet them?", vi: "Khách vừa tới, trông hơi hụt hơi. Bạn chào đón thế nào?" },
        example: { zh: "一路辛苦了，先喝口水再进去吧。", en: "You've had a long journey. Have some water before we go in.", vi: "Anh/chị đi đường vất vả rồi, mời anh/chị uống chút nước rồi mình vào nhé." },
      },
      {
        x: 79, y: 75,
        question: { zh: "你手里拿着什么？怎么客气地请客户换上？", en: "What are you holding? How do you politely ask the visitor to put it on?", vi: "Bạn đang cầm gì? Bạn lịch sự mời khách thay đồ thế nào?" },
        example: { zh: "麻烦您换一下防静电服和鞋套。", en: "Could you please put on an anti-static suit and shoe covers?", vi: "Phiền anh/chị thay bộ đồ chống tĩnh điện và mang bao giày ạ." },
      },
      {
        x: 44, y: 43,
        question: { zh: "客户指着玻璃门后面问「先看哪儿？」你来带路。", en: "The visitor points through the glass and asks where to start. Lead the way.", vi: "Khách chỉ qua cửa kính và hỏi xem chỗ nào trước. Mời bạn dẫn đường." },
        example: { zh: "这边请。我带您从头走一遍，先看看来料怎么检查。", en: "This way, please. I'll take you through it from the start, beginning with incoming inspection.", vi: "Mời anh/chị đi lối này. Tôi sẽ dẫn anh/chị xem từ đầu, trước tiên là khâu kiểm tra nguyên liệu đầu vào." },
      },
    ],
  },
  "weekend": {
    caption: { zh: "傍晚，两个人沿河骑车。车筐里放着面包和水果，远处有座红桥。", en: "Two people cycle along the river at dusk. There's bread and fruit in the basket and a red bridge in the distance.", vi: "Hai người đạp xe ven sông lúc chiều tà. Trong giỏ có bánh mì và trái cây, phía xa là một cây cầu đỏ." },
    spots: [
      {
        x: 34, y: 67,
        question: { zh: "周五下班了，怎么约同事周末来骑车？", en: "It's Friday evening. How would you invite a coworker for a weekend bike ride?", vi: "Tan làm chiều thứ Sáu rồi. Bạn rủ đồng nghiệp cuối tuần đi đạp xe thế nào?" },
        example: { zh: "听说河边新修了条骑行道，要不咱们一起去？", en: "I hear there's a new bike path by the river. Want to go together?", vi: "Nghe nói ven sông có đường xe đạp mới, hay mình cùng đi nhé?" },
      },
      {
        x: 74, y: 81,
        question: { zh: "看车筐里的东西，猜猜他们骑累了打算干什么。", en: "Look in the basket. What might they do when they get tired of riding?", vi: "Nhìn giỏ xe xem, bạn đoán khi đạp xe mệt rồi họ định làm gì?" },
        example: { zh: "他们可能想找块草地，坐下来吃点儿东西。", en: "They might find a patch of grass and sit down for a bite.", vi: "Chắc họ định tìm một bãi cỏ rồi ngồi xuống ăn chút gì đó." },
      },
      {
        x: 87, y: 22,
        question: { zh: "朋友说「桥头见」。你怕找不到她，怎么约得更清楚？", en: "A friend says “Meet by the bridge.” How can you make the plan more specific?", vi: "Bạn hẹn gặp ở đầu cầu. Sợ không tìm thấy bạn ấy, bạn hỏi cụ thể hơn thế nào?" },
        example: { zh: "是红桥靠公园这一头吧？那咱们周六五点见。", en: "You mean the park end of the red bridge, right? See you there at five on Saturday.", vi: "Đầu cầu đỏ phía công viên đúng không? Vậy thứ Bảy năm giờ gặp nhé." },
      },
    ],
  },
  "wechat-tone": {
    caption: { zh: "她坐在街边，手里拿着手机。桌上有一杯冰咖啡和一小瓶红花。", en: "She sits by the street, phone in hand. An iced coffee and a vase of red flowers sit on the table.", vi: "Cô ấy ngồi bên đường, tay cầm điện thoại. Trên bàn có ly cà phê đá và lọ hoa đỏ nhỏ." },
    spots: [
      {
        x: 38, y: 61,
        question: { zh: "手机上有条半小时前的消息。你刚看见，怎么开头？", en: "You've just seen a message from half an hour ago. How do you start your reply?", vi: "Bạn vừa thấy tin nhắn gửi từ nửa tiếng trước. Bạn mở đầu câu trả lời thế nào?" },
        example: { zh: "刚看到，不好意思啊。你还在附近吗？", en: "Sorry, I just saw this. Are you still nearby?", vi: "Xin lỗi nhé, giờ tôi mới thấy. Bạn vẫn ở gần đây à?" },
      },
      {
        x: 85, y: 34,
        question: { zh: "朋友发来「堵车，晚点到」。只回一个「哦」怎么样？换个说法。", en: "Your friend is late because of traffic. How would a bare “Oh” sound? Try another reply.", vi: "Bạn nhắn là đến muộn vì kẹt xe. Chỉ trả lời “ừ” nghe thế nào? Thử cách khác nhé." },
        example: { zh: "没事儿，不急哈，路上慢点儿。", en: "No worries, take your time. Get here safely.", vi: "Không sao, đừng vội nhé, cứ đi từ từ thôi." },
      },
      {
        x: 69, y: 83,
        question: { zh: "你想顺便帮她点喝的。发条短消息，随意一点儿。", en: "You want to order her a drink too. Send a short, casual text.", vi: "Bạn muốn gọi đồ uống luôn cho bạn ấy. Nhắn một câu ngắn, thân mật nhé." },
        example: { zh: "我点了冰咖啡，给你也来一杯不？", en: "I got an iced coffee. Want one too?", vi: "Tôi gọi cà phê đá rồi, gọi luôn cho bạn một ly nhé?" },
      },
    ],
  },
  "small-talk": {
    caption: { zh: "电梯门开着。女同事手上的伞还在滴水，男同事背着包，外面正在下雨。", en: "The lift doors are open. One colleague holds a dripping umbrella, the other carries a bag. It's raining outside.", vi: "Cửa thang máy đang mở. Một đồng nghiệp cầm ô còn nhỏ nước, người kia đeo túi. Bên ngoài trời đang mưa." },
    spots: [
      {
        x: 31, y: 69,
        question: { zh: "对方的伞还滴着水。你怎么自然地开个头？", en: "Their umbrella's still dripping. How would you start a conversation?", vi: "Ô của đồng nghiệp còn nhỏ nước. Bạn bắt chuyện thế nào cho tự nhiên?" },
        example: { zh: "外头雨这么大啊？我出门的时候还出太阳呢。", en: "Is it raining that hard out there? It was sunny when I left home.", vi: "Ngoài kia mưa to thế à? Lúc tôi ra khỏi nhà trời còn nắng mà." },
      },
      {
        x: 84, y: 62,
        question: { zh: "同事说「今天路上真堵」。你接一句，再问一句。", en: "A coworker says “Traffic was awful today.” Respond and ask a follow-up.", vi: "Đồng nghiệp bảo hôm nay tắc đường quá. Bạn đáp lại rồi hỏi thêm một câu nhé." },
        example: { zh: "可不是嘛！你今天过来花了多久？", en: "It really was! How long did it take you to get here?", vi: "Đúng thế! Hôm nay bạn đến đây mất bao lâu?" },
      },
      {
        x: 13, y: 39,
        question: { zh: "电梯到了，你得先下。怎么结束这段闲聊？", en: "The lift's at your floor. How do you end the chat?", vi: "Thang máy đến tầng của bạn rồi. Bạn kết thúc cuộc trò chuyện thế nào?" },
        example: { zh: "我到了，那你忙，我先过去了。", en: "This is my floor. I'll let you get on. See you around!", vi: "Đến tầng của tôi rồi. Bạn làm việc nhé, tôi đi trước đây." },
      },
    ],
  },
  "describe-defect": {
    caption: { zh: "戴蓝色手套的人举起一块电路板，板子右上角有缺口。桌上还有一盘电路板。", en: "A blue-gloved hand holds a circuit board with a chip in its top right corner. More boards sit in a tray.", vi: "Một bàn tay đeo găng xanh cầm bo mạch bị sứt ở góc trên bên phải. Trên bàn còn một khay bo mạch." },
    spots: [
      {
        x: 81, y: 33,
        question: { zh: "别用手指。你怎么说，才能让对方找到缺口？", en: "Without pointing, how would you help someone find the chip?", vi: "Không dùng tay chỉ, bạn mô tả thế nào để người kia tìm thấy chỗ sứt?" },
        example: { zh: "把正面对着自己看，右上角缺了一小块。", en: "With the front facing you, there's a small chip in the top right corner.", vi: "Nhìn từ mặt trước, góc trên bên phải bị sứt một miếng nhỏ." },
      },
      {
        x: 36, y: 17,
        question: { zh: "看完放大镜，同事问「还能用吗？」哪些事还说不准？", en: "After looking through the magnifier, a colleague asks if it still works. What's uncertain?", vi: "Xem qua kính lúp xong, đồng nghiệp hỏi còn dùng được không. Điều gì vẫn chưa thể kết luận?" },
        example: { zh: "现在只看到外观有损伤，功能还得测一下才知道。", en: "We can only see surface damage so far. We'll need a test to know if it works.", vi: "Giờ mới thấy hư hỏng bên ngoài, phải kiểm tra chức năng mới biết được." },
      },
      {
        x: 85, y: 77,
        question: { zh: "旁边还有一盘。只看了手上这块，你怎么回答「其他的呢」？", en: "There's a whole tray left. You've only looked at this one. How do you answer “What about the rest?”", vi: "Bên cạnh còn cả khay. Bạn mới xem một bo này, vậy trả lời sao khi được hỏi về những bo khác?" },
        example: { zh: "这块有缺口，剩下的还没查完，等查完我再告诉你。", en: "This one's chipped. I'll let you know once I've checked the others.", vi: "Bo này bị sứt, những bo còn lại chưa kiểm tra xong. Xong rồi tôi báo bạn." },
      },
    ],
  },
  "boss-client-complaint": {
    caption: { zh: "客户指着桌上有裂纹的样品。对面的同事正做笔记，旁边放着一盘相似的样品。", en: "A customer points to a cracked sample. The person opposite is taking notes beside a tray of similar samples.", vi: "Khách hàng chỉ vào mẫu có vết nứt. Đồng nghiệp ngồi đối diện đang ghi chép, bên cạnh là khay mẫu tương tự." },
    spots: [
      {
        x: 24, y: 83,
        question: { zh: "客户指着裂纹问「这怎么回事？」你先怎么接？", en: "The customer points to the crack and asks what happened. How do you respond first?", vi: "Khách chỉ vết nứt và hỏi chuyện gì đã xảy ra. Bạn mở lời thế nào?" },
        example: { zh: "您说的是这道裂纹吧？给您添麻烦了，我马上核实。", en: "You mean this crack here? I'm sorry for the trouble. I'll check right away.", vi: "Anh/chị đang nói đến vết nứt này phải không ạ? Xin lỗi vì đã gây phiền cho anh/chị, tôi sẽ kiểm tra ngay." },
      },
      {
        x: 89, y: 85,
        question: { zh: "客户追问「那一盘也这样吗？」你还没检查，怎么说？", en: "The customer asks if the whole tray is like this. You haven't checked it. What do you say?", vi: "Khách hỏi cả khay có bị như vậy không. Bạn chưa kiểm tra thì nói sao?" },
        example: { zh: "这盘我还没逐个看过。我先把它单独放好，再一一检查。", en: "I haven't checked each item yet. I'll set the tray aside and go through them one by one.", vi: "Tôi chưa xem từng cái trong khay này. Tôi sẽ để riêng khay ra rồi kiểm tra lần lượt." },
      },
      {
        x: 53, y: 64,
        question: { zh: "把答应客户的下一步记下来，再当面复述一遍。", en: "Note the next step you've promised, then say it back to the customer.", vi: "Ghi lại bước tiếp theo bạn đã hứa rồi nhắc lại với khách." },
        example: { zh: "我先查这盘，今天下班之前给您一个初步答复。", en: "I'll check this tray first and get back to you with an initial update before the end of the day.", vi: "Tôi sẽ kiểm tra khay này trước và phản hồi sơ bộ cho anh/chị trước khi tan làm hôm nay." },
      },
    ],
  },
  "online-shopping": {
    caption: { zh: "他打开快递箱，举起一只红鞋，箱里却是只小蓝鞋。一只猫也凑过来看。", en: "He opens a parcel and holds up a red shoe. There's a tiny blue shoe in the box. A cat peers in too.", vi: "Anh ấy mở thùng hàng, giơ một chiếc giày đỏ lên. Trong thùng lại có chiếc giày xanh bé xíu. Mèo cũng ghé vào xem." },
    spots: [
      {
        x: 24, y: 31,
        question: { zh: "先别说颜色。看他的表情，猜猜他在想什么。", en: "Don't mention the colours yet. What might he be thinking, judging from his face?", vi: "Khoan nói đến màu sắc. Nhìn vẻ mặt anh ấy, bạn đoán anh ấy nghĩ gì?" },
        example: { zh: "我明明买的是一双鞋，怎么会这样？", en: "I'm sure I ordered a pair. How did this happen?", vi: "Rõ ràng tôi đặt một đôi giày mà, sao lại thế này?" },
      },
      {
        x: 48, y: 86,
        question: { zh: "把箱里这只跟手上那只比一比。给客服发一句话。", en: "Compare the shoe in the box with the one in his hand. Write one sentence to customer service.", vi: "So sánh chiếc trong thùng với chiếc trên tay. Nhắn một câu cho bên chăm sóc khách hàng." },
        example: { zh: "我收到的两只鞋一红一蓝，连大小都不一样，能换一双吗？", en: "I got one red shoe and one blue one, and they're different sizes too. Can I exchange them for a pair?", vi: "Tôi nhận được một chiếc đỏ, một chiếc xanh, kích cỡ cũng khác nhau. Tôi đổi lấy một đôi được không?" },
      },
      {
        x: 87, y: 36,
        question: { zh: "猫盯着小蓝鞋。卖家说「送给猫吧」，你怎么回？", en: "The cat's eyeing the blue shoe. The seller says “Give it to the cat.” How do you reply?", vi: "Mèo đang nhìn chiếc giày xanh. Người bán bảo “Tặng cho mèo đi”. Bạn đáp sao?" },
        example: { zh: "它可有四只脚呢！咱们还是说说怎么退货吧。", en: "But it's got four paws! Let's talk about how I can return these.", vi: "Nó có tận bốn chân cơ! Thôi mình bàn cách trả hàng nhé." },
      },
    ],
  },
  "kids-school": {
    caption: { zh: "孩子拿着铅笔对着本子发呆，大人坐在旁边。桌角放着一部手机。", en: "A child with a pencil stares at a notebook. An adult sits nearby, and there's a phone at the edge of the desk.", vi: "Một em nhỏ cầm bút chì, ngẩn người nhìn cuốn vở. Người lớn ngồi cạnh, ở góc bàn có điện thoại." },
    spots: [
      {
        x: 47, y: 84,
        question: { zh: "本子还空着。你是孩子，怎么说出自己卡在哪儿？", en: "The page is blank. As the child, explain where you're stuck.", vi: "Trang vở vẫn trắng. Đóng vai em nhỏ và nói xem em đang bí chỗ nào." },
        example: { zh: "我知道想写什么，就是不知道第一句怎么开头。", en: "I know what I want to write. I just don't know how to start the first sentence.", vi: "Con biết mình muốn viết gì, chỉ là chưa biết mở đầu câu đầu tiên thế nào." },
      },
      {
        x: 27, y: 62,
        question: { zh: "换你坐在旁边。怎么帮他，又不替他写？", en: "Now you're sitting beside him. How can you help without writing it for him?", vi: "Giờ bạn ngồi bên cạnh. Làm sao giúp con mà không viết hộ?" },
        example: { zh: "先跟我讲讲今天最好玩的一件事，怎么说就怎么写。", en: "Tell me the most fun thing that happened today. Write it just the way you say it.", vi: "Kể cho mẹ chuyện vui nhất hôm nay đi, con nói sao thì viết vậy." },
      },
      {
        x: 78, y: 80,
        question: { zh: "手机就在旁边。写作业时该不该收起来？说个理由。", en: "The phone's within reach. Should it be put away during homework? Give a reason.", vi: "Điện thoại ngay bên cạnh. Có nên cất đi khi làm bài không? Nêu một lý do nhé." },
        example: { zh: "我觉得先收起来好，消息一响，他就想看。", en: "I'd put it away for now. Every time a message pings, he wants to look.", vi: "Tôi nghĩ nên cất đi trước, cứ nghe tiếng báo tin nhắn là cháu lại muốn xem." },
      },
    ],
  },
  "see-a-doctor": {
    caption: { zh: "一位裹着围巾的女士用纸巾捂住鼻子，医生拿着记录板在听她说话。", en: "A woman in a scarf holds a tissue to her nose. A doctor with a clipboard listens.", vi: "Một phụ nữ quàng khăn, dùng khăn giấy che mũi. Bác sĩ cầm bảng ghi chép lắng nghe." },
    spots: [
      {
        x: 23, y: 56,
        question: { zh: "你是来看病的人。医生问「哪儿不舒服？」怎么回答？", en: "You're the patient. The doctor asks what's bothering you. What do you say?", vi: "Bạn là người đến khám. Bác sĩ hỏi bạn khó chịu ở đâu, bạn trả lời sao?" },
        example: { zh: "我从昨天晚上开始流鼻涕，今天嗓子也疼了。", en: "My nose started running last night, and today my throat hurts too.", vi: "Từ tối qua tôi bắt đầu sổ mũi, hôm nay còn đau họng nữa." },
      },
      {
        x: 61, y: 77,
        question: { zh: "医生准备记下来。你怎么把昨晚和今天的情况说清楚？", en: "The doctor is taking notes. Explain what changed between last night and today.", vi: "Bác sĩ đang ghi chép. Bạn nói rõ tình trạng tối qua và hôm nay khác nhau thế nào?" },
        example: { zh: "昨晚还只是有点儿累，今天一说话嗓子就疼。", en: "Last night I just felt a bit tired. Today my throat hurts whenever I speak.", vi: "Tối qua tôi chỉ hơi mệt, hôm nay cứ nói là đau họng." },
      },
      {
        x: 90, y: 74,
        question: { zh: "纸巾快用完了，你想再要一张，怎么开口？", en: "You're running out of tissues. How would you ask for one more?", vi: "Sắp hết khăn giấy rồi. Bạn xin thêm một tờ thế nào?" },
        example: { zh: "不好意思，能再给我一张纸巾吗？谢谢。", en: "Excuse me, could I have another tissue? Thank you.", vi: "Xin lỗi, cho tôi xin thêm một tờ khăn giấy được không ạ? Cảm ơn." },
      },
    ],
  },
  "disagree-in-meeting": {
    caption: { zh: "会议桌上有纸箱和图表。一位同事举起手，另外两个人转头看她。", en: "A parcel and charts lie on the meeting table. A colleague raises her hand and the other two turn to her.", vi: "Trên bàn họp có thùng hàng và biểu đồ. Một đồng nghiệp giơ tay, hai người kia quay sang nhìn." },
    spots: [
      {
        x: 71, y: 17,
        question: { zh: "大家正准备散会，你还有个担心。怎么插一句？", en: "The meeting's about to end, but you have a concern. How do you speak up?", vi: "Cuộc họp sắp kết thúc nhưng bạn vẫn còn băn khoăn. Bạn xin nói thêm thế nào?" },
        example: { zh: "不好意思，我再补一句。出货这事儿，我还有点担心。", en: "Sorry, just one more thing. I have a concern about the shipment.", vi: "Xin lỗi, cho tôi bổ sung một ý. Tôi vẫn còn băn khoăn về việc xuất hàng." },
      },
      {
        x: 56, y: 74,
        question: { zh: "同事说「先把这箱发出去吧」。你不同意，怎么说理由？", en: "A colleague says “Let's just ship this box.” Explain why you disagree.", vi: "Đồng nghiệp bảo cứ gửi thùng này đi trước. Bạn không đồng ý, giải thích thế nào?" },
        example: { zh: "我理解大家着急，不过这箱还没检查完，退回来更耽误时间。", en: "I know we're in a hurry, but inspection isn't finished. A return would cost even more time.", vi: "Tôi hiểu mọi người đang gấp, nhưng thùng này chưa kiểm tra xong, nếu bị trả lại thì còn mất thời gian hơn." },
      },
      {
        x: 28, y: 29,
        question: { zh: "看一眼日历。怎么提一个既不耽误客户、又能检查完的办法？", en: "Look at the calendar. Suggest a way to finish checking without holding up the customer.", vi: "Nhìn lịch rồi đề xuất cách kiểm tra xong mà không làm khách phải chờ nhé." },
        example: { zh: "能不能先发已经检查好的，剩下的明早再发？", en: "Could we ship what's already been checked and send the rest tomorrow morning?", vi: "Mình gửi trước phần đã kiểm tra xong, phần còn lại sáng mai gửi được không?" },
      },
    ],
  },
  "boss-audit": {
    caption: { zh: "两人在车间翻看记录夹。一位同事指着表格上的勾，桌上摆着两盘零件。", en: "Two people look through a binder in a workshop. One points to ticks on a form. Two trays of parts sit on the bench.", vi: "Hai người đang xem tập hồ sơ trong xưởng. Một người chỉ các dấu tích trên bảng, trên bàn có hai khay linh kiện." },
    spots: [
      {
        x: 52, y: 63,
        question: { zh: "客户问「怎么知道检查过了？」你指给他看。", en: "The visitor asks how you know the checks were done. Show them.", vi: "Khách hỏi làm sao biết đã kiểm tra rồi. Bạn chỉ cho khách xem nhé." },
        example: { zh: "您看，这一栏是检查项目，旁边是对应的记录。", en: "Here are the inspection items, with the corresponding records next to them.", vi: "Anh/chị xem, cột này là các mục kiểm tra, bên cạnh là ghi chép tương ứng." },
      },
      {
        x: 21, y: 60,
        question: { zh: "客户想看上次的记录，你一时找不到。怎么接？", en: "The visitor wants the previous record and you can't find it right away. What do you say?", vi: "Khách muốn xem hồ sơ lần trước nhưng bạn chưa tìm thấy ngay. Bạn trả lời sao?" },
        example: { zh: "这本里我还没找到，您稍等，我请负责的同事帮忙查一下。", en: "I haven't found it in this folder yet. Give me a moment to ask the colleague responsible.", vi: "Tôi chưa tìm thấy trong tập này. Anh/chị chờ một chút để tôi nhờ đồng nghiệp phụ trách kiểm tra nhé." },
      },
      {
        x: 85, y: 73,
        question: { zh: "客户问「蓝色这盘检查完了吗？」光凭颜色能下结论吗？", en: "The visitor asks whether the blue tray has been checked. Is the colour enough to tell?", vi: "Khách hỏi khay xanh đã kiểm tra xong chưa. Chỉ dựa vào màu khay thì kết luận được không?" },
        example: { zh: "光看颜色还不能确定，我先对一下这盘的记录。", en: "I can't tell from the colour alone. Let me check the record for this tray.", vi: "Chỉ nhìn màu thì chưa thể xác nhận. Để tôi đối chiếu hồ sơ của khay này trước." },
      },
    ],
  },
  "festivals": {
    caption: { zh: "院子里挂着红灯笼。两个人边聊边用叶子包方粽。", en: "Under red lanterns in the courtyard, two people chat as they wrap square rice cakes in leaves.", vi: "Dưới những chiếc đèn lồng đỏ ngoài sân, hai người vừa trò chuyện vừa gói bánh chưng." },
    spots: [
      {
        x: 52, y: 18,
        question: { zh: "看这院子，哪儿最有年味？", en: "What in this courtyard feels most like New Year to you?", vi: "Nhìn sân này, chỗ nào có không khí Tết nhất?" },
        example: { zh: "门口的灯笼一挂上，年味就来了。", en: "It feels like New Year as soon as the lanterns go up by the door.", vi: "Cứ treo đèn lồng trước cửa là thấy Tết về rồi." },
      },
      {
        x: 24, y: 75,
        question: { zh: "第一次包方粽，卡在哪一步了？", en: "It's your first time making square rice cakes. Where are you stuck?", vi: "Lần đầu gói bánh chưng, bạn thấy khó ở bước nào?" },
        example: { zh: "我一松手，叶子就开了。你帮我捆一下吧。", en: "The leaves spring open when I let go. Can you tie it for me?", vi: "Tôi vừa buông tay là lá bung ra. Bạn buộc giúp tôi với." },
      },
      {
        x: 73, y: 78,
        question: { zh: "拿到红包，你想回一句什么吉祥话？", en: "What wish would you offer when you get a red envelope?", vi: "Nhận lì xì rồi, bạn muốn chúc câu gì?" },
        example: { zh: "谢谢！祝您新的一年身体好，天天开心！", en: "Thank you! I wish you good health and joy every day in the new year!", vi: "Cảm ơn bà! Chúc bà năm mới mạnh khỏe, ngày nào cũng vui vẻ!" },
      },
    ],
  },
  "polite-words": {
    caption: { zh: "咖啡馆门口，两个人挥手道别。桌上还摆着两个杯子。", en: "Two friends wave goodbye outside a café. Two cups are still on the table.", vi: "Hai người vẫy tay chào tạm biệt trước quán cà phê. Trên bàn vẫn còn hai cái tách." },
    spots: [
      {
        x: 27, y: 59,
        question: { zh: "你站在门口送客，怎么约下次见面？", en: "You're seeing your guest out. How would you suggest meeting again?", vi: "Bạn đứng ở cửa tiễn khách. Bạn hẹn lần sau gặp lại thế nào?" },
        example: { zh: "改天有空一起坐坐，下回我请。", en: "Let's get together again sometime. It's on me next time.", vi: "Hôm nào rảnh mình lại gặp nhau nhé, lần sau để tôi mời." },
      },
      {
        x: 49, y: 69,
        question: { zh: "这杯咖啡朋友已经付了，你怎么说？", en: "Your friend already paid for the coffee. How do you respond?", vi: "Bạn của bạn đã trả tiền cà phê rồi. Bạn nói gì?" },
        example: { zh: "你也太客气了吧！说好我请的。", en: "You're too kind! I said it was my treat.", vi: "Bạn khách sáo quá! Đã bảo để tôi mời mà." },
      },
      {
        x: 87, y: 76,
        question: { zh: "朋友想骑车送你一段，怎么婉拒？", en: "Your friend offers you a ride on the bike. How do you politely decline?", vi: "Bạn của bạn muốn đèo bạn một đoạn. Bạn từ chối khéo thế nào?" },
        example: { zh: "不用送了，我走两步就到。", en: "No need to see me home. It's just a short walk.", vi: "Không cần đưa tôi về đâu, đi bộ mấy bước là tới." },
      },
    ],
  },
  "embarrassing-story": {
    caption: { zh: "一杯饮料翻了，溅了男生一身。旁边的朋友笑着递来纸巾。", en: "A drink tips over and splashes all over a man. His friend laughs and hands him a tissue.", vi: "Một cốc nước bị đổ, bắn tung tóe lên người anh chàng. Người bạn bên cạnh vừa cười vừa đưa khăn giấy." },
    spots: [
      {
        x: 17, y: 62,
        question: { zh: "从这杯饮料说起，怎么吊大家的胃口？", en: "Start with the drink. How would you get everyone curious about what happened?", vi: "Bắt đầu với cốc nước này, bạn kể sao cho mọi người tò mò?" },
        example: { zh: "我刚说今天这件白衬衫真好看，你猜怎么着？", en: "I'd just said how nice my white shirt looked. Guess what happened next?", vi: "Tôi vừa khen cái áo sơ mi trắng hôm nay đẹp lắm. Bạn đoán xem chuyện gì xảy ra?" },
      },
      {
        x: 34, y: 46,
        question: { zh: "低头一看这件衬衫，你当时什么反应？", en: "You look down at your shirt. How do you react?", vi: "Cúi xuống nhìn áo, lúc đó bạn phản ứng thế nào?" },
        example: { zh: "我当时脸都红了，下午还得穿这身去开会呢！", en: "I went bright red. I still had to wear it to a meeting that afternoon!", vi: "Lúc ấy tôi đỏ cả mặt, chiều còn phải mặc bộ này đi họp nữa chứ!" },
      },
      {
        x: 55, y: 48,
        question: { zh: "接过纸巾，开个玩笑给自己解围。", en: "Take the tissue and make a joke to break the tension.", vi: "Nhận khăn giấy rồi nói đùa một câu cho đỡ ngượng đi." },
        example: { zh: "谢了，白衬衫变花衬衫了，还挺别致。", en: "Thanks. Now my white shirt has a pattern. Quite stylish, actually.", vi: "Cảm ơn nhé, áo trắng thành áo hoa rồi. Trông cũng lạ mắt đấy." },
      },
    ],
  },
  "write-to-client": {
    caption: { zh: "傍晚，她正在电脑上写消息。手边摊着笔记本，旁边立着台历。", en: "At dusk, she's typing a message, with a notebook open and a desk calendar nearby.", vi: "Lúc chiều tối, cô ấy đang soạn tin nhắn trên máy tính. Bên cạnh là cuốn sổ mở sẵn và tờ lịch bàn." },
    spots: [
      {
        x: 68, y: 43,
        question: { zh: "报告已经附上了，正文第一句怎么写？", en: "You've attached the report. How would you start the message?", vi: "Đã đính kèm báo cáo rồi, bạn mở đầu tin nhắn thế nào?" },
        example: { zh: "您好，附件是本周的检验报告，请查收。", en: "Hello, please find this week's inspection report attached.", vi: "Chào anh, tôi gửi kèm báo cáo kiểm tra tuần này, nhờ anh xem giúp." },
      },
      {
        x: 72, y: 80,
        question: { zh: "笔记上还有一项没查清，怎么交代进展？", en: "One item in your notes is still open. How would you give a progress update?", vi: "Trong sổ còn một mục chưa rõ. Bạn báo tiến độ thế nào?" },
        example: { zh: "原因还在查，有消息我马上跟您说。", en: "We're still looking into the cause. I'll let you know as soon as I hear more.", vi: "Chúng tôi vẫn đang tìm nguyên nhân. Có thông tin tôi sẽ báo anh ngay." },
      },
      {
        x: 87, y: 30,
        question: { zh: "看一眼台历，怎么跟客户约个回复时间？", en: "Look at the calendar. How would you agree on a time to reply?", vi: "Nhìn lịch bàn, bạn hẹn thời gian phản hồi với khách thế nào?" },
        example: { zh: "明天下午三点前给您回复，您看行吗？", en: "Would it work if I got back to you by three tomorrow afternoon?", vi: "Tôi phản hồi trước ba giờ chiều mai, anh thấy vậy được không?" },
      },
    ],
  },
  "boss-client-dinner": {
    caption: { zh: "三个人围坐在餐桌旁。一位女士端上春卷，桌上还有茶和几道热菜。", en: "Three people sit around a table. A woman serves spring rolls alongside tea and hot dishes.", vi: "Ba người ngồi quanh bàn ăn. Một người bưng đĩa gỏi cuốn, trên bàn còn có trà và vài món nóng." },
    spots: [
      {
        x: 26, y: 58,
        question: { zh: "你端着这盘春卷，怎么招呼客人尝尝？", en: "You're holding the spring rolls. How do you offer one to your guest?", vi: "Bạn đang bưng đĩa gỏi cuốn. Bạn mời khách nếm thử thế nào?" },
        example: { zh: "这是我们这儿的特色，您一定得尝尝。", en: "This is a local specialty. You've got to try it.", vi: "Đây là đặc sản ở chỗ chúng tôi, anh nhất định phải thử nhé." },
      },
      {
        x: 66, y: 83,
        question: { zh: "这锅菜有点辣。动筷子前先问客人什么？", en: "This dish is a bit spicy. What do you ask before you dig in?", vi: "Món trong nồi này hơi cay. Trước khi ăn bạn hỏi khách điều gì?" },
        example: { zh: "您吃得了辣吗？要不再点个清淡点的？", en: "Can you handle spicy food? Shall we order something milder too?", vi: "Anh ăn cay được không? Hay mình gọi thêm món nào thanh đạm một chút nhé?" },
      },
      {
        x: 9, y: 67,
        question: { zh: "举起茶杯，怎么敬远道而来的客人？", en: "Raise your teacup. How do you toast a guest who's come a long way?", vi: "Nâng chén trà lên, bạn mời vị khách từ xa đến thế nào?" },
        example: { zh: "您一路辛苦了，我以茶代酒，敬您一杯。", en: "You've had a long journey. Here's a toast to you with tea instead of wine.", vi: "Anh đi đường xa vất vả rồi, cho tôi lấy trà thay rượu mời anh một chén." },
      },
    ],
  },
  "give-and-take-compliments": {
    caption: { zh: "窗边，两位朋友坐在沙发上。一个捧着一篮面包，另一个刚尝了一口。", en: "Two friends sit by the window. One holds a basket of bread and the other has just taken a bite.", vi: "Hai người bạn ngồi bên cửa sổ. Một người ôm giỏ bánh mì, người kia vừa nếm một miếng." },
    spots: [
      {
        x: 26, y: 67,
        question: { zh: "朋友把篮子一端过来，你就闻到了什么？夸一句。", en: "What do you smell as your friend brings the basket over? Give a compliment.", vi: "Bạn ngửi thấy gì khi bạn mình mang giỏ bánh đến? Hãy khen một câu." },
        example: { zh: "你这面包烤得真香！我在门口就闻到了。", en: "Your bread smells amazing! I could smell it from the door.", vi: "Bánh mì bạn nướng thơm quá! Đứng ngoài cửa tôi đã ngửi thấy rồi." },
      },
      {
        x: 56, y: 29,
        question: { zh: "刚尝了一口，怎么夸得更具体一点？", en: "You've taken a bite. Can you make your compliment more specific?", vi: "Vừa nếm một miếng, bạn khen cụ thể hơn được không?" },
        example: { zh: "外面脆，里面还挺软的。怎么烤的呀？", en: "It's crisp on the outside and so soft inside. How did you bake it?", vi: "Bên ngoài giòn, bên trong lại rất mềm. Bạn nướng kiểu gì vậy?" },
      },
      {
        x: 44, y: 82,
        question: { zh: "换你当主人。朋友夸你的花杯子好看，怎么接着聊？", en: "You're the host now. Your friend likes your floral mug. How do you keep the chat going?", vi: "Giờ bạn là chủ nhà. Bạn của bạn khen chiếc cốc hoa đẹp, bạn nói tiếp thế nào?" },
        example: { zh: "你也喜欢啊？你猜我在哪儿买的？", en: "You like it too? Guess where I got it!", vi: "Bạn cũng thích à? Đoán xem tôi mua ở đâu?" },
      },
    ],
  },
  "say-no-kindly": {
    caption: { zh: "门口的朋友背好了登山包，屋里的人穿着家居服，手里捧着热饮。", en: "A friend is at the door with a hiking pack. The person inside is in loungewear, holding a hot drink.", vi: "Một người bạn đeo ba lô leo núi đứng ở cửa. Người trong nhà mặc đồ ở nhà, hai tay ôm cốc nước nóng." },
    spots: [
      {
        x: 34, y: 58,
        question: { zh: "朋友背着包来叫你爬山，你还没换衣服。怎么开口拒绝？", en: "Your friend is ready to hike and you're still in pajamas. How would you say no?", vi: "Bạn của bạn đeo ba lô đến rủ đi leo núi, còn bạn chưa thay đồ. Bạn từ chối thế nào?" },
        example: { zh: "谢谢你想着我，这回我就不去了。", en: "Thanks for thinking of me. I'll sit this one out.", vi: "Cảm ơn bạn đã nhớ tới tôi. Lần này tôi xin phép không đi nhé." },
      },
      {
        x: 55, y: 58,
        question: { zh: "看看沙发上的毯子。今天你更想怎么过？", en: "Look at the blanket on the sofa. How would you rather spend today?", vi: "Nhìn tấm chăn trên ghế sofa đi. Hôm nay bạn muốn làm gì hơn?" },
        example: { zh: "这周太累了，想窝在沙发上看会儿电影。", en: "I'm worn out from this week. I just want to curl up on the sofa and watch a movie.", vi: "Tuần này mệt quá, tôi chỉ muốn cuộn mình trên sofa xem phim một lúc." },
      },
      {
        x: 73, y: 51,
        question: { zh: "看着手里的杯子，换个轻松点的约法吧。", en: "Look at the cup in your hands. Suggest a more relaxing plan.", vi: "Nhìn chiếc cốc trên tay, hãy đề nghị một buổi hẹn nhẹ nhàng hơn." },
        example: { zh: "要不周日一起喝杯咖啡？我请。", en: "How about coffee on Sunday? My treat.", vi: "Hay Chủ nhật mình đi uống cà phê nhé? Tôi mời." },
      },
    ],
  },
  "ask-for-a-favor": {
    caption: { zh: "门口放着行李箱。她拿着钥匙，朋友正往橘猫的碗里倒水。", en: "There's a suitcase by the door. She's holding the keys as a friend fills the cat's water bowl.", vi: "Một chiếc va li đặt cạnh cửa. Cô ấy cầm chìa khóa, còn bạn cô đang rót nước vào bát cho chú mèo vàng." },
    spots: [
      {
        x: 88, y: 82,
        question: { zh: "拖着箱子要出门了，怎么问朋友明晚有没有空？", en: "You're leaving with your suitcase. How would you check if your friend is free tomorrow night?", vi: "Bạn sắp kéo va li đi xa. Bạn nói thế nào để biết tối mai bạn mình có rảnh không?" },
        example: { zh: "我明天还回不来，你明晚方便过来一趟吗？", en: "I won't be back tomorrow. Could you stop by tomorrow evening?", vi: "Mai tôi chưa về kịp, tối mai bạn tiện ghé qua một lát được không?" },
      },
      {
        x: 31, y: 81,
        question: { zh: "朋友有点赶时间，照顾猫最少要做什么？", en: "Your friend is short on time. What's the one thing the cat needs?", vi: "Bạn của bạn đang vội. Bạn chỉ cần nhờ người ấy làm việc gì cho mèo?" },
        example: { zh: "帮我给猫添点儿水就行，吃的我都备好了。", en: "Just top up the cat's water for me. I've put out the food already.", vi: "Bạn chỉ cần châm thêm nước cho mèo giúp tôi là được, thức ăn tôi chuẩn bị cả rồi." },
      },
      {
        x: 59, y: 52,
        question: { zh: "回来拿钥匙时，怎么谢谢帮忙的朋友？", en: "You're back to pick up the keys. How do you thank your friend?", vi: "Khi về lấy lại chìa khóa, bạn cảm ơn người đã giúp mình thế nào?" },
        example: { zh: "这回多亏你了。走，我请你吃饭去！", en: "You really saved me this time. Come on, dinner's on me!", vi: "Lần này may mà có bạn. Đi nào, tôi mời bạn ăn cơm!" },
      },
    ],
  },
  "clear-up-a-misunderstanding": {
    caption: { zh: "两个人坐在会议桌旁。他把手放在胸前，她低头看着红色笔记本。", en: "Two people sit at a meeting table. He puts a hand on his chest while she looks down at a red notebook.", vi: "Hai người ngồi bên bàn họp. Anh ấy đặt tay lên ngực, cô ấy cúi nhìn cuốn sổ màu đỏ." },
    spots: [
      {
        x: 15, y: 58,
        question: { zh: "你刚才话说重了。看着对方，先说哪一句？", en: "You spoke too harshly. Look at your colleague. What do you say first?", vi: "Bạn vừa lỡ lời hơi nặng. Nhìn đồng nghiệp, bạn nói câu gì trước?" },
        example: { zh: "不好意思，刚才我话说重了。", en: "I'm sorry. I was too harsh just now.", vi: "Xin lỗi, vừa rồi tôi nói hơi nặng lời." },
      },
      {
        x: 67, y: 84,
        question: { zh: "她合上笔记本不说了。你怎么请她接着说？", en: "She's closed her notebook and gone quiet. How do you invite her to continue?", vi: "Cô ấy khép sổ rồi im lặng. Bạn mời cô ấy nói tiếp thế nào?" },
        example: { zh: "刚才打断你了，你接着说，我听着呢。", en: "Sorry I cut you off. Go ahead, I'm listening.", vi: "Vừa rồi tôi ngắt lời bạn. Bạn nói tiếp đi, tôi đang nghe đây." },
      },
      {
        x: 89, y: 56,
        question: { zh: "换你来演她。听完解释，你还有什么想问的？", en: "Take her part. What else would you ask after hearing the explanation?", vi: "Đổi vai, bạn là cô ấy. Nghe giải thích xong, bạn còn muốn hỏi gì?" },
        example: { zh: "我想问的是，后来有变化吗？", en: "What I wanted to ask was, did anything change after that?", vi: "Điều tôi muốn hỏi là sau đó có gì thay đổi không?" },
      },
    ],
  },
  "boss-negotiate-delivery": {
    caption: { zh: "仓库门口，她一手拿着电话，一手指向货车。旁边堆着货箱。", en: "At the warehouse entrance, she points at a truck while talking on the phone. Boxes are stacked nearby.", vi: "Ở cửa kho, cô ấy vừa nghe điện thoại vừa chỉ về phía xe tải. Bên cạnh là những chồng thùng hàng." },
    spots: [
      {
        x: 12, y: 39,
        question: { zh: "电话接通了。交期要推迟，你怎么开口？", en: "The call connects. How do you break the news of a delay?", vi: "Khách đã bắt máy. Bạn mở lời thế nào khi phải lùi ngày giao hàng?" },
        example: { zh: "原定的交期赶不上了。没能早点通知您，实在抱歉。", en: "We can't meet the original delivery date. I'm sorry we didn't let you know sooner.", vi: "Chúng tôi không kịp giao đúng hẹn ban đầu. Thành thật xin lỗi vì đã không báo anh sớm hơn." },
      },
      {
        x: 45, y: 68,
        question: { zh: "这几箱能先走，怎么问客户愿不愿意分批收货？", en: "These boxes can go first. How would you ask about splitting the delivery?", vi: "Mấy thùng này có thể gửi trước. Bạn hỏi khách thế nào về việc chia hàng thành hai đợt giao?" },
        example: { zh: "要不我们分两批送？您看，哪一批最急？", en: "Could we deliver in two batches? Which one do you need first?", vi: "Hay chúng tôi giao làm hai đợt nhé? Anh cần đợt nào gấp nhất?" },
      },
      {
        x: 85, y: 35,
        question: { zh: "指着货车说清楚，哪天发，哪天到？", en: "Point to the truck. Be clear about the shipping date and the arrival date.", vi: "Chỉ vào xe tải, nói rõ ngày nào gửi, ngày nào tới." },
        example: { zh: "这车周五发货，周一送到。剩下的我下午给您回话。", en: "This truck leaves on Friday and arrives on Monday. I'll get back to you this afternoon about the rest.", vi: "Xe này xuất hàng thứ Sáu, thứ Hai giao tới. Phần còn lại chiều nay tôi sẽ báo anh." },
      },
    ],
  },
  "childhood-back-home": {
    caption: { zh: "两个背书包的孩子走在小路上。左边是小卖部，右边是棵大榕树。", en: "Two children with schoolbags walk down a lane between a little shop and a huge banyan tree.", vi: "Hai đứa trẻ đeo cặp đi trên con đường nhỏ. Bên trái là tiệm tạp hóa, bên phải là cây đa lớn." },
    spots: [
      {
        x: 15, y: 37,
        question: { zh: "放学路过小卖部，你小时候最爱买什么？", en: "What did you love to buy at the corner shop after school?", vi: "Hồi nhỏ đi học về ngang tiệm tạp hóa, bạn thích mua gì nhất?" },
        example: { zh: "一到夏天就买冰棍，我到现在还记得那个味儿。", en: "In summer I'd buy ice pops. I can still remember the taste.", vi: "Cứ đến hè là tôi mua kem que. Đến giờ tôi vẫn nhớ hương vị ấy." },
      },
      {
        x: 64, y: 77,
        question: { zh: "把自己想成背书包的孩子。前面拐个弯是哪儿？", en: "Imagine you're one of the kids. What's around the bend?", vi: "Tưởng tượng bạn là một trong hai đứa trẻ đeo cặp. Rẽ ở phía trước là đến đâu?" },
        example: { zh: "拐个弯就到我家了，进来喝口水吧。", en: "My house is just around the corner. Come in for some water.", vi: "Rẽ một cái là đến nhà tôi rồi, vào uống chút nước nhé." },
      },
      {
        x: 85, y: 61,
        question: { zh: "假如这棵树还在，你回老家想找谁一起去看看？", en: "If the tree is still there, who would you visit it with when you go home?", vi: "Nếu cây này vẫn còn, khi về quê bạn muốn rủ ai đi thăm lại?" },
        example: { zh: "想叫上老同学。那会儿我们天天在树底下等对方。", en: "I'd ask an old classmate. We used to wait for each other under the tree every day.", vi: "Tôi muốn rủ bạn học cũ. Hồi đó ngày nào chúng tôi cũng đợi nhau dưới gốc cây." },
      },
    ],
  },
  "when-stressed": {
    caption: { zh: "夜里，一个人对着摊开的本子发愁。朋友走过来，轻轻放下一杯热饮。", en: "At night, someone sits worrying over an open notebook. A friend gently sets down a hot drink.", vi: "Buổi tối, một người đang ngồi lo lắng trước cuốn sổ mở ra. Bạn cô đến, nhẹ nhàng đặt xuống một cốc nước nóng." },
    spots: [
      {
        x: 35, y: 82,
        question: { zh: "本子摊了半天，一行都没写。怎么跟朋友说你的状态？", en: "The notebook's been open for ages and you haven't written a line. How would you explain how you feel?", vi: "Mở sổ mãi mà chưa viết được dòng nào. Bạn diễn tả tâm trạng với bạn mình thế nào?" },
        example: { zh: "最近事情都赶到一块儿了，脑子里乱糟糟的。", en: "Everything's happening at once. My head's a mess.", vi: "Gần đây việc gì cũng dồn vào một lúc, đầu óc tôi rối tung." },
      },
      {
        x: 80, y: 76,
        question: { zh: "接过这杯热饮，怎么告诉她你需要的是陪伴？", en: "As you take the drink, how do you tell her you just need company?", vi: "Khi nhận cốc nước nóng, bạn nói sao để cô ấy hiểu bạn chỉ cần có người bên cạnh?" },
        example: { zh: "你能坐一会儿吗？听我说说就好。", en: "Could you sit with me for a bit? I just need you to listen.", vi: "Bạn ngồi với tôi một lát được không? Chỉ cần nghe tôi nói là được rồi." },
      },
      {
        x: 12, y: 47,
        question: { zh: "换你当朋友。看到台灯还亮着，怎么关心她又不催她？", en: "Be the friend. The desk lamp is still on. How do you show you care without rushing her?", vi: "Đổi vai làm bạn cô ấy. Thấy đèn bàn còn sáng, bạn hỏi han thế nào để cô ấy không thấy bị giục?" },
        example: { zh: "我就在隔壁，想聊了随时叫我。", en: "I'm right next door. Call me whenever you feel like talking.", vi: "Tôi ở ngay phòng bên, khi nào muốn nói chuyện cứ gọi tôi nhé." },
      },
    ],
  },
  "different-customs": {
    caption: { zh: "客人拿着礼物站在门口，主人笑着指向鞋架旁的两双拖鞋。", en: "A guest stands at the door with a gift. The host smiles and points to two pairs of slippers.", vi: "Khách cầm quà đứng ở cửa, chủ nhà mỉm cười chỉ vào hai đôi dép cạnh kệ giày." },
    spots: [
      {
        x: 27, y: 69,
        question: { zh: "礼物递过来了。你会当面拆吗？说说你家的习惯。", en: "You've been handed a gift. Would you open it in front of the guest? What does your family do?", vi: "Khách vừa đưa quà. Bạn có mở ngay trước mặt khách không? Nhà bạn thường làm thế nào?" },
        example: { zh: "拿我们家来说吧，一般先放好，等客人走了再拆。", en: "In my family we usually set it aside and open it after the guests leave.", vi: "Như nhà tôi thì thường cất đi trước, đợi khách về rồi mới mở." },
      },
      {
        x: 73, y: 85,
        question: { zh: "你第一次来，看到门口摆着拖鞋，怎么问一声？", en: "It's your first visit. You see slippers at the door. What could you ask?", vi: "Lần đầu đến chơi, thấy dép đặt ở cửa, bạn hỏi thế nào?" },
        example: { zh: "要换鞋吗？我穿这双行吗？", en: "Should I change shoes? Can I wear this pair?", vi: "Tôi có cần thay dép không? Tôi đi đôi này được chứ?" },
      },
      {
        x: 76, y: 17,
        question: { zh: "看到墙上的全家福，想问他们过年在哪儿聚，怎么开口？", en: "The family photo makes you curious. How do you ask where they gather at New Year?", vi: "Thấy ảnh gia đình, bạn muốn hỏi cả nhà đón Tết ở đâu. Bạn mở lời thế nào?" },
        example: { zh: "这张照片真热闹！你们家一般在哪儿过年？", en: "What a lively photo! Where does your family usually spend New Year?", vi: "Ảnh này trông vui quá! Nhà bạn thường ăn Tết ở đâu?" },
      },
    ],
  },
  "explain-improvement": {
    caption: { zh: "桌上有两个纸箱。左边的标签歪了，右边的标签正沿着红色直角尺贴上去。", en: "Two boxes sit on a table. The left label is crooked. The right one is being lined up with a red square.", vi: "Trên bàn có hai thùng giấy. Nhãn bên trái bị lệch, nhãn bên phải đang được dán theo thước vuông màu đỏ." },
    spots: [
      {
        x: 16, y: 62,
        question: { zh: "指着左边的标签，说说原来的问题。", en: "Point to the label on the left and describe the old problem.", vi: "Chỉ vào nhãn bên trái và nói về vấn đề trước đây." },
        example: { zh: "原来全靠眼睛看，很容易贴歪。", en: "We used to do it by eye, so the labels often went on crooked.", vi: "Trước đây toàn căn bằng mắt nên rất dễ dán lệch." },
      },
      {
        x: 57, y: 45,
        question: { zh: "新人问这把红尺子怎么用，你会怎么教？", en: "A new colleague asks how to use the red guide. What do you tell them?", vi: "Đồng nghiệp mới hỏi cách dùng thước đỏ. Bạn chỉ thế nào?" },
        example: { zh: "先把尺子放好，标签贴着这个角对齐就行。", en: "Set the guide in place first, then line the label up with this corner.", vi: "Đặt thước đúng chỗ trước rồi căn nhãn theo góc này là được." },
      },
      {
        x: 81, y: 15,
        question: { zh: "用完这一卷标签，就能说问题解决了吗？", en: "Once you've used up this roll of labels, can you say the problem is solved?", vi: "Dùng hết cuộn nhãn này thì đã có thể nói vấn đề được giải quyết hẳn chưa?" },
        example: { zh: "目前只试了一个班次，还得再跟几天，才能下结论。", en: "We've only tried it for one shift. We need a few more days of follow-up before we can say.", vi: "Hiện mới thử một ca, phải theo dõi thêm vài ngày nữa mới kết luận được." },
      },
    ],
  },
  "boss-joint-meeting": {
    caption: { zh: "她在跟两个人开视频会。桌上有一辆玩具货车、一个纸箱和一本台历。", en: "She's on a video call with two people. A toy truck, a box and a desk calendar sit in front of her.", vi: "Cô ấy đang họp trực tuyến với hai người. Trên bàn có xe tải đồ chơi, một thùng giấy và lịch bàn." },
    spots: [
      {
        x: 66, y: 19,
        question: { zh: "屏幕上的两个人说的时间不一样，你先怎么接话？", en: "The people on the screen mention different dates. How do you step in?", vi: "Hai người trên màn hình nói hai mốc thời gian khác nhau. Bạn xen vào thế nào?" },
        example: { zh: "我先把刚才两边的说法对一下。", en: "Let me check what I just heard from each of you.", vi: "Để tôi đối chiếu lại ý hai bên vừa nói nhé." },
      },
      {
        x: 47, y: 81,
        question: { zh: "借这辆小货车打个比方。同事说周三，车到哪儿了？", en: "Use the toy truck to explain. When your colleague says Wednesday, where's the truck?", vi: "Dùng chiếc xe tải nhỏ để minh họa. Khi đồng nghiệp nói thứ Tư thì xe ở đâu?" },
        example: { zh: "我们这边说的是发货时间，周三车才从仓库出发。", en: "We mean the dispatch date. The truck only leaves the warehouse on Wednesday.", vi: "Bên tôi nói đến ngày xuất hàng, thứ Tư xe mới rời kho." },
      },
      {
        x: 87, y: 79,
        question: { zh: "对着台历，怎么跟客户确认他说的是哪一天？", en: "Use the calendar. How do you check which day the customer means?", vi: "Nhìn lịch bàn, bạn hỏi lại thế nào để biết chính xác ngày khách muốn nói đến?" },
        example: { zh: "您说的周三，是指周三收到，对吗？", en: "When you say Wednesday, you mean you want to receive it on Wednesday, right?", vi: "Ý anh nói thứ Tư là nhận được hàng vào thứ Tư, đúng không ạ?" },
      },
    ],
  },
};
