import type { Line } from "./types.ts";
import type { Picture } from "./scenes.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const listeningScenes = {
  "lobby-greeting": {
    caption: l(
      "画室门口，一位女士收起红伞，另一位抱着黄色画本朝她招手。",
      "At the art studio entrance, a woman has folded her red umbrella. Another waves with a yellow sketchbook tucked under her arm.",
      "Trước cửa lớp vẽ, một cô vừa gấp ô đỏ. Cô kia ôm tập vẽ màu vàng, giơ tay chào.",
    ),
    spots: [
      {
        x: 19, y: 75,
        question: l("红伞还在滴水，怎么借这场雨搭句话？", "The red umbrella is dripping. How could you use the rain to start a chat?", "Ô đỏ vẫn còn nhỏ nước. Bạn bắt chuyện về cơn mưa thế nào?"),
        example: l("你好！你也刚到啊？这雨说停就停了。", "Hi! Just got here too? That rain stopped so suddenly.", "Chào bạn! Bạn cũng vừa tới à? Mưa tạnh nhanh thật."),
      },
      {
        x: 60, y: 24,
        question: l("你不确定她是不是在叫你，怎么回应？", "You’re not sure she's waving at you. How would you respond?", "Bạn chưa chắc cô ấy đang vẫy mình. Bạn đáp thế nào?"),
        example: l("你好，是在叫我吗？我还以为你在跟后面的人打招呼呢。", "Hi, did you mean me? I thought you were waving to someone behind me.", "Chào bạn, bạn gọi mình à? Mình cứ tưởng bạn đang chào người phía sau."),
      },
      {
        x: 79, y: 51,
        question: l("看到她手里的黄色画本，想起在哪儿见过她了。你怎么说？", "Her yellow sketchbook reminds you where you met. What do you say?", "Nhìn tập vẽ màu vàng, bạn nhớ ra đã gặp cô ấy ở đâu. Bạn nói gì?"),
        example: l("我想起来了！上回画画，你就坐我旁边。", "Now I remember! You sat next to me in the last drawing class.", "Mình nhớ ra rồi! Buổi vẽ lần trước bạn ngồi ngay bên cạnh mình."),
      },
    ],
  },
  "cafe-here": {
    caption: l(
      "咖啡店的柜台上，一杯热咖啡、一杯插着吸管的冰茶和一个纸袋排在一起。店员在等客人答话。",
      "A hot coffee, an iced tea with a straw and a paper bag sit on the counter. The barista waits for an answer.",
      "Trên quầy có một tách cà phê nóng, một ly trà đá có ống hút và một túi giấy. Nhân viên đang chờ khách trả lời.",
    ),
    spots: [
      {
        x: 24, y: 79,
        question: l("店员要给蓝杯里的咖啡打包。你想在店里喝，怎么接话？", "The barista is about to pack the coffee in the blue cup. You’re staying. What do you say?", "Nhân viên định gói cà phê trong tách xanh mang đi. Bạn muốn uống tại quán thì nói thế nào?"),
        example: l("这杯我在这儿喝，给我把勺子就行。", "I’ll have this one here. I just need a spoon.", "Tách này tôi uống ở đây, cho tôi xin cái thìa là được."),
      },
      {
        x: 44, y: 70,
        question: l("店员问“要不要冰”，你只想要一点儿，怎么答？", "The barista asks if you want ice. You only want a little. What’s your answer?", "Nhân viên hỏi có lấy đá không. Bạn chỉ muốn một chút thì trả lời thế nào?"),
        example: l("要，少放点儿就好。", "Yes, just a little, please.", "Có, cho ít đá thôi nhé."),
      },
      {
        x: 64, y: 80,
        question: l("你准备骑车回去。装进纸袋前，提醒店员什么？", "You’re cycling back. What would you ask before the tea goes into the bag?", "Bạn đi xe đạp về. Trước khi bỏ trà vào túi giấy, bạn nhắc nhân viên điều gì?"),
        example: l("麻烦把冰茶的盖子盖紧点儿，路上别洒了。", "Could you put the lid on the iced tea nice and tight so it won’t spill?", "Phiền bạn đậy chặt nắp ly trà đá để đi đường khỏi đổ nhé."),
      },
    ],
  },
  "flower-count": {
    caption: l(
      "花店里，店主举着一小束粉色郁金香。旁边有一桶向日葵，柜台上摊着红丝带。",
      "The florist holds up a small bouquet of pink tulips. A bucket of sunflowers stands nearby, and a red ribbon lies across the counter.",
      "Chủ tiệm giơ một bó tulip hồng nhỏ lên. Bên cạnh có một xô hoa hướng dương, trên quầy trải một dải ruy băng đỏ.",
    ),
    spots: [
      {
        x: 38, y: 38,
        question: l("这束花有几枝？有的被挡住了，怎么问个准数？", "How many stems are in the bouquet? Some are hidden. Ask for the exact count.", "Bó này có mấy cành? Có cành bị che khuất, bạn hỏi số lượng chính xác thế nào?"),
        example: l("里面的我看不清，麻烦您帮我数一下，一共几枝？", "I can’t see the ones inside. Could you count them for me? How many altogether?", "Tôi không nhìn rõ bên trong. Phiền chị đếm giúp xem tổng cộng bao nhiêu cành nhé?"),
      },
      {
        x: 25, y: 83,
        question: l("两束花要送给不同的人，怎么让店主用丝带把它们分开？", "The bouquets are for two different people. How could the florist use ribbon to tell them apart?", "Hai bó hoa tặng hai người khác nhau. Bạn nhờ chủ tiệm dùng ruy băng để phân biệt thế nào?"),
        example: l("大的系红丝带，小的换个颜色吧。", "Please tie a red ribbon on the big one and use a different color on the small one.", "Bó lớn thắt nơ đỏ, bó nhỏ dùng màu khác nhé."),
      },
      {
        x: 85, y: 49,
        question: l("每束再加一枝向日葵。三束要从桶里拿几枝？", "Add one sunflower per bouquet. How many do you need for three bouquets?", "Thêm một cành hướng dương vào mỗi bó. Ba bó thì cần lấy mấy cành?"),
        example: l("一共拿三枝就够了，一束加一枝。", "Three in all will do, one for each bouquet.", "Lấy tổng cộng ba cành là đủ, mỗi bó thêm một cành."),
      },
    ],
  },
  "broken-call": {
    caption: l(
      "一个人按着耳机，正跟电脑屏幕上的人通话。桌上有橙色文件夹，窗外有一辆叉车。",
      "A man holds his headset while talking to the person on his laptop. An orange folder lies on the desk. There’s a forklift outside.",
      "Một người đang giữ tai nghe khi gọi video trên máy tính. Trên bàn có bìa hồ sơ màu cam, bên ngoài cửa có xe nâng.",
    ),
    spots: [
      {
        x: 27, y: 28,
        question: l("你调整了耳机，怎么让对方试试声音？", "You’ve adjusted the headset. How would you ask for a sound check?", "Bạn vừa chỉnh tai nghe. Bạn nhờ người kia thử âm thanh thế nào?"),
        example: l("我把声音调大了，您再说句话试试？", "I’ve turned it up. Could you try saying something?", "Tôi tăng âm lượng rồi. Anh chị thử nói lại một câu xem sao nhé?"),
      },
      {
        x: 84, y: 49,
        question: l("画面很清楚，可你只听见了半句话。怎么请对方再说一遍？", "You can see the caller clearly but only caught half the sentence. Ask her to repeat it.", "Hình rất rõ nhưng bạn chỉ nghe được nửa câu. Bạn nhờ cô ấy nói lại thế nào?"),
        example: l("我看得见您，声音有点断。刚说周几来着？", "I can see you, but the sound keeps cutting out. Which day did you say?", "Tôi thấy chị rồi, nhưng tiếng bị ngắt quãng. Chị vừa nói thứ mấy nhỉ?"),
      },
      {
        x: 48, y: 83,
        question: l("对方说文件“打……开”。你怎么确认她需不需要你再发一次？", "You caught 打…开 about a file. How do you check whether she needs another copy?", "Khi nói về tệp, bạn chỉ nghe được 打…开. Bạn hỏi sao để biết có cần gửi lại không?"),
        example: l("您那边能看到第一页吗？要不我拍张照发过去？", "Can you see the first page? Shall I send a photo of it?", "Chị thấy trang đầu không? Hay để tôi chụp ảnh gửi qua nhé?"),
      },
    ],
  },
  "boss-confirm-shipment": {
    caption: l(
      "仓库门口，白色货车里装了几箱货，旁边的托盘上还有纸箱。戴安全帽的人正在打电话。",
      "A white van outside the warehouse has boxes inside. More cartons sit on a pallet. A woman in a hard hat is on the phone.",
      "Trước cửa kho, xe tải trắng đã chất vài thùng hàng. Trên pa-lét vẫn còn thùng. Một phụ nữ đội mũ bảo hộ đang gọi điện.",
    ),
    spots: [
      {
        x: 20, y: 49,
        question: l("货已经装上车，客户就说“那到了吧”。你怎么解释进度？", "The boxes are in the van. The client assumes they’ve arrived. How do you explain the status?", "Hàng đã lên xe, khách tưởng hàng đã đến. Bạn giải thích tiến độ thế nào?"),
        example: l("这几箱刚装上车，车还没开呢。", "These boxes have just been loaded. The van hasn’t left yet.", "Mấy thùng này vừa được chất lên xe, xe còn chưa chạy."),
      },
      {
        x: 43, y: 74,
        question: l("看到车外的纸箱，客户问“是一车全走吗”。怎么说清分批安排？", "The client sees cartons outside the van. How do you explain that the order will ship in batches?", "Thấy thùng hàng ngoài xe, khách hỏi có gửi hết một chuyến không. Bạn giải thích việc chia đợt thế nào?"),
        example: l("咱们这单分两批。第一批十箱，剩下五箱的时间我再确认。", "We’re sending this order in two batches. Ten cartons go first. I’ll check the schedule for the other five.", "Đơn này chia làm hai đợt. Đợt đầu mười thùng, năm thùng còn lại tôi sẽ xác nhận lịch sau."),
      },
      {
        x: 74, y: 36,
        question: l("客户只听见“周五”。你会在电话里重读哪个词，怎么请他确认？", "The client only caught “Friday.” Which word would you stress on the call? Ask them to confirm.", "Khách chỉ nghe được “thứ Sáu”. Bạn sẽ nhấn từ nào qua điện thoại và nhờ khách xác nhận ra sao?"),
        example: l("中午前定好地址，周五才能发。您要的是周五到，对吗？", "We can ship Friday only if we have the address by noon. Do you need the goods to arrive Friday?", "Phải chốt địa chỉ trước trưa thì thứ Sáu mới gửi được. Anh chị cần nhận hàng vào thứ Sáu, đúng không ạ?"),
      },
    ],
  },
} satisfies Record<string, Picture>;
