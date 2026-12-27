import type { Line } from "./types.ts";
import type { Picture } from "./scenes.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const foodScenes = {
  "steamed-buns": {
    caption: l(
      "路边的早餐摊上，包子冒着热气。旁边有馒头、花卷、一杯豆浆和打包用的纸袋。",
      "Steaming baozi at a breakfast stall, with plain buns, scallion twists, soy milk and a paper bag to go.",
      "Bánh bao bốc khói ở quầy ăn sáng ven đường. Bên cạnh là màn thầu, bánh cuộn hành, sữa đậu nành và túi giấy mang đi.",
    ),
    spots: [
      {
        x: 20, y: 78,
        question: l("这一笼上面都有褶儿。你想知道哪种是甜的，怎么问？", "All the buns have pleats. Ask which ones are sweet.", "Bánh nào cũng có nếp gấp. Bạn hỏi chiếc nào nhân ngọt thế nào?"),
        example: l("老板，哪几个是豆沙馅儿的？", "Excuse me, which ones have sweet red bean filling?", "Cho em hỏi, những cái nào nhân đậu đỏ ạ?"),
      },
      {
        x: 49, y: 67,
        question: l("朋友指着花卷说“给我带个白的”。再指一指，怎么跟他确认？", "Your friend points at a twist and asks for a white one. Point and double-check.", "Bạn chỉ vào bánh cuộn rồi bảo mua cái màu trắng. Bạn chỉ lại và hỏi cho chắc thế nào?"),
        example: l("你要后面那个圆馒头，还是前面带葱花的花卷？", "The round mantou in the back or the scallion twist in front?", "Cậu muốn cái màn thầu tròn phía sau hay bánh cuộn hành phía trước?"),
      },
      {
        x: 76, y: 78,
        question: l("两只包子装一袋，豆浆留给自己。结账前怎么再说一遍？", "Both buns go in the same bag. The soy milk is for you. Confirm before paying.", "Hai bánh để chung một túi, sữa đậu nành bạn tự cầm. Trước khi trả tiền bạn dặn lại thế nào?"),
        example: l("包子装一块儿就行，豆浆我拿着喝。", "The buns can go together. I’ll carry the soy milk.", "Cho bánh chung một túi là được, sữa em cầm uống luôn."),
      },
    ],
  },
  "tea-house": {
    caption: l(
      "阳光照进茶楼，两人正聊得开心。青花茶壶旁摆着虾饺和烧卖。",
      "Two people chat in a sunlit tea house. Shrimp dumplings and siu mai sit next to a blue-and-white teapot.",
      "Hai người trò chuyện vui vẻ trong trà lâu ngập nắng. Cạnh ấm trà men lam là há cảo tôm và xíu mại.",
    ),
    spots: [
      {
        x: 15, y: 66,
        question: l("茶壶还热着，你想知道里面泡的是什么茶，怎么问外婆？", "The pot is still warm. Ask Grandma what tea is brewing.", "Ấm trà vẫn nóng. Bạn hỏi bà đang pha trà gì thế nào?"),
        example: l("外婆，这茶闻着好香，泡的是什么呀？", "Grandma, that smells lovely. What kind of tea is it?", "Bà ơi, trà thơm quá, bà pha trà gì thế ạ?"),
      },
      {
        x: 47, y: 73,
        question: l("虾饺还剩三只，两个人怎么分？", "Three shrimp dumplings left for two people. How would you share?", "Còn ba cái há cảo tôm cho hai người. Bạn chia thế nào?"),
        example: l("咱俩先一人一个，最后一个给您留着。", "One each for now. I’ll save the last one for you.", "Bà cháu mình mỗi người một cái trước, cái cuối cháu để phần bà."),
      },
      {
        x: 83, y: 73,
        question: l("旁边那笼黄皮的叫什么？怎么问问里面有没有虾？", "Name the dumplings with yellow wrappers. Ask whether there’s shrimp inside.", "Món vỏ vàng bên cạnh tên gì? Bạn hỏi xem nhân có tôm không thế nào?"),
        example: l("请问，这笼烧卖里也有虾吗？", "Excuse me, is there shrimp in the siu mai too?", "Cho hỏi xíu mại trong xửng này cũng có tôm ạ?"),
      },
    ],
  },
  "eight-cuisines": {
    caption: l(
      "厨师端来一盘青菜。桌上一边是撒着葱花的麻婆豆腐，另一边是尾巴翘起来的松鼠鳜鱼。",
      "A chef brings greens. Scallions top the mapo tofu on one side and a squirrel-shaped fish curves its tail up on the other.",
      "Đầu bếp mang ra một đĩa rau xanh. Một bên là đậu phụ Ma Bà rắc hành, bên kia là cá quế tạo hình con sóc với đuôi cong lên.",
    ),
    spots: [
      {
        x: 23, y: 74,
        question: l("朋友说“豆腐我能吃”，但他不吃肉。你要帮他问哪一句？", "Your friend eats tofu but avoids meat. What should you ask?", "Bạn của bạn ăn đậu phụ nhưng kiêng thịt. Bạn cần hỏi giúp câu nào?"),
        example: l("师傅，这盘麻婆豆腐里放肉末了吗？", "Chef, is there minced meat in this mapo tofu?", "Anh đầu bếp ơi, đĩa đậu phụ Ma Bà này có thịt băm không ạ?"),
      },
      {
        x: 45, y: 51,
        question: l("厨师手上这盘菜跟桌上两道菜配在一起怎么样？", "How would the dish in the chef’s hands go with the other two?", "Bạn thấy món đầu bếp đang cầm ăn cùng hai món trên bàn có hợp không?"),
        example: l("正好，吃两口清炒的青菜，换换口味。", "Perfect. A few bites of lightly stir-fried greens for a change.", "Vừa hay, ăn chút rau xào thanh nhẹ cho đổi vị."),
      },
      {
        x: 75, y: 72,
        question: l("这条鱼刚浇上汁儿。你觉得鱼皮吃起来会是什么口感？", "The sauce has just gone on the fish. What texture do you expect?", "Cá vừa được rưới sốt. Bạn đoán da cá ăn sẽ thế nào?"),
        example: l("趁热尝一口，外头应该还是脆的。", "Try it hot. The outside should still be crisp.", "Nếm lúc còn nóng đi, bên ngoài chắc vẫn giòn."),
      },
    ],
  },
  "hotpot-client": {
    caption: l(
      "江边两位客人围着鸳鸯锅。左边是牛肉卷，中间一锅红汤和清汤，右边摆着青菜和金针菇。",
      "Two diners share a split hot pot by the river. Beef rolls are on the left, red and clear broths in the center, greens and enoki on the right.",
      "Hai người dùng lẩu hai ngăn bên sông. Bên trái là bò cuộn, giữa là hai loại nước lẩu đỏ và trong, bên phải có rau và nấm kim châm.",
    ),
    spots: [
      {
        x: 12, y: 74,
        question: l("牛肉卷端上来了，怎么请店员再拿一双专门夹生肉的筷子？", "The beef rolls have arrived. Ask for chopsticks just for the raw meat.", "Bò cuộn vừa được mang ra. Bạn xin thêm đôi đũa riêng để gắp thịt sống thế nào?"),
        example: l("麻烦再给我们一双筷子，单独夹生肉用。", "Could we have another pair of chopsticks just for the raw meat?", "Cho chúng tôi xin thêm một đôi đũa để gắp riêng thịt sống ạ."),
      },
      {
        x: 52, y: 70,
        question: l("两种汤底都在冒泡。客人问哪边不辣，你怎么指给他看？", "Both broths are bubbling. Point out the side without chili.", "Cả hai bên đều đang sôi. Khách hỏi bên nào không cay, bạn chỉ thế nào?"),
        example: l("您看，靠牛肉这边是清汤，咱们先尝这边吧。", "See the side by the beef? That’s the clear broth. Let’s start there.", "Bên gần đĩa thịt bò là nước trong, mình thử bên này trước nhé."),
      },
      {
        x: 88, y: 63,
        question: l("客人想把金针菇放进锅里。你想留一半给另一边，怎么说？", "Your guest is about to add the enoki. Ask to save half for the other side.", "Khách định thả nấm kim châm vào nồi. Bạn muốn để một nửa cho ngăn kia thì nói sao?"),
        example: l("咱们一边放一半，您看行吗？", "Shall we put half in each side?", "Mình chia đôi, mỗi bên một nửa được không ạ?"),
      },
    ],
  },
  "boss-xian-snacks": {
    caption: l(
      "钟楼亮灯了。桌上有肉夹馍、汽水和一碗凉皮，客人身旁立着一只红色行李箱。",
      "The bell tower is lit up. Roujiamo, soda and a bowl of liangpi are on the table. A red suitcase stands by the guest.",
      "Tháp chuông đã lên đèn. Trên bàn có bánh kẹp thịt, nước ngọt và một bát liangpi. Cạnh khách là chiếc va li đỏ.",
    ),
    spots: [
      {
        x: 21, y: 80,
        question: l("肉夹馍里能看见一块块肉，怎么向客户介绍这个“馍”？", "You can see the meat inside. How would you explain the bread to your guest?", "Thấy rõ từng miếng thịt trong bánh. Bạn giới thiệu phần vỏ bánh với khách thế nào?"),
        example: l("这个圆饼就叫馍，趁热吃，外面香香脆脆的。", "That round flatbread is called mo. It’s fragrant and crisp when warm.", "Bánh tròn này gọi là mó, ăn nóng thì lớp ngoài vừa thơm vừa giòn."),
      },
      {
        x: 66, y: 78,
        question: l("这碗凉皮看着红油不少，客户只想尝一小口。你会怎么建议？", "There’s quite a bit of chili oil. Your guest wants just a taste. What do you suggest?", "Bát mì lạnh có vẻ nhiều dầu ớt. Khách chỉ muốn nếm một chút. Bạn gợi ý gì?"),
        example: l("要不先别拌开？我拿双公筷，给您夹一点儿没沾辣油的。", "Shall we leave it unmixed? I can use serving chopsticks to take some without chili oil.", "Khoan trộn nhé? Tôi lấy đũa chung gắp cho anh chị một ít chưa dính dầu ớt."),
      },
      {
        x: 91, y: 65,
        question: l("看到行李箱，想起客户还要赶高铁。你准备怎么收尾？", "The suitcase reminds you of the train. How do you wrap up?", "Nhìn va li, bạn nhớ khách còn phải kịp tàu cao tốc. Bạn kết thúc bữa ăn thế nào?"),
        example: l("车快到门口了，我去结账。您看还有什么要带走的？", "Our ride is almost here. I’ll pay. Anything you’d like to take with you?", "Xe sắp đến cửa rồi, tôi đi tính tiền. Anh chị còn muốn mang gì theo không ạ?"),
      },
    ],
  },
} satisfies Record<string, Picture>;
