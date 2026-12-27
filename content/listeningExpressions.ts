import type { Expression } from "./expressions.ts";
import type { Line } from "./types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const listeningExpressions = {
  "lobby-greeting": [
    {
      kind: "习语", term: "打个照面", listener: "新同事",
      cue: l("朋友问你跟门口那个人熟不熟。你们只匆匆见过一次，怎么说？", "A friend asks if you know the person at the door. You’ve met just once, briefly.", "Một người bạn hỏi xem bạn có quen người ở cửa không. Hai người chỉ gặp thoáng qua một lần. Bạn nói sao?"),
      spoken: l("没聊过，就进门的时候打个照面。", "We haven’t talked. We just saw each other in passing at the door.", "Chưa nói chuyện đâu, lúc vào cửa chỉ gặp nhau thoáng qua thôi."),
      usage: l("常用来说明碰过面，但不一定认识。", "You crossed paths but may not know each other.", "Dùng khi từng gặp mặt nhưng chưa chắc đã quen."),
      retell: l("咱们上次在门口见过，还没来得及自我介绍。", "We met at the door last time but didn’t get to introduce ourselves.", "Lần trước mình gặp nhau ở cửa mà chưa kịp giới thiệu."),
    },
    {
      kind: "习语", term: "自来熟", listener: "新朋友",
      cue: l("第一次来上课就能跟每个人聊起来。跟朋友怎么形容自己？", "You chat easily with everyone on your first day. Describe yourself to a friend.", "Buổi đầu đi học bạn đã bắt chuyện được với mọi người. Bạn tự tả mình thế nào?"),
      spoken: l("我这人有点儿自来熟，见谁都能聊两句。", "I warm up to people fast. I can chat with just about anyone.", "Mình thuộc kiểu mới gặp đã như quen, gặp ai cũng nói được vài câu."),
      usage: l("说自己像在开玩笑。说别人时，也可能让人觉得你嫌他太热情。", "It can be playful about yourself. About others, it can sound like they’re too familiar.", "Tự nói về mình thì nghe vui. Nói về người khác có thể thành chê họ quá suồng sã."),
      retell: l("我挺喜欢跟人聊天的。你喜欢画什么？", "I enjoy talking to people. What do you like to draw?", "Mình thích trò chuyện lắm. Bạn thích vẽ gì?"),
    },
  ],
  "cafe-here": [
    {
      kind: "习语", term: "老样子", listener: "店员",
      cue: l("熟悉你的店主又问今天喝什么。你想跟往常一样点，怎么说？", "The owner knows your order. Ask for what you always get.", "Chủ quán quen hỏi hôm nay uống gì. Bạn muốn gọi như mọi lần thì nói sao?"),
      spoken: l("还是老样子，一杯热拿铁。", "The usual, a hot latte.", "Vẫn như mọi khi, một ly latte nóng."),
      usage: l("老顾客和熟悉的店员之间很常用。换了人，直接说饮料和冰量。", "This works with staff who know you. With someone new, specify the drink and ice.", "Hay dùng với nhân viên quen. Gặp người mới thì gọi rõ món và lượng đá."),
      retell: l("一杯热拿铁，不加糖，在这儿喝。", "One hot latte, no sugar, for here.", "Một ly latte nóng không đường, uống ở đây."),
    },
    {
      kind: "习语", term: "顺手", listener: "同事",
      cue: l("朋友正要去咖啡店。想请他捎杯茶，又不想让他特地跑一趟。", "A friend is on the way to the café. Ask for tea without asking for a special trip.", "Bạn sắp ghé quán cà phê. Nhờ mua hộ ly trà mà không để bạn phải đi riêng một chuyến."),
      spoken: l("你要是去那家店，顺手帮我带杯茶呗。", "If you’re going there, could you grab me a tea while you’re at it?", "Nếu cậu ghé quán đó thì tiện mua giúp mình ly trà nhé."),
      usage: l("只适合对方本来就方便的时候。“呗”适合熟人。", "Use it when it’s easy for them. 呗 sounds casual and familiar.", "Chỉ dùng khi người kia vốn đã tiện làm việc đó. 呗 hợp với người quen."),
      retell: l("你过去的话，方便帮我带杯茶吗？忙的话就算了。", "If you go, could you get me a tea? No worries if you’re busy.", "Nếu có ghé, bạn mua giúp mình ly trà được không? Bận thì thôi nhé."),
    },
  ],
  "flower-count": [
    {
      kind: "成语", term: "心里有数", listener: "店主",
      cue: l("朋友还没定桌数。你想先估个费用，怎么解释为什么要问价？", "Your friend hasn’t settled the table count. Explain why you’d still like a price.", "Bạn của bạn chưa chốt số bàn. Bạn giải thích thế nào về việc muốn hỏi giá trước?"),
      spoken: l("我先问问一束多少钱，心里有数就行。", "I’ll just check the price per bouquet to get a rough idea.", "Mình hỏi giá một bó trước để áng chừng là được."),
      usage: l("这里表示对费用有个概念。对方还需要听到明确数量才能接单。", "Here it means having a rough idea of the cost. You still need a firm quantity to order.", "Ở đây là nắm sơ bộ chi phí. Khi đặt vẫn phải chốt số lượng cụ thể."),
      retell: l("我先问个价，等桌数定了再下单。", "I’d like a quote first. I’ll order once we know the table count.", "Cho tôi hỏi giá trước, chốt số bàn rồi tôi đặt sau."),
    },
    {
      kind: "习语", term: "差不离", listener: "同事",
      cue: l("朋友挑了两束差不多大的花，问你是不是一样大。你没量过，怎么答？", "Two bouquets look about the same size. Answer a friend without claiming you measured them.", "Hai bó hoa trông gần bằng nhau. Bạn chưa đo thì trả lời bạn mình thế nào?"),
      spoken: l("我看这两束差不离，摆哪桌都行。", "They look about the same to me. Either table will do.", "Mình thấy hai bó xấp xỉ nhau, để bàn nào cũng được."),
      usage: l("有些地方常说，意思是差不多。谈订单数量时要改说确数。", "A regional way to say about the same. Use exact figures for an order.", "Ở một số nơi câu này có nghĩa là gần như nhau. Chốt đơn thì cần con số cụ thể."),
      retell: l("两束都是八枝，我刚数过。", "Both bouquets have eight stems. I just counted.", "Mỗi bó đều tám cành, tôi vừa đếm rồi."),
    },
  ],
  "broken-call": [
    {
      kind: "成语", term: "断断续续", listener: "客户",
      cue: l("对方的声音一会儿有一会儿没有，你能听到几个字。跟同事怎么说？", "The voice cuts in and out. Tell a coworker you can catch a few words.", "Tiếng lúc có lúc không, bạn chỉ nghe được vài chữ. Báo với đồng nghiệp thế nào?"),
      spoken: l("你那边声音断断续续的，我只听见了最后几个字。", "Your audio keeps cutting out. I only caught the last few words.", "Tiếng bên bạn cứ chập chờn, mình chỉ nghe được mấy chữ cuối."),
      usage: l("表示时有时无。能听见一部分时，说出漏了哪一段更好。", "Use it for something intermittent. Mention which part you missed.", "Diễn tả tình trạng lúc có lúc không. Nên nói rõ mình bị lỡ đoạn nào."),
      retell: l("刚才报数量的时候声音断了，麻烦您再说一次。", "The sound cut out as you gave the quantity. Could you repeat it?", "Vừa rồi bị mất tiếng lúc anh chị nói số lượng. Phiền anh chị nhắc lại ạ."),
    },
    {
      kind: "网络用语", term: "掉线", listener: "主管",
      cue: l("视频会突然断了，你刚重新进来。跟同事说一声。", "You’ve just rejoined a video call after a disconnect. Let the team know.", "Bạn vừa vào lại cuộc họp sau khi bị mất kết nối. Báo cho đồng nghiệp một tiếng."),
      spoken: l("我刚掉线了，你们说到哪儿了？", "I just got disconnected. Where were we?", "Mình vừa bị rớt mạng, mọi người nói đến đâu rồi?"),
      usage: l("这里指连接断开。只有画面停一下，也可以说“卡了一下”。", "This means a lost connection. If the image just froze, say 卡了一下.", "Ở đây là mất kết nối. Nếu chỉ đứng hình một lúc thì nói 卡了一下."),
      retell: l("我已经重新连上了。能再确认一下刚才的安排吗？", "I’m connected again. Could we confirm the plan once more?", "Tôi kết nối lại rồi. Mình xác nhận lại kế hoạch vừa trao đổi được không ạ?"),
    },
  ],
  "boss-confirm-shipment": [
    {
      kind: "习语", term: "把话说死", listener: "客户",
      cue: l("车还没约好，同事就想答应周五一定到。私下怎么提醒他？", "The truck isn’t booked. A colleague wants to promise Friday arrival. What would you say privately?", "Chưa đặt được xe mà đồng nghiệp muốn hứa thứ Sáu chắc chắn đến. Bạn nhắc riêng thế nào?"),
      spoken: l("先别把话说死，问问司机几点能到。", "Let’s not make a firm promise yet. Check the arrival time with the driver.", "Khoan hứa chắc, hỏi tài xế xem mấy giờ tới được đã."),
      usage: l("熟人之间提醒对方别说得太绝对。跟客户直接交代进展和下一步。", "This cautions someone you know against overcommitting. Give a client facts and next steps.", "Dùng để nhắc người quen đừng nói chắc quá. Với khách, hãy nêu tiến độ và bước tiếp theo."),
      retell: l("车还在安排中，下午三点前我把进展告诉您。", "We’re arranging the truck. I’ll update you before 3 pm.", "Bên tôi đang sắp xếp xe và sẽ báo tiến độ trước ba giờ chiều."),
    },
    {
      kind: "习语", term: "分两拨", listener: "客户",
      cue: l("十箱先走，五箱后走。跟仓库的同事怎么说最省事？", "Ten boxes go first, then five. Say it briefly to the warehouse team.", "Mười thùng đi trước, năm thùng đi sau. Nói gọn với đồng nghiệp ở kho thế nào?"),
      spoken: l("这批货分两拨走，先十箱，后五箱。", "It’s going out in two lots, ten boxes first and five later.", "Lô này đi hai đợt, mười thùng trước, năm thùng sau."),
      usage: l("“拨”口语里常用来分组。跟客户说“分两批发”，把每批的时间和数量说清楚。", "拨 is conversational. With clients, use 批 and specify the timing and quantity for each shipment.", "拨 là cách nói thân mật để chia nhóm. Với khách, dùng 批 và nói rõ lịch cùng số lượng từng đợt."),
      retell: l("我们分两批发。第一批十箱，第二批五箱，时间我再跟您确认。", "We’ll ship in two batches, ten boxes and then five. I’ll confirm the dates with you.", "Chúng tôi gửi hai đợt, đợt đầu mười thùng, đợt sau năm thùng. Tôi sẽ xác nhận lại lịch với anh chị."),
    },
  ],
} satisfies Record<string, [Expression, Expression]>;
