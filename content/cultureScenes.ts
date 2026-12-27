import type { Line } from "./types.ts";
import type { Picture } from "./scenes.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const cultureScenes = {
  "moon-festival": {
    caption: l(
      "月亮升起来了。两个人在阳台上喝茶，桌上有切开的月饼和一盏兔子灯。",
      "The moon is up. Two people sip tea on a balcony with a sliced mooncake and a rabbit lantern.",
      "Trăng đã lên. Hai người uống trà ngoài ban công, trên bàn có bánh trung thu đã cắt và một chiếc đèn thỏ.",
    ),
    spots: [
      {
        x: 20, y: 21,
        question: l("月亮刚露面，怎么叫家人出来看？", "The moon just came out. How would you call the family over?", "Trăng vừa ló, bạn gọi cả nhà ra ngắm thế nào?"),
        example: l("快出来，今晚的月亮又圆又亮！", "Come out! The moon is so round and bright tonight!", "Ra đây mau, trăng đêm nay vừa tròn vừa sáng!"),
      },
      {
        x: 52, y: 82,
        question: l("你猜这是什么馅儿的？怎么分？", "What's inside the mooncake? How would you share it?", "Bạn đoán bánh nhân gì? Bạn chia thế nào?"),
        example: l("看着像蛋黄的，咱俩一人一半。", "Looks like egg yolk. Let's split it in half.", "Trông giống nhân trứng muối, hai đứa mình mỗi người một nửa nhé."),
      },
      {
        x: 86, y: 63,
        question: l("编个故事，这盏灯是谁送的？", "Make up a story about who gave them this lantern.", "Bịa một câu chuyện xem ai tặng chiếc đèn này."),
        example: l("我小时候怕黑，姐姐就给我做了盏兔子灯。", "I was scared of the dark as a kid, so my sister made me a rabbit lantern.", "Hồi bé mình sợ tối nên chị làm cho mình một chiếc đèn thỏ."),
      },
    ],
  },
  "shadow-play": {
    caption: l(
      "师傅手里拿着细杆，幕布上有个骑马的人，旁边摆着鼓。",
      "The puppeteer holds thin rods. A rider appears on the screen and a drum sits nearby.",
      "Nghệ nhân cầm những que mảnh, trên màn có người cưỡi ngựa, bên cạnh đặt một chiếc trống.",
    ),
    spots: [
      {
        x: 43, y: 61,
        question: l("手里的细杆可能是干什么用的？", "What might those thin rods be for?", "Mấy que mảnh trong tay dùng làm gì nhỉ?"),
        example: l("这根管马头，那根可能管马腿。", "This one moves the head. Maybe that one moves the legs.", "Que này điều khiển đầu ngựa, que kia chắc điều khiển chân."),
      },
      {
        x: 78, y: 41,
        question: l("让骑马的人喊一句，他急着去哪儿？", "Give the rider a line. Where's he rushing to?", "Cho người cưỡi ngựa hô một câu đi. Anh ấy vội đi đâu?"),
        example: l("借过！我得赶在天黑前进城！", "Make way! I have to get into town before dark!", "Cho qua với! Tôi phải vào thành trước khi trời tối!"),
      },
      {
        x: 33, y: 86,
        question: l("马越跑越快，鼓点怎么变？", "As the horse speeds up, what happens to the beat?", "Ngựa chạy nhanh dần thì nhịp trống thay đổi ra sao?"),
        example: l("鼓越敲越急，突然一下就停了。", "The beats get faster and faster, then suddenly stop.", "Trống dồn dập dần rồi đột nhiên im bặt."),
      },
    ],
  },
  "old-lane": {
    caption: l(
      "老街上停着自行车，有人举起手机，包子铺正冒着热气。",
      "There's a bike in the lane, a phone held up for a photo and steam rising from a bun shop.",
      "Trong ngõ có xe đạp dựng bên đường, có người giơ điện thoại lên, tiệm bánh bao tỏa hơi nóng.",
    ),
    spots: [
      {
        x: 12, y: 70,
        question: l("这辆车的主人天天来，你猜他来干什么？", "The bike's owner comes every day. What might they do here?", "Chủ xe ngày nào cũng đến đây. Bạn đoán người ấy đến làm gì?"),
        example: l("他骑车送完报，顺路来买俩包子。", "He stops for two buns after delivering the papers by bike.", "Bác ấy đạp xe giao báo xong tiện đường ghé mua hai cái bánh bao."),
      },
      {
        x: 39, y: 32,
        question: l("要拍老街的烟火气，你会把镜头对准哪儿？", "What would you photograph to show everyday life here?", "Bạn chĩa máy vào đâu để ghi lại nhịp sống thường ngày của phố?"),
        example: l("我想拍邻居们边排队边聊天的样子。", "I'd capture neighbors chatting in line.", "Mình muốn chụp cảnh bà con vừa xếp hàng vừa trò chuyện."),
      },
      {
        x: 76, y: 60,
        question: l("你刚路过，老板娘会怎么招呼你？", "What might the shopkeeper call out as you walk past?", "Bạn vừa đi ngang qua, cô chủ sẽ mời thế nào?"),
        example: l("刚出锅的肉包子，趁热来一个？", "Fresh pork buns! Want one while they're hot?", "Bánh bao nhân thịt mới ra lò đây, ăn một cái lúc nóng nhé?"),
      },
    ],
  },
  "tea-guests": {
    caption: l(
      "主人提起茶壶，客人笑着摆手。桌边还有一杯水。",
      "The host lifts the teapot. The guest smiles and waves a hand. There's also a glass of water.",
      "Chủ nhà nhấc ấm trà, khách mỉm cười xua tay. Trên bàn còn có ly nước.",
    ),
    spots: [
      {
        x: 38, y: 60,
        question: l("你是主人，倒茶前先问哪句话？", "As host, what do you ask before pouring?", "Là chủ nhà, trước khi rót trà bạn hỏi gì?"),
        example: l("这是刚泡的茶，给您来一点儿？", "This tea's freshly brewed. Would you like some?", "Trà vừa pha xong, anh chị dùng một chút nhé?"),
      },
      {
        x: 75, y: 51,
        question: l("猜猜这个手势的意思，再替客人说出来。", "What does the gesture mean? Speak for the guest.", "Đoán ý của cử chỉ này rồi nói thay vị khách."),
        example: l("够了够了，谢谢您，我慢慢喝。", "That's plenty, thank you. I'll take my time.", "Đủ rồi, cảm ơn anh chị. Tôi uống từ từ thôi."),
      },
      {
        x: 89, y: 80,
        question: l("这杯水有点凉，客人怎么开口换一杯？", "The water is a little cold. How could the guest ask for another glass?", "Nước hơi lạnh, khách xin đổi ly khác thế nào?"),
        example: l("麻烦您，方便给我换杯温水吗？", "Excuse me, could I have some warm water instead?", "Phiền anh chị đổi cho tôi ly nước ấm được không ạ?"),
      },
    ],
  },
  "paper-cut-booth": {
    caption: l(
      "手艺人在市集举起一条红纸鱼，桌上放着剪刀，客人凑近了看。",
      "An artisan holds up a red paper fish at a market. The visitor leans in, with scissors on the table.",
      "Nghệ nhân giơ con cá giấy đỏ ở hội chợ, khách ghé sát lại xem, trên bàn có chiếc kéo.",
    ),
    spots: [
      {
        x: 29, y: 83,
        question: l("客人想试试，第一步教她剪什么？", "The visitor wants a turn. What would you have her cut first?", "Khách muốn thử, trước tiên bạn dạy chị ấy cắt gì?"),
        example: l("咱们先剪个圆，拿它当鱼眼睛。", "Let's start with a circle for the fish's eye.", "Đầu tiên mình cắt một hình tròn làm mắt cá nhé."),
      },
      {
        x: 49, y: 55,
        question: l("不用“好运”这两个字，讲讲这条鱼的意思。", "What does the fish mean? Explain without saying “good luck.”", "Hãy giải thích ý nghĩa con cá mà không dùng từ “may mắn”."),
        example: l("希望你年年吃得好，手头还有余钱。", "May you eat well and have money to spare every year.", "Chúc bạn năm nào cũng ăn ngon và vẫn còn tiền dư."),
      },
      {
        x: 79, y: 65,
        question: l("客人担心带回去会弄坏，怎么让她放心？", "She's worried about taking it home intact. Reassure her.", "Khách lo mang về sẽ hỏng. Bạn trấn an thế nào?"),
        example: l("我拿两张硬纸板夹好，放箱子里就行。", "I'll put it between two pieces of cardboard. Then it can go in your suitcase.", "Tôi sẽ kẹp giữa hai tấm bìa cứng, chị cứ cho vào va li là được."),
      },
    ],
  },
  "concert-buddy": {
    caption: l(
      "两位朋友背着包来到草地上，其中一位指向亮着紫光的舞台。",
      "Two friends arrive on the lawn with bags. One points at a stage lit in purple.",
      "Hai người bạn đeo túi đến bãi cỏ, một người chỉ về phía sân khấu có ánh đèn tím.",
    ),
    spots: [
      {
        x: 20, y: 56,
        question: l("第一次见搭子，怎么让她一眼认出你？", "How could your new buddy spot you right away?", "Lần đầu gặp, làm sao để bạn đi cùng nhận ra bạn ngay?"),
        example: l("我穿着件黄色上衣，就在草地边上。", "I'm in yellow, right by the lawn.", "Mình mặc áo vàng, đứng ngay mép bãi cỏ."),
      },
      {
        x: 63, y: 32,
        question: l("她指着前面，可能在提什么建议？", "She's pointing ahead. What might she be suggesting?", "Cô ấy chỉ ra phía trước, có thể đang đề nghị gì?"),
        example: l("咱往右边走走，那儿好像没那么挤。", "Let's move right. It looks less crowded over there.", "Mình đi sang phải chút đi, bên kia hình như đỡ đông hơn."),
      },
      {
        x: 88, y: 46,
        question: l("灯一亮，你最想听的歌却没响，怎么接话？", "The lights come on, but it isn't your favorite song. What do you say?", "Đèn sáng rồi nhưng chưa phải bài bạn mong nhất. Bạn nói sao?"),
        example: l("别急，说不定那首留着压轴呢。", "Hang on, maybe they're saving that one for near the end.", "Từ từ, biết đâu họ để dành bài đó diễn gần cuối."),
      },
    ],
  },
  "pin-trade": {
    caption: l(
      "两个逛展的人手里各拿着一枚徽章。桌上有大眼睛的橘猫，透明包里也有小动物。",
      "Two fairgoers hold pins. A wide-eyed ginger cat sits on the table and more animals peek out of a clear bag.",
      "Hai người đi hội chợ mỗi người cầm một chiếc huy hiệu. Trên bàn có mèo vàng mắt to, trong túi trong suốt cũng có hình thú nhỏ.",
    ),
    spots: [
      {
        x: 15, y: 68,
        question: l("想拍这个包，怎么征求主人的同意？", "How would you ask permission to photograph the bag?", "Muốn chụp chiếc túi này, bạn xin phép chủ túi ra sao?"),
        example: l("你的包搭得好好看，我能只拍包吗？", "I love how you styled your bag. May I take a photo of just the bag?", "Bạn trang trí túi xinh quá, cho mình chụp riêng cái túi được không?"),
      },
      {
        x: 52, y: 76,
        question: l("你看中这只橘猫了，用一句圈内话夸夸它。", "You love the orange cat. Compliment it like a fellow fan.", "Bạn thích chú mèo vàng này. Khen nó bằng một câu như fan trong hội đi."),
        example: l("这枚吧唧太戳我了，我想带回家！", "This pin is so my thing. I want to take it home!", "Huy hiệu này đúng gu mình quá, muốn rước về luôn!"),
      },
      {
        x: 74, y: 48,
        question: l("对方递过来的不是你想要的那枚，怎么办？", "What if the other person offers a different pin than you wanted?", "Nếu người kia đưa nhầm chiếc bạn muốn đổi thì sao?"),
        example: l("不好意思，我说的是旁边那枚粉色的。", "Sorry, I meant the pink one next to it.", "Xin lỗi, ý mình là chiếc màu hồng bên cạnh ấy."),
      },
    ],
  },
  "park-reset": {
    caption: l(
      "午休时，一个人靠在湖边的长椅上。身边有咖啡和手机，水面上有鸭子。",
      "At lunchtime someone leans back on a lakeside bench. There's coffee, a phone and a duck on the lake.",
      "Giờ nghỉ trưa, một người tựa lưng vào ghế dài ven hồ. Bên cạnh có cà phê và điện thoại, trên hồ có vịt.",
    ),
    spots: [
      {
        x: 31, y: 82,
        question: l("咖啡还没喝完就困了，他会怎么自嘲？", "He's sleepy before finishing his coffee. What joke could he make about himself?", "Uống cà phê chưa hết đã buồn ngủ, anh ấy tự trêu mình thế nào?"),
        example: l("说好提神的，怎么越喝越困呢？", "Wasn't this supposed to wake me up? Why am I sleepier?", "Bảo là giúp tỉnh táo mà sao càng uống càng buồn ngủ vậy?"),
      },
      {
        x: 52, y: 55,
        question: l("要不要叫醒他？说个理由。", "Would you wake him? Give a reason.", "Có nên gọi anh ấy dậy không? Nêu một lý do nhé."),
        example: l("先让他眯一会儿，闹钟响了再说。", "Let him nap for a bit. We'll see when the alarm goes off.", "Cứ để anh ấy chợp mắt đã, chuông reo rồi tính."),
      },
      {
        x: 88, y: 53,
        question: l("假装你是那只鸭子，劝他放松一句。", "Be the duck. Say something to help him relax.", "Đóng vai chú vịt, nói một câu giúp anh ấy thư giãn."),
        example: l("跟我学，慢慢来，哪儿也不用赶。", "Do what I do. Take it easy, there's no rush.", "Học mình nè, cứ thong thả, chẳng cần vội đi đâu cả."),
      },
    ],
  },
  "group-reply": {
    caption: l(
      "两位同事凑在一起看手机，屏幕上有个吐舌头的表情。",
      "Two colleagues look at a phone together. There's a face sticking its tongue out on the screen.",
      "Hai đồng nghiệp ghé xem điện thoại, trên màn hình có biểu tượng mặt lè lưỡi.",
    ),
    spots: [
      {
        x: 30, y: 54,
        question: l("她笑得这么开心，之前群里可能说了什么？", "What might someone have said in the chat to make her smile?", "Trong nhóm vừa nói gì mà cô ấy cười vui thế?"),
        example: l("有人说，今天谁先提加班，谁就请喝奶茶。", "Someone said the first person to mention overtime has to buy us milk tea.", "Có người nói hôm nay ai nhắc tăng ca trước thì phải bao trà sữa."),
      },
      {
        x: 73, y: 67,
        question: l("把这个表情换成一句话，你会怎么写？", "Replace this emoji with one sentence. What would you write?", "Thay biểu tượng này bằng một câu thì bạn viết gì?"),
        example: l("我就开个玩笑，你可别当真。", "I'm only joking. Don't take it seriously.", "Mình đùa thôi, đừng tưởng thật nhé."),
      },
      {
        x: 49, y: 75,
        question: l("手指刚要点发送，发现是客户群，怎么办？", "You're about to hit send and see it's the client group. Now what?", "Sắp bấm gửi thì phát hiện đây là nhóm khách hàng, làm sao bây giờ?"),
        example: l("还好没发出去，我换句正式点儿的。", "Good thing I didn't send it. I'll make it a bit more formal.", "May mà chưa gửi, để mình đổi thành câu lịch sự hơn."),
      },
    ],
  },
  "live-shop": {
    caption: l(
      "主播在补光灯旁打开杯盖，面前的手机正在拍，桌上还有几种颜色的杯子。",
      "By a ring light, the seller opens the lid for a phone camera. Several colors of mug are on the table.",
      "Người bán mở nắp bình bên đèn vòng cho điện thoại quay. Trên bàn còn có bình nhiều màu.",
    ),
    spots: [
      {
        x: 21, y: 56,
        question: l("手机拍不清杯口，助播怎么提醒？", "The rim isn't clear on camera. What should the assistant say?", "Máy không quay rõ miệng bình, người hỗ trợ nhắc thế nào?"),
        example: l("往镜头前凑一点儿，对，就这样。", "A little closer to the camera. Yes, like that.", "Đưa sát máy quay thêm chút, đúng rồi, như thế."),
      },
      {
        x: 46, y: 36,
        question: l("这个杯盖怎么打开？只说动作。", "How do you open the lid? Describe just the actions.", "Mở nắp này thế nào? Chỉ tả thao tác thôi."),
        example: l("一只手握住杯身，另一只手拧开盖子。", "Hold the mug with one hand and twist the lid off with the other.", "Một tay giữ thân bình, tay kia vặn nắp ra."),
      },
      {
        x: 79, y: 74,
        question: l("屏幕上两个颜色看不出差别，观众怎么问？", "Two colors look alike on screen. What would a viewer ask?", "Hai màu nhìn qua màn hình giống nhau, người xem hỏi gì?"),
        example: l("能把这两款放到自然光下比一下吗？", "Could you compare the two in natural light?", "Bạn đặt hai mẫu này dưới ánh sáng tự nhiên cho mình so được không?"),
      },
    ],
  },
  "phone-upgrade": {
    caption: l(
      "修理店里，旧手机屏幕碎了，新手机立在架子上，师傅正指着一块电池。",
      "In a repair shop, a cracked phone faces a new one on a stand. The technician points to a battery.",
      "Trong tiệm sửa, điện thoại cũ nứt màn hình, máy mới đặt trên giá, thợ chỉ vào một viên pin.",
    ),
    spots: [
      {
        x: 25, y: 59,
        question: l("猜猜这块屏幕是怎么摔碎的。", "How do you think that screen got cracked?", "Bạn đoán màn hình bị rơi vỡ thế nào?"),
        example: l("下车时光顾着拿包，手机从兜里滑出去了。", "I was grabbing my bag as I got out and my phone slipped out of my pocket.", "Lúc xuống xe mải lấy túi, điện thoại tuột khỏi túi quần."),
      },
      {
        x: 47, y: 55,
        question: l("试了新机，什么功能会让你改口？", "Which feature could change your mind after trying the new phone?", "Thử máy mới xong, tính năng nào khiến bạn đổi ý?"),
        example: l("晚上拍照能这么清楚？难怪大家说真香。", "It takes photos this clear at night? Now I see why people love it.", "Chụp đêm mà rõ thế à? Thảo nào ai cũng mê."),
      },
      {
        x: 66, y: 84,
        question: l("动手换电池之前，最想问师傅什么？", "What would you ask the technician before replacing the battery?", "Trước khi thay pin bạn muốn hỏi thợ nhất điều gì?"),
        example: l("师傅，换电池连工带料一共多少钱？", "How much is a replacement including parts and labor?", "Anh ơi, thay pin tính cả công lẫn linh kiện là bao nhiêu ạ?"),
      },
    ],
  },
  "ai-photo": {
    caption: l(
      "电脑屏幕里，一只戴着皇冠的橘猫趴在高楼顶上。两个人在看这张图。",
      "Two people study an image of a crowned ginger cat lying on a skyscraper on a computer screen.",
      "Hai người xem ảnh trên màn hình máy tính. Một chú mèo vàng đội vương miện nằm trên nóc tòa nhà cao tầng.",
    ),
    spots: [
      {
        x: 49, y: 24,
        question: l("把皇冠拿掉，图还会显得奇怪吗？", "Would the picture still look odd without the crown?", "Bỏ vương miện đi, ảnh còn lạ không?"),
        example: l("还是怪，它一只爪子都快有一层楼高了。", "Still strange. One paw is almost a story high.", "Vẫn lạ, một bàn chân mèo đã cao gần bằng một tầng nhà rồi."),
      },
      {
        x: 62, y: 56,
        question: l("只看高楼和猫的大小，你能下什么结论？", "What can you tell from the size of the buildings and the cat alone?", "Chỉ nhìn kích thước nhà cao tầng và con mèo, bạn kết luận được gì?"),
        example: l("比例不太对，怎么做出来的我可说不准。", "The scale seems off. I can't tell how they made it.", "Tỉ lệ có vẻ không ổn, còn làm thế nào thì mình chưa dám chắc."),
      },
      {
        x: 85, y: 53,
        question: l("朋友把图发给你，你会回一句什么？", "If a friend sent you this picture, what would you reply?", "Bạn bè gửi ảnh này cho bạn, bạn trả lời một câu gì?"),
        example: l("这位猫大王，一个月得吃多少猫粮啊？", "How much cat food must His Majesty eat in a month?", "Vị vua mèo này mỗi tháng phải ăn bao nhiêu hạt nhỉ?"),
      },
    ],
  },
  "feed-loop": {
    caption: l(
      "窗外天黑了。她窝在沙发里看手机，书摊在一旁，猫已经睡着了。",
      "It's dark outside. She scrolls on the sofa with an open book beside her. The cat is asleep.",
      "Ngoài trời đã tối. Cô ấy cuộn mình trên ghế xem điện thoại, sách mở bên cạnh, mèo ngủ rồi.",
    ),
    spots: [
      {
        x: 26, y: 21,
        question: l("看了一眼钟，她可能在心里说什么？", "What might she think when she glances at the clock?", "Liếc nhìn đồng hồ, cô ấy có thể nghĩ gì?"),
        example: l("我就看了几条，怎么都这个点儿了？", "I've only watched a few. How is it this late?", "Mình mới xem có mấy cái mà sao đã giờ này rồi?"),
      },
      {
        x: 63, y: 42,
        question: l("编一条让她舍不得划走的视频标题。", "Invent a video title she'd find hard to scroll past.", "Nghĩ một tiêu đề video khiến cô ấy không nỡ lướt qua."),
        example: l("你出门以后，你家猫到底在干什么？", "What does your cat really do once you leave?", "Sau khi bạn ra khỏi nhà, rốt cuộc mèo nhà bạn làm gì?"),
      },
      {
        x: 80, y: 74,
        question: l("帮这本书争取睡前的十分钟。", "Speak up for the book and ask for ten minutes before bed.", "Nói thay cuốn sách để xin mười phút trước khi ngủ."),
        example: l("再不翻我，你都要忘了上回读到哪儿了。", "If you don't open me soon, you'll forget where you left off.", "Còn không đọc tiếp là bạn quên mất lần trước đọc đến đâu đấy."),
      },
    ],
  },
  "ai-minutes": {
    caption: l(
      "两位同事对着纸笔和电脑核对内容，墙上的日历圈出了一天。",
      "Two coworkers compare handwritten notes with a screen. A day is circled on the calendar.",
      "Hai đồng nghiệp đối chiếu ghi chép trên giấy với máy tính. Trên lịch có một ngày được khoanh tròn.",
    ),
    spots: [
      {
        x: 28, y: 66,
        question: l("翻到自己的笔记，哪两个字能提醒你这事还没定？", "Which two Chinese characters in your notes would tell you it's still open?", "Hai chữ Hán nào trong ghi chép nhắc bạn việc này vẫn chưa chốt?"),
        example: l("我写的是“暂定”，还得等通知。", "I wrote “tentative.” We're still waiting to hear.", "Mình ghi “tạm định”, vẫn phải đợi thông báo."),
      },
      {
        x: 71, y: 61,
        question: l("同事指着屏幕，哪句话需要删掉重写？", "Your colleague points at the screen. Which line needs rewriting?", "Đồng nghiệp chỉ vào màn hình. Câu nào cần xóa đi viết lại?"),
        example: l("把“全体同意”改成“有人提议”吧。", "Let's change “everyone agreed” to “someone suggested.”", "Đổi “tất cả nhất trí” thành “có người đề xuất” nhé."),
      },
      {
        x: 90, y: 24,
        question: l("日历圈了一个日子，就算定下来了吗？", "Does circling a date make it final?", "Khoanh một ngày trên lịch là đã chốt chưa?"),
        example: l("不一定，可能只是提醒我们那天再确认。", "Not necessarily. It might just remind us to check that day.", "Chưa chắc, có khi chỉ để nhắc hôm đó xác nhận lại."),
      },
    ],
  },
  "robot-demo": {
    caption: l(
      "展厅里，黄色的机器狗正跨过一道矮坎，工程师拿着遥控器，来宾弯下腰看。",
      "A yellow robot dog is stepping over a low barrier in an exhibition hall. An engineer holds a controller as a visitor leans in.",
      "Trong phòng triển lãm, chó robot màu vàng đang bước qua gờ thấp. Kỹ sư cầm điều khiển, khách cúi xuống xem.",
    ),
    spots: [
      {
        x: 17, y: 68,
        question: l("买家看到遥控器，会怀疑什么？", "What might the buyer wonder when they see the controller?", "Thấy điều khiển từ xa, khách mua có thể thắc mắc gì?"),
        example: l("它是自己认路，还是全程靠人控制？", "Does it navigate on its own, or is someone controlling it the whole time?", "Nó tự tìm đường hay phải có người điều khiển suốt?"),
      },
      {
        x: 43, y: 85,
        question: l("跨过这道坎就算测试成功吗？", "Is getting over this barrier enough to call the test a success?", "Qua được gờ này thì coi như thử thành công chưa?"),
        example: l("还得看看它能不能稳稳地落地。", "We still need to see if it lands steadily.", "Vẫn phải xem nó có tiếp đất vững không."),
      },
      {
        x: 78, y: 43,
        question: l("来宾想在仓库试用，怎么约下一步？", "The visitor wants a warehouse trial. How would you arrange it?", "Khách muốn thử trong kho, bạn hẹn bước tiếp theo thế nào?"),
        example: l("您看周二方便吗？我们先去看看场地。", "Would Tuesday work? We'll visit the site first.", "Thứ Ba anh chị có tiện không ạ? Chúng tôi đến xem địa điểm trước."),
      },
    ],
  },
  "news-source": {
    caption: l(
      "两位乘客站在地铁闸机前，一个人盯着手机，另一位探头看。站务员就在旁边。",
      "At the subway gate one traveler checks a phone and another leans in. A station employee stands nearby.",
      "Hai hành khách đứng trước cổng soát vé, một người xem điện thoại, người kia ghé nhìn. Nhân viên nhà ga ở ngay bên cạnh.",
    ),
    spots: [
      {
        x: 45, y: 52,
        question: l("看着这张卡和手机，你猜她在犹豫什么？", "Looking at the card and the phone, what might she be unsure about?", "Nhìn thẻ và điện thoại, bạn đoán cô ấy đang phân vân gì?"),
        example: l("她可能在想，到底要不要刷卡。", "Maybe she's wondering whether to tap her card.", "Có lẽ cô ấy đang nghĩ rốt cuộc có cần quẹt thẻ không."),
      },
      {
        x: 72, y: 33,
        question: l("请站务员帮忙核实，你会怎么问？", "How would you ask the employee to check the claim?", "Bạn nhờ nhân viên nhà ga xác minh thế nào?"),
        example: l("您好，请问今天坐这条线有优惠吗？", "Excuse me, are there any discounts on this line today?", "Cho tôi hỏi hôm nay đi tuyến này có được giảm giá không ạ?"),
      },
      {
        x: 23, y: 80,
        question: l("身后有人等着过闸，先做什么？", "People are waiting behind you. What do you do first?", "Có người phía sau chờ qua cổng, bạn làm gì trước?"),
        example: l("咱先往旁边让让，别挡着后面的人。", "Let's step aside so people can get through.", "Mình né sang bên chút cho mọi người phía sau đi qua."),
      },
    ],
  },
  "rainy-delivery": {
    caption: l(
      "雨下得很大。骑手穿着黄色雨衣，手上拎着餐袋，门口有人撑着伞来接。",
      "It's pouring. A courier in yellow holds a bag of food. Someone comes to the door with an umbrella.",
      "Mưa như trút. Tài xế mặc áo mưa vàng cầm túi đồ ăn, có người che ô ra cửa đón.",
    ),
    spots: [
      {
        x: 12, y: 65,
        question: l("车停在雨里，骑手最担心什么？", "The scooter is out in the rain. What might worry the courier most?", "Xe để ngoài mưa, tài xế có thể lo nhất điều gì?"),
        example: l("我怕前面那段路积水太深，车过不去。", "I'm worried the water ahead is too deep to ride through.", "Tôi sợ đoạn trước ngập sâu quá, xe không qua được."),
      },
      {
        x: 47, y: 65,
        question: l("餐袋有点湿，交给顾客时怎么说？", "The bag is a bit wet. What would you say as you hand it over?", "Túi hơi ướt, lúc giao cho khách bạn nói gì?"),
        example: l("外面的袋子沾了点儿雨，您看看里面洒了没有。", "Some rain got on the bag. Could you check inside for spills?", "Túi ngoài dính chút nước mưa, anh chị xem bên trong có bị đổ không nhé."),
      },
      {
        x: 79, y: 31,
        question: l("轮到撑伞的人说话了，怎么表示体谅？", "Now speak for the person with the umbrella. Show some understanding.", "Đến lượt người cầm ô nói. Bạn thể hiện sự thông cảm ra sao?"),
        example: l("辛苦了！雨这么大，您先在这儿躲一躲吧。", "Thanks for coming in this rain! Why don't you shelter here for a while?", "Cảm ơn anh chị, vất vả quá! Mưa to thế này, anh chị trú ở đây một lát đi."),
      },
    ],
  },
  "three-hosts": {
    caption: l(
      "几位球迷在露天咖啡馆一起看球，屏幕里正踢得激烈，椅子旁还有个足球。",
      "Fans are watching an intense match at an outdoor café. A football rests beside a chair.",
      "Mấy cổ động viên đang xem trận đấu gay cấn ở quán cà phê ngoài trời. Cạnh ghế còn có một quả bóng.",
    ),
    spots: [
      {
        x: 22, y: 46,
        question: l("两个陌生球迷想搭话，第一句怎么说？", "How could two fans who don't know each other start talking?", "Hai cổ động viên lạ mặt muốn bắt chuyện, câu đầu nói gì?"),
        example: l("你也看这场啊？你支持哪支队？", "Watching this one too? Who are you rooting for?", "Bạn cũng xem trận này à? Bạn cổ vũ đội nào?"),
      },
      {
        x: 84, y: 26,
        question: l("你刚从外面回来，怎么打听比分？", "You've just come back. How do you ask the score?", "Bạn vừa từ ngoài quay vào, hỏi tỉ số thế nào?"),
        example: l("我才出去一会儿，怎么就进球了？现在几比几？", "I only stepped out for a moment and I missed a goal? What's the score?", "Mình mới ra ngoài một chút mà đã có bàn thắng rồi à? Giờ tỉ số bao nhiêu rồi?"),
      },
      {
        x: 82, y: 79,
        question: l("散场后你想约大家踢球，怎么提议？", "How would you suggest playing a game together afterward?", "Xem xong bạn muốn rủ mọi người đá bóng, bạn đề nghị thế nào?"),
        example: l("看得我脚都痒了，周末要不要踢一场？", "Now I'm itching to play. How about a match this weekend?", "Xem mà ngứa chân quá, cuối tuần làm một trận không?"),
      },
    ],
  },
  "repair-label": {
    caption: l(
      "店员拿着一张彩色示意牌，顾客低头比较两台平板，柜台上有把扳手。",
      "A salesperson holds a color chart as a customer compares two tablets. A wrench lies on the counter.",
      "Nhân viên cầm bảng màu minh họa, khách cúi nhìn hai máy tính bảng, trên quầy có một chiếc cờ lê.",
    ),
    spots: [
      {
        x: 31, y: 43,
        question: l("扮演店员，先问一句了解顾客的需求。", "Play the salesperson. Start by asking about the customer's needs.", "Đóng vai nhân viên, hỏi một câu để biết khách cần gì."),
        example: l("您是打算带出门用，还是主要在家看视频？", "Will you carry it around or mostly watch videos at home?", "Anh chị định mang đi dùng hay chủ yếu xem video ở nhà ạ?"),
      },
      {
        x: 49, y: 50,
        question: l("光看这些彩条，能知道换屏多少钱吗？", "Can these colored bars tell you what a new screen costs?", "Chỉ nhìn các vạch màu thì có biết thay màn hình hết bao nhiêu không?"),
        example: l("看不出来，得按具体型号问维修点。", "No, you need a quote for the exact model from a repair shop.", "Không biết được, phải hỏi nơi sửa theo đúng mã máy."),
      },
      {
        x: 61, y: 85,
        question: l("看到扳手，替顾客追问一个售后问题。", "The wrench reminds you about after-sales service. Ask as the customer.", "Thấy cờ lê, bạn nhớ đến dịch vụ hậu mãi. Hãy hỏi thay vị khách."),
        example: l("过了保修期，还能在这儿换电池吗？", "Can I still get the battery replaced here after the warranty ends?", "Hết hạn bảo hành rồi tôi còn thay pin ở đây được không?"),
      },
    ],
  },
  "news-brief": {
    caption: l(
      "主播戴着耳机，手里拿着稿子。身后是过桥的列车，桌上有个地球仪。",
      "A presenter wears headphones and holds a script. Behind her a train crosses a bridge. A globe sits on the desk.",
      "Người dẫn đeo tai nghe và cầm bản tin, phía sau là tàu đang qua cầu, trên bàn có quả địa cầu.",
    ),
    spots: [
      {
        x: 13, y: 76,
        question: l("指着地球仪介绍这条线，怎么说清两个国家？", "Using the globe, how would you identify both countries on the line?", "Chỉ vào quả địa cầu, bạn giới thiệu hai nước có tuyến đường sắt này thế nào?"),
        example: l("一头在中国西南部，另一头在老挝首都万象。", "One end is in southwest China, the other in Vientiane, the capital of Laos.", "Một đầu ở tây nam Trung Quốc, đầu kia ở Viêng Chăn, thủ đô Lào."),
      },
      {
        x: 75, y: 28,
        question: l("看到列车过桥，给这段画面配一句解说。", "Give the train crossing the bridge a one-line voiceover.", "Thuyết minh một câu cho cảnh tàu qua cầu."),
        example: l("列车穿过青山，正开往万象。", "The train heads through green hills toward Vientiane.", "Đoàn tàu băng qua núi đồi xanh hướng về Viêng Chăn."),
      },
      {
        x: 50, y: 65,
        question: l("主播把“人次”念成了“人”，怎么当场更正？", "The presenter said people instead of passenger trips. How should she correct it live?", "Người dẫn đọc nhầm “lượt người” thành “người”. Sửa ngay trên sóng thế nào?"),
        example: l("更正一下，刚才说的数字是人次，同一个人可以坐好几趟。", "A correction. The figure counts trips, so one traveler can count several times.", "Xin đính chính, số vừa nêu là lượt khách. Một người có thể đi nhiều chuyến."),
      },
    ],
  },
} satisfies Record<string, Picture>;
