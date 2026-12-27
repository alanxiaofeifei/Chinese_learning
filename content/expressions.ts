import { foodExpressions } from "./foodExpressions.ts";
import { listeningExpressions } from "./listeningExpressions.ts";
import type { Line } from "./types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export const kinds = {
  习语: l("习语", "Everyday phrases", "Quán ngữ"),
  成语: l("成语", "Idioms", "Thành ngữ"),
  俗语: l("俗语", "Proverbs", "Tục ngữ"),
  歇后语: l("歇后语", "Two-part sayings", "Câu hai vế"),
  流行表达: l("流行表达", "Popular phrases", "Cách nói thịnh hành"),
  网络用语: l("网络用语", "Internet slang", "Tiếng lóng trên mạng"),
};

export const listeners = {
  主管: l("主管", "your supervisor", "cấp trên"),
  医生: l("医生", "a doctor", "bác sĩ"),
  同事: l("同事", "a colleague", "đồng nghiệp"),
  客户: l("客户", "a customer", "khách hàng"),
  室友: l("室友", "your roommate", "bạn cùng phòng"),
  家人: l("家人", "your family", "người nhà"),
  小朋友: l("小朋友", "a child", "một em nhỏ"),
  店主: l("店主", "the owner", "chủ cửa hàng"),
  店员: l("店员", "a shop assistant", "nhân viên cửa hàng"),
  手艺人: l("手艺人", "the craftsperson", "nghệ nhân"),
  接班同事: l("接班同事", "the next shift", "đồng nghiệp ca sau"),
  新同事: l("新同事", "a new coworker", "đồng nghiệp mới"),
  新朋友: l("新朋友", "a new friend", "người bạn mới"),
  朋友: l("朋友", "a friend", "bạn bè"),
  来宾: l("来宾", "a guest", "khách mời"),
  游客: l("游客", "a visitor", "du khách"),
  群友: l("群友", "the group chat", "mọi người trong nhóm"),
  老师: l("老师", "a teacher", "thầy cô"),
  观众: l("观众", "your audience", "khán giả"),
  邻居: l("邻居", "a neighbor", "hàng xóm"),
  长辈: l("长辈", "an elder", "người lớn tuổi"),
  骑手: l("骑手", "the courier", "người giao hàng"),
};

export interface Expression {
  kind: keyof typeof kinds;
  term: string;
  listener: keyof typeof listeners;
  cue: Line;
  spoken: Line;
  usage: Line;
  retell: Line;
}

/** 每课两张可选的口语卡。待改清单引用课内序号，发布后保持顺序。 */
export const EXPRESSIONS: Record<string, readonly [Expression, Expression]> = {
  // 1 楼
  "how-was-today": [
    {
      kind: "习语", term: "连轴转", listener: "主管",
      cue: l("今天从早忙到晚，朋友问你怎么没回消息。你怎么解释？", "A friend asks why you went quiet on such a busy day. What do you say?", "Cả ngày bận túi bụi, bạn bè hỏi sao bạn không trả lời. Bạn giải thích thế nào?"),
      spoken: l("我从早上就连轴转，这会儿才坐下。", "I've been going nonstop since this morning. I just sat down.", "Từ sáng tới giờ mình bận tối mắt, giờ mới được ngồi xuống."),
      usage: l("一直忙，没空歇。说自己的状态很自然。", "You kept going without a break. Natural when talking about yourself.", "Bận liên tục, không nghỉ được. Dùng để kể về mình rất tự nhiên."),
      retell: l("我刚把今天这批订单处理完，现在可以回电话了。", "I've just finished today's orders. I can call back now.", "Em vừa xử lý xong đơn hôm nay, giờ em gọi lại được rồi ạ."),
    },
    {
      kind: "流行表达", term: "班味儿", listener: "家人",
      cue: l("下班约朋友吃饭，一坐下你又说起报表。怎么拿自己开个玩笑？", "You start talking spreadsheets at dinner with a friend. Make a joke about yourself.", "Đi ăn với bạn sau giờ làm mà vừa ngồi xuống đã nhắc báo cáo. Bạn tự trêu mình thế nào?"),
      spoken: l("我这班味儿也太重了，吃饭还在聊报表。", "I really can't switch off. Here I am talking spreadsheets over dinner.", "Đúng là mình bị công việc ám quá rồi, ăn cơm mà vẫn nói chuyện báo cáo."),
      usage: l("工作状态带到了生活里。自嘲合适，别拿来评价同事。", "Work mode follows you home. Joke about yourself, not a coworker.", "Tan làm mà đầu vẫn còn ở công ty. Nên tự trêu, đừng chê đồng nghiệp."),
      retell: l("我脑子里还想着工作呢，咱们聊点别的吧。", "I'm still thinking about work. Let's talk about something else.", "Đầu óc con vẫn còn nghĩ tới việc công ty. Mình nói chuyện khác đi ạ."),
    },
  ],
  "what-to-eat": [
    {
      kind: "网络用语", term: "真香", listener: "长辈",
      cue: l("刚说不吃榴莲，尝一口又想要一块。怎么承认自己改主意了？", "You said no to durian, then wanted seconds. Admit you changed your mind.", "Vừa bảo không ăn sầu riêng mà thử một miếng lại muốn ăn thêm. Bạn nói sao?"),
      spoken: l("刚才谁说不吃来着？真香！再给我一块。", "Who said they wouldn't have any? I take it back! One more piece, please.", "Ai vừa bảo không ăn nhỉ? Cho mình rút lời, ngon quá! Thêm miếng nữa đi."),
      usage: l("网上常用来笑自己前后态度大变，也能说买东西。", "A playful online reversal of your own opinion, even about a purchase.", "Cách nói vui trên mạng khi tự đổi ý hẳn, kể cả lúc mua đồ."),
      retell: l("我原来不敢吃，尝了才知道这么好吃。", "I was afraid to try it. Turns out it's delicious.", "Lúc đầu cháu không dám ăn, thử rồi mới biết ngon thế ạ."),
    },
    {
      kind: "成语", term: "众口难调", listener: "同事",
      cue: l("六个人点菜，有人怕辣，有人只吃辣。怎么说出你的为难？", "Six diners, six tastes. Some love chili, others can't take it. Explain the dilemma.", "Sáu người gọi món, người sợ cay, người lại chỉ thích ăn cay. Bạn nói sao cho thấy cái khó?"),
      spoken: l("真是众口难调，要不咱们点个鸳鸯锅？", "It's hard to please everyone. How about a split hot pot?", "Đúng là khó chiều hết mọi người. Hay mình gọi lẩu hai ngăn?"),
      usage: l("很难让所有人满意。后面接个办法，听着更体贴。", "It's hard to suit every taste. Offer an option so you sound considerate.", "Khó làm ai cũng hài lòng. Đề xuất thêm một cách thì nghe chu đáo hơn."),
      retell: l("咱们点一半辣的、一半不辣的，行吗？", "Shall we order half spicy and half mild?", "Mình gọi một nửa cay, một nửa không cay nhé?"),
    },
  ],
  "at-home": [
    {
      kind: "歇后语", term: "小葱拌豆腐——一清二白", listener: "室友",
      cue: l("室友说水电费没算清楚。你把每笔账摊开，怎么接下半句？", "A roommate questions the bills. Finish the saying as you show each payment.", "Bạn cùng nhà bảo tiền điện nước chưa rõ. Bạn đưa từng khoản ra rồi nối vế sau thế nào?"),
      spoken: l("咱俩这笔账，那可是小葱拌豆腐——一清二白。", "Our accounts are as clear as day. Every penny is there.", "Tiền nong của hai đứa mình rõ ràng từng đồng."),
      usage: l("葱青、豆腐白。“青”和“清”同音，这里说账目清楚。", "Green onion and white tofu. “Green” sounds like “clear” in Mandarin. Here the accounts are clear.", "Hành xanh, đậu trắng. Chữ “xanh” và “rõ” đồng âm trong tiếng Trung. Ở đây là tiền nong rõ ràng."),
      retell: l("上个月的水费和电费分开记了，你看这两行。", "I listed last month's water and electricity separately. See these two lines.", "Tháng trước mình ghi riêng tiền nước và tiền điện. Bạn xem hai dòng này nhé."),
    },
    {
      kind: "成语", term: "手忙脚乱", listener: "家人",
      cue: l("锅开了，门铃响了，孩子又喊你。你会怎么跟朋友形容刚才那阵子？", "The pot boils, the bell rings and a child calls you. Describe the scramble to a friend.", "Nồi sôi, chuông cửa reo, con lại gọi. Bạn kể với bạn bè lúc đó mình thế nào?"),
      spoken: l("刚才我手忙脚乱的，差点把盐放了两遍。", "I got so flustered I nearly salted it twice.", "Nãy mình luống cuống suýt nêm muối hai lần."),
      usage: l("几件事挤在一起，忙得没了条理。讲糗事时常用。", "You lose track when things pile up. Handy for telling a funny mishap.", "Nhiều việc dồn lại khiến mình cuống cả lên. Hay dùng khi kể chuyện dở khóc dở cười."),
      retell: l("刚才一下来了好几件事，我都忘了放没放盐。", "Everything happened at once. I couldn't remember if I'd added salt.", "Nãy mấy việc đến cùng lúc, con quên mất đã cho muối chưa."),
    },
  ],
  "shift-handover": [
    {
      kind: "习语", term: "打个招呼", listener: "接班同事",
      cue: l("剩下两箱要复核。你想让搭档提前告诉下一班，怎么说？", "Two boxes need rechecking. Ask your teammate to let the next shift know early.", "Còn hai thùng cần kiểm tra lại. Bạn nhờ người làm cùng báo trước cho ca sau thế nào?"),
      spoken: l("你先跟晚班打个招呼，这两箱还不能发。", "Give the night shift a heads-up that these two boxes can't go out yet.", "Bạn báo trước cho ca tối là hai thùng này chưa được gửi đi nhé."),
      usage: l("这里是提前说一声。交接时还要讲清要做什么。", "Here it means giving notice. State the action clearly at handover.", "Ở đây là báo trước một tiếng. Khi bàn giao cần nói rõ việc phải làm."),
      retell: l("这两箱请先别发，复核完我再通知你。", "Please hold these two boxes. I'll let you know after the second check.", "Hai thùng này khoan gửi nhé. Kiểm tra lại xong mình sẽ báo bạn."),
    },
    {
      kind: "成语", term: "一目了然", listener: "新同事",
      cue: l("你把交接表分成“做完了”和“还要做”两栏。同事问为什么要改，怎么回答？", "You split the sheet into done and pending. Why make that change?", "Bạn chia bảng bàn giao thành hai cột đã xong và cần làm. Đồng nghiệp hỏi vì sao, bạn trả lời thế nào?"),
      spoken: l("这么一分，哪些还没做就一目了然了。", "This way you can see at a glance what's still open.", "Chia thế này thì nhìn một cái là biết còn việc gì chưa làm."),
      usage: l("一眼就看明白。适合说图表或标记很清楚。", "Clear at a glance. Use it for a chart or label that's easy to read.", "Nhìn là hiểu ngay. Hợp khi nói về bảng biểu hay ký hiệu rõ ràng."),
      retell: l("左边是做完的，右边这三项得接着做。", "The left side is done. Please continue with these three on the right.", "Bên trái là việc đã xong, ba mục bên phải cần làm tiếp."),
    },
  ],
  "boss-line-tour": [
    {
      kind: "俗语", term: "百闻不如一见", listener: "来宾",
      cue: l("听了三次介绍，今天终于亲眼看到整条线。你怎么跟带路的人感叹？", "After three briefings you finally see the line. Say something to the guide.", "Nghe giới thiệu ba lần, hôm nay bạn mới tận mắt thấy cả dây chuyền. Bạn cảm thán thế nào?"),
      spoken: l("真是百闻不如一见，站在这儿才明白怎么转弯的。", "Seeing really is believing. Now I can see how it goes around the bend.", "Đúng là trăm nghe không bằng một thấy. Đứng đây mới hiểu dây chuyền rẽ thế nào."),
      usage: l("亲眼看比听人说更明白。参观时可以用来夸现场。", "Seeing can explain more than hearing. A warm comment on a tour.", "Tận mắt thấy thì dễ hiểu hơn nghe kể. Có thể dùng để khen lúc tham quan."),
      retell: l("您站在这条线外看，能看清箱子怎么转过去。", "From outside this line you can see how the boxes turn.", "Anh chị đứng ngoài vạch này sẽ thấy rõ thùng hàng đi qua khúc cua thế nào."),
    },
    {
      kind: "习语", term: "卖个关子", listener: "客户",
      cue: l("参观前，朋友问哪一站最有意思。你想留个小惊喜，怎么说？", "A friend wants to know the best stop on the tour. Keep it a surprise.", "Trước khi đi xem, bạn bè hỏi chỗ nào thú vị nhất. Bạn giữ bất ngờ thế nào?"),
      spoken: l("先卖个关子，走到最后一站你就知道了。", "I'll keep you in suspense. You'll see at the last stop.", "Cho mình giữ bí mật chút nhé, tới điểm cuối bạn sẽ biết."),
      usage: l("故意晚点揭晓，活跃气氛。安全和进度信息要直说。", "Save a surprise for later. Be direct about safety and schedules.", "Cố ý để lát nữa mới bật mí cho vui. Thông tin an toàn và tiến độ cần nói thẳng."),
      retell: l("最后一站有个现场演示，我带您过去看看。", "There's a live demo at the final stop. Let me show you.", "Điểm cuối có phần trình diễn tại chỗ. Mời anh chị đi cùng tôi."),
    },
  ],
  // 2 楼
  "weekend": [
    {
      kind: "流行表达", term: "搭子", listener: "长辈",
      cue: l("周六想找人爬山，只约这一次也行。怎么在群里招呼？", "You want company for a Saturday hike, even just this once. Ask in a group chat.", "Thứ bảy bạn muốn tìm người leo núi cùng, đi một lần cũng được. Bạn rủ trong nhóm thế nào?"),
      spoken: l("周六想找个爬山搭子，早上八点出发，有人来吗？", "Looking for a hiking buddy this Saturday. Leaving at eight. Anyone in?", "Thứ bảy mình tìm bạn leo núi cùng, tám giờ sáng xuất phát. Ai đi không?"),
      usage: l("一起做某件事的伙伴，不一定是很熟的朋友。常放在活动名后。", "A companion for an activity, not necessarily a close friend. Put the activity first.", "Người cùng làm một việc, chưa chắc đã thân. Thường đặt tên hoạt động lên trước."),
      retell: l("我想找个人周六一起去爬山，一个人去有点闷。", "I'd like some company on Saturday's hike. Going alone feels a bit dull.", "Cháu muốn tìm người đi leo núi cùng vào thứ bảy, đi một mình hơi buồn ạ."),
    },
    {
      kind: "习语", term: "说走就走", listener: "同事",
      cue: l("上午还没计划，下午已经在海边了。你怎么给这趟旅行起个名字？", "No plan in the morning, at the beach by afternoon. What do you call this trip?", "Sáng chưa có kế hoạch, chiều đã ở biển. Bạn gọi chuyến đi này là gì?"),
      spoken: l("这趟真是说走就走，连换洗衣服都没带。", "What a spur-of-the-moment trip! We didn't even pack a change of clothes.", "Chuyến này đúng kiểu nói đi là đi, đồ thay cũng chẳng mang."),
      usage: l("刚有念头就出发。说旅行很常见，语气轻快。", "Leaving as soon as the idea strikes. A lighthearted way to talk about travel.", "Vừa có ý định là lên đường. Hay dùng để kể chuyện đi chơi với giọng vui vẻ."),
      retell: l("我们临时决定去海边，当天下午就到了。", "We decided on the spot to go to the coast and got there that afternoon.", "Chúng mình quyết định đi biển vào phút chót, chiều hôm đó đã tới nơi."),
    },
  ],
  "wechat-tone": [
    {
      kind: "网络用语", term: "蹲一个", listener: "同事",
      cue: l("群里有人说晚点发路线图。你也想要一份，怎么轻松地接话？", "Someone will post a map later. Show you're waiting for it too.", "Có người bảo lát nữa sẽ gửi bản đồ vào nhóm. Bạn nói sao cho vui là mình cũng muốn xem?"),
      spoken: l("我也来蹲一个，周末正好用得上。", "Count me in, I'll be waiting for that. It'll come in handy this weekend.", "Mình cũng vào hóng một suất, đúng lúc cuối tuần cần dùng."),
      usage: l("在评论区等后续。只表期待，工作上需要回复就说清时间。", "Waiting for an update in a thread. For a work request, state the deadline.", "Chờ tin tiếp theo trong phần bình luận. Khi làm việc cần nói rõ hạn trả lời."),
      retell: l("路线图做好后，麻烦今天下班前也发我一份。", "Please send me a copy of the map before you finish today.", "Làm xong sơ đồ đường đi, bạn gửi mình một bản trước khi tan làm hôm nay nhé."),
    },
    {
      kind: "习语", term: "回头再说", listener: "朋友",
      cue: l("手上正忙，朋友约你吃饭。怎样先缓一缓，又不让对方一直等？", "You're busy when a friend invites you to dinner. Buy some time without leaving them hanging.", "Đang bận thì bạn rủ đi ăn. Bạn hẹn trả lời sau thế nào để người ta khỏi chờ mãi?"),
      spoken: l("我这儿还没忙完，咱们回头再说？我五点给你准信儿。", "Can we come back to this? I'm still tied up. I'll confirm by five.", "Mình vẫn đang bận, lát nói tiếp nhé? Năm giờ mình trả lời chắc chắn."),
      usage: l("改天或晚点再谈。单独回这四个字有时像在推脱。", "Talk about it later. On its own it can sound like a brush-off.", "Để sau bàn tiếp. Chỉ nhắn bốn chữ này đôi khi nghe như muốn từ chối khéo."),
      retell: l("我现在还定不下来，五点前告诉你去不去。", "I'm not sure yet. I'll let you know by five if I can make it.", "Giờ mình chưa chắc, trước năm giờ mình báo bạn có đi được không nhé."),
    },
  ],
  "small-talk": [
    {
      kind: "成语", term: "寸步难行", listener: "主管",
      cue: l("车在路口停了快二十分钟。朋友问路上怎么样，你会怎么夸张一点说？", "Traffic hasn't moved in almost twenty minutes. Exaggerate a little for a friend.", "Xe đứng ở ngã tư gần hai mươi phút. Bạn nói hơi quá với bạn bè thế nào?"),
      spoken: l("这边堵得寸步难行，我还在刚才那个路口呢。", "Traffic's at a standstill. I'm still at the same intersection.", "Bên này tắc đến mức không nhích nổi, mình vẫn ở ngay ngã tư lúc nãy."),
      usage: l("一步也走不了。说堵车可以夸张，报到达时间要具体。", "You can barely move. Fine for venting, but give a clear arrival estimate at work.", "Không nhích nổi một bước. Có thể nói quá khi than kẹt xe, còn báo giờ đến thì cần cụ thể."),
      retell: l("路上堵车，我估计还得二十分钟才能到。", "I'm stuck in traffic. I expect it'll take another twenty minutes.", "Đường đang tắc, em nghĩ khoảng hai mươi phút nữa mới tới ạ."),
    },
    {
      kind: "俗语", term: "六月的天，说变就变", listener: "邻居",
      cue: l("夏天刚出太阳就下大雨。电梯里碰到熟人，你怎么搭句话？", "A sunny summer day turns into a downpour. Start a chat in the lift.", "Trời hè vừa nắng đã mưa to. Bạn bắt chuyện với người quen trong thang máy thế nào?"),
      spoken: l("六月的天，说变就变。您带伞了吗？", "Summer weather changes in a flash. Did you bring an umbrella?", "Trời tháng sáu thay đổi nhanh thật. Bác có mang ô không ạ?"),
      usage: l("说夏天天气变得快。拿它说人的脾气容易让人不舒服。", "Summer weather turns quickly. Comparing someone's temper to it can offend.", "Nói thời tiết mùa hè thay đổi nhanh. Dùng để nói tính ai đó dễ làm họ phật ý."),
      retell: l("刚才还出太阳呢，现在下这么大，您要伞吗？", "It was sunny a moment ago. It's pouring now. Do you need an umbrella?", "Lúc nãy còn nắng mà giờ mưa to quá, bác cần ô không ạ?"),
    },
  ],
  "describe-defect": [
    {
      kind: "习语", term: "看走眼", listener: "主管",
      cue: l("灯下像条划痕，换个角度才发现是反光。你怎么跟搭档承认判断错了？", "A scratch turns out to be a reflection. Admit your mistake to a teammate.", "Tưởng là vết xước, đổi góc mới thấy là ánh phản chiếu. Bạn nhận mình nhìn nhầm thế nào?"),
      spoken: l("刚才我看走眼了，那道亮线是反光。", "My eyes fooled me. That bright line was a reflection.", "Nãy mình nhìn nhầm rồi, vệt sáng đó là ánh phản chiếu."),
      usage: l("看错了，判断失误。自己承认比当面说别人更委婉。", "You misjudged what you saw. Gentler about yourself than about someone else.", "Nhìn nhầm nên đánh giá sai. Tự nhận thì nhẹ nhàng hơn nói thẳng người khác."),
      retell: l("我换了两个角度复查，确认那条亮线是反光。", "I checked again from two angles and confirmed it was a reflection.", "Em đã kiểm tra lại từ hai góc và xác nhận vệt sáng đó là ánh phản chiếu ạ."),
    },
    {
      kind: "歇后语", term: "丈二和尚——摸不着头脑", listener: "新同事",
      cue: l("照片上只有一个圈，没标哪一面、哪个方向。你一头雾水，怎么接？", "The photo has a circle but no side or direction marked. You're puzzled. Finish the saying.", "Ảnh chỉ khoanh tròn, chẳng ghi mặt nào hay hướng nào. Bạn đang bối rối, nối vế sau ra sao?"),
      spoken: l("光看这个圈，我是丈二和尚——摸不着头脑。", "That circle alone leaves me completely baffled.", "Chỉ nhìn mỗi vòng tròn này thì mình chẳng hiểu gì cả."),
      usage: l("和尚高得够不到头，借来说自己弄不明白。适合熟人聊天。", "The monk is too tall to reach his head. A playful way to say you're baffled.", "Nhà sư cao đến mức với không tới đầu. Cách nói vui với người quen khi chính mình không hiểu."),
      retell: l("我没看出位置，能再拍一张带方向标记的全景吗？", "I can't place it. Could you take a wider shot with the direction marked?", "Mình chưa rõ vị trí. Bạn chụp thêm một ảnh toàn cảnh có đánh dấu hướng được không?"),
    },
  ],
  "boss-client-complaint": [
    {
      kind: "成语", term: "推三阻四", listener: "客户",
      cue: l("客户已经等了两天，大家还在互相推。你怎么提醒自己人别找借口？", "A customer has waited two days and everyone passes the buck. Urge your team to stop making excuses.", "Khách đã chờ hai ngày mà mọi người cứ đùn đẩy. Bạn nhắc nội bộ đừng viện cớ nữa thế nào?"),
      spoken: l("咱们别再推三阻四了，先给客户回个电话。", "Let's stop making excuses and call the customer first.", "Mình đừng viện hết cớ này đến cớ khác nữa, gọi lại cho khách trước đi."),
      usage: l("找各种理由推托，批评意味重。对外先说自己能做什么。", "Repeatedly making excuses. It's critical. Tell the customer what you can do.", "Viện đủ lý do để thoái thác, giọng phê bình khá nặng. Với khách, nói trước việc mình sẽ làm."),
      retell: l("让您久等了，我现在就查，下午三点前给您回电话。", "Thank you for waiting. I'll check now and call back by three.", "Xin lỗi đã để anh chị chờ lâu. Tôi sẽ kiểm tra ngay và gọi lại trước ba giờ chiều."),
    },
    {
      kind: "俗语", term: "纸包不住火", listener: "客户",
      cue: l("有人想等客户再问才说有漏检。你怎么劝他早点说明情况？", "Someone wants to wait until the customer asks about a missed check. Urge them to speak up.", "Có người định chờ khách hỏi mới nói chuyện bỏ sót kiểm tra. Bạn khuyên họ báo sớm thế nào?"),
      spoken: l("纸包不住火，咱们还是主动说清楚吧。", "It'll come out sooner or later. Let's tell them ourselves.", "Cái kim trong bọc lâu ngày cũng lòi ra. Mình chủ động nói rõ đi."),
      usage: l("隐瞒的事迟早会被发现。带警告意味，别用来指责客户。", "A hidden problem will surface. It's a warning, so avoid aiming it at a customer.", "Chuyện giấu kín rồi cũng lộ. Câu này có ý cảnh báo, tránh dùng để trách khách."),
      retell: l("有一道检查漏做了，我们已经暂停发货，正在补查。", "We missed one check. We've paused shipping and are completing it now.", "Chúng tôi đã bỏ sót một bước kiểm tra nên đã tạm ngừng giao hàng để kiểm tra bổ sung."),
    },
  ],
  // 3 楼
  "online-shopping": [
    {
      kind: "网络用语", term: "闭眼入", listener: "同事",
      cue: l("朋友问这款耳机值不值得买。你很满意，想用评论区常见的说法推荐它。", "A friend asks about your earphones. Recommend them like an enthusiastic online reviewer.", "Bạn hỏi có nên mua mẫu tai nghe này không. Bạn rất ưng và muốn giới thiệu theo kiểu bình luận trên mạng."),
      spoken: l("这个价还送充电盒，我觉得可以闭眼入。", "At that price with a charging case, I'd say it's a no-brainer.", "Giá đó lại kèm hộp sạc, theo mình cứ chốt luôn khỏi nghĩ."),
      usage: l("“入”指买。强烈推荐的口气，贵重物品最好再讲讲限制。", "“入” means buy. It's a strong endorsement. Mention drawbacks for big purchases.", "“入” là mua. Cách khuyên mua rất chắc nịch. Với đồ đắt tiền nên nói cả hạn chế."),
      retell: l("这个价挺合适，不过你最好先试试戴着舒不舒服。", "It's a good price, but try them on for comfort first.", "Giá khá ổn, nhưng bạn nên đeo thử xem có thoải mái không đã."),
    },
    {
      kind: "成语", term: "货比三家", listener: "店员",
      cue: l("同款鞋三个店价格不一样，退货条件也不同。下单前你会怎么做？", "Three shops sell the same shoes with different prices and return policies. What's your move?", "Ba cửa hàng bán cùng mẫu giày nhưng giá và chính sách trả hàng khác nhau. Bạn làm gì trước khi mua?"),
      spoken: l("我习惯货比三家，连退货的运费也一起算。", "I like to shop around. I even factor in return shipping.", "Mình hay so sánh vài nơi, tính cả phí gửi trả hàng."),
      usage: l("买之前多比较几家。“三”是泛指，不必正好三家。", "Check several sellers before buying. “Three” isn't an exact count here.", "So sánh vài nơi trước khi mua. “Ba” ở đây không nhất thiết là đúng ba cửa hàng."),
      retell: l("我再看看别家的退货条件，想好了再来。", "I'll check the return terms elsewhere and come back once I've decided.", "Tôi xem thêm điều kiện trả hàng ở chỗ khác rồi quyết định sau nhé."),
    },
  ],
  "kids-school": [
    {
      kind: "歇后语", term: "芝麻开花——节节高", listener: "老师",
      cue: l("孩子以前只能说一句，现在能自己讲个故事。家人想用一句吉利话来夸，怎么接？", "A child went from one sentence to a whole story. Complete a cheerful saying to praise the progress.", "Trước đây bé chỉ nói được một câu, giờ đã tự kể được chuyện. Bạn nối vế sau để khen bé thế nào?"),
      spoken: l("咱家小朋友讲故事，真是芝麻开花——节节高！", "Our little storyteller keeps getting better and better!", "Bé nhà mình kể chuyện mỗi ngày một tiến bộ!"),
      usage: l("芝麻沿着茎一节节往上开花。用来夸进步，也能送祝福。", "Sesame blooms higher up the stem in stages. Use it for praise or good wishes.", "Hoa mè nở dần lên từng đốt. Dùng để khen sự tiến bộ hoặc chúc ngày càng tốt hơn."),
      retell: l("孩子现在能自己把故事从头讲到尾了。", "My child can now tell a whole story independently.", "Giờ cháu đã tự kể được một câu chuyện từ đầu đến cuối rồi ạ."),
    },
    {
      kind: "流行表达", term: "鸡娃", listener: "老师",
      cue: l("群里家长都给孩子报了三四个班。你也跟着忙起来了，怎么自嘲？", "Parents in the group have booked class after class. Now you're doing it too. Joke about yourself.", "Các phụ huynh trong nhóm đăng ký bao lớp cho con. Bạn cũng chạy theo, tự trêu mình thế nào?"),
      spoken: l("嘴上说要放松，我怎么也开始鸡娃了？", "I keep saying kids should relax. How did I turn into a pushy parent too?", "Miệng thì bảo để con thư giãn, sao mình cũng bắt đầu ép con học đủ thứ thế này?"),
      usage: l("家长催着孩子加码学习。常带反思，别当面给别人贴标签。", "Pushing a child to study harder. Often self-critical. Avoid labeling other parents.", "Thúc con học ngày càng nhiều. Thường mang ý tự nhìn lại, tránh gán nhãn phụ huynh khác."),
      retell: l("我担心给孩子报的课太多了，想听听您的建议。", "I'm worried I've signed my child up for too much. What do you think?", "Tôi lo đã đăng ký quá nhiều lớp cho cháu, mong cô góp ý ạ."),
    },
  ],
  "see-a-doctor": [
    {
      kind: "习语", term: "硬撑", listener: "医生",
      cue: l("朋友发烧了还想把活儿干完。你劝他别勉强自己，怎么说？", "A feverish friend wants to keep working. Ask them not to push through.", "Bạn đang sốt mà vẫn muốn làm xong việc. Bạn khuyên người đó đừng gắng sức thế nào?"),
      spoken: l("都烧成这样了，别硬撑了，我陪你去看看吧。", "You're burning up. Don't push yourself. I'll go with you to get checked.", "Sốt thế này rồi thì đừng cố nữa, để mình đưa bạn đi khám."),
      usage: l("明明很难受还勉强坚持。熟人间常用“别”来表达关心。", "Keeping going despite discomfort. With friends, “别” makes it caring advice.", "Đã rất mệt mà vẫn cố chịu. Với người thân, thêm “别” để thể hiện sự quan tâm."),
      retell: l("我朋友从昨晚开始发烧，今天还在上班。", "My friend has had a fever since last night and is still working today.", "Bạn tôi bắt đầu sốt từ tối qua, hôm nay vẫn đi làm ạ."),
    },
    {
      kind: "俗语", term: "病来如山倒，病去如抽丝", listener: "主管",
      cue: l("昨天突然病倒，今天只好了一点点。长辈想劝你别急，可能会说什么？", "You fell ill suddenly and are recovering slowly. What might an older relative say to reassure you?", "Hôm qua đột ngột đổ bệnh, hôm nay mới đỡ chút ít. Người lớn có thể nói gì để bạn bớt sốt ruột?"),
      spoken: l("病来如山倒，病去如抽丝，慢慢来，别着急。", "Illness can hit in a rush and fade thread by thread. Take your time.", "Bệnh ập đến như núi đổ, khỏi dần như rút tơ. Cứ từ từ, đừng sốt ruột."),
      usage: l("生病有时快，恢复有时慢。用来宽慰人，不能据此判断病情。", "Illness can come fast and recovery can take time. Comfort, not a diagnosis.", "Có khi bệnh đến nhanh mà khỏi chậm. Dùng để an ủi, không dùng để đánh giá bệnh."),
      retell: l("我今天好了一点，还没完全恢复，想再请一天假。", "I'm a bit better but haven't fully recovered. Could I take one more day off?", "Hôm nay em đỡ hơn một chút nhưng chưa khỏe hẳn, em xin nghỉ thêm một ngày ạ."),
    },
  ],
  "disagree-in-meeting": [
    {
      kind: "成语", term: "各抒己见", listener: "新同事",
      cue: l("会上只有两个人说话。你想请大家都讲讲自己的想法，怎么开口？", "Only two people have spoken. Invite everyone to share their views.", "Trong cuộc họp mới có hai người lên tiếng. Bạn mời mọi người nêu ý kiến thế nào?"),
      spoken: l("咱们先各抒己见，最后再一起选方案。", "Let's hear everyone's ideas first and then choose a plan together.", "Mọi người cứ nêu ý kiến riêng trước, cuối cùng mình cùng chọn phương án."),
      usage: l("每个人说自己的看法。主持讨论时很合适。", "Everyone voices their own view. Useful when chairing a discussion.", "Mỗi người nói lên quan điểm của mình. Hợp khi điều hành thảo luận."),
      retell: l("你觉得哪儿还可以改？咱们先听听你的想法。", "What do you think we could improve? We'd like to hear from you.", "Bạn nghĩ chỗ nào còn có thể sửa? Mọi người muốn nghe ý kiến của bạn."),
    },
    {
      kind: "习语", term: "唱反调", listener: "主管",
      cue: l("你也赞成试做，只担心样品不够。怎么跟熟同事说自己没有故意反对？", "You support a trial but worry there aren't enough samples. Tell a close colleague you aren't arguing for the sake of it.", "Bạn đồng ý làm thử nhưng lo thiếu mẫu. Bạn nói với đồng nghiệp thân thế nào để họ hiểu mình không cố tình phản đối?"),
      spoken: l("我可没想跟你唱反调，我是怕样品不够。", "I'm not trying to argue with you. I'm worried we're short on samples.", "Mình đâu có định nói ngược bạn, mình chỉ sợ không đủ mẫu thôi."),
      usage: l("故意说相反的话。说别人这样做，听起来像在指责。", "Taking the opposite side on purpose. It sounds accusatory if aimed at someone else.", "Cố ý nói ngược lại. Nói người khác làm vậy dễ nghe như trách móc."),
      retell: l("我赞成先试做，能不能先确认一下样品数量？", "I support a trial. Could we check the sample count first?", "Em đồng ý làm thử. Mình xác nhận số lượng mẫu trước được không ạ?"),
    },
  ],
  "boss-audit": [
    {
      kind: "歇后语", term: "十五个吊桶打水——七上八下", listener: "主管",
      cue: l("第一次陪客户查记录，等结果的时候心里不踏实。你怎么接？", "You're waiting for the result of your first customer audit. Complete the saying about your nerves.", "Lần đầu cùng khách kiểm tra hồ sơ, bạn thấp thỏm chờ kết quả. Nối vế sau thế nào?"),
      spoken: l("那会儿我这心里啊，真是十五个吊桶打水——七上八下。", "My stomach was in knots the whole time.", "Lúc đó lòng mình cứ thấp thỏm không yên."),
      usage: l("七只桶上，八只桶下。形容心里不安，适合事后讲感受。", "Seven buckets rise, eight fall. Describe your own nerves afterwards.", "Bảy thùng lên, tám thùng xuống. Dùng khi kể lại cảm giác bồn chồn của mình."),
      retell: l("第一次陪同检查，我有点紧张，还在等结果。", "It was my first time helping with an audit. I'm a little nervous and still waiting for the result.", "Lần đầu em đi cùng đoàn kiểm tra nên hơi hồi hộp, giờ vẫn đang chờ kết quả ạ."),
    },
    {
      kind: "成语", term: "有备无患", listener: "客户",
      cue: l("同事问检查资料已经存电脑了，为什么还要带纸质目录。你怎么解释？", "The files are on the computer. Explain to a colleague why you brought a printed index too.", "Hồ sơ đã có trên máy. Bạn giải thích với đồng nghiệp vì sao vẫn mang mục lục giấy thế nào?"),
      spoken: l("万一网络不稳呢？带份纸质目录，有备无患。", "What if the network drops? A paper copy is a good precaution.", "Nhỡ mạng chập chờn thì sao? Mang một bản giấy cho chắc."),
      usage: l("事先准备，免得临时出问题。解释多做一步时很好用。", "Prepare now to avoid trouble later. Useful for explaining an extra step.", "Chuẩn bị trước để tránh rắc rối về sau. Dùng để giải thích vì sao làm thêm một bước."),
      retell: l("这是纸质目录，断网时也能先查到文件编号。", "Here's the printed index. You can look up file numbers even offline.", "Đây là mục lục giấy, khi mất mạng vẫn có thể tra mã tài liệu."),
    },
  ],
  // 4 楼
  "festivals": [
    {
      kind: "俗语", term: "有钱没钱，回家过年", listener: "同事",
      cue: l("朋友觉得没攒到钱，过年不好意思回去。你想说家人更盼着见他，怎么劝？", "A friend feels too embarrassed to go home without savings. Reassure them that family matters more.", "Bạn ngại về quê ăn Tết vì chưa dành dụm được tiền. Bạn an ủi sao để họ biết gia đình mong gặp họ hơn?"),
      spoken: l("有钱没钱，回家过年。你能回去，他们就高兴。", "Savings or no savings, go home for New Year. They'll be glad to see you.", "Có tiền hay không cũng về nhà ăn Tết. Bạn về là cả nhà vui rồi."),
      usage: l("亲近的人用它宽慰对方。不了解别人的家庭情况时，先问打算。", "A comforting line among close friends. Ask about plans first if you don't know the family situation.", "Lời an ủi giữa người thân quen. Nếu chưa rõ hoàn cảnh gia đình thì hỏi dự định trước."),
      retell: l("过年你有什么安排？要是想回去，我可以跟你换班。", "Any plans for New Year? I can swap shifts if you want to go home.", "Tết bạn có kế hoạch gì chưa? Nếu muốn về quê, mình đổi ca với bạn được."),
    },
    {
      kind: "成语", term: "入乡随俗", listener: "长辈",
      cue: l("第一次去朋友老家过节，主人问你想按哪边的习惯来。怎么客气地回答？", "You're spending a holiday in a friend's hometown. The host asks whose customs to follow. Reply politely.", "Lần đầu về quê bạn ăn Tết, chủ nhà hỏi muốn theo phong tục bên nào. Bạn đáp sao cho lịch sự?"),
      spoken: l("我就入乡随俗，跟着大家来。", "I'll follow the local custom and do as everyone else does.", "Cháu xin nhập gia tùy tục, mọi người làm sao cháu làm theo vậy ạ."),
      usage: l("到了一个地方，跟着当地习惯做。说自己的选择比要求别人更自然。", "Follow local customs. It sounds warmer as your choice than as an order.", "Đến đâu theo nếp ở đó. Nói về lựa chọn của mình nghe thân thiện hơn yêu cầu người khác."),
      retell: l("我头一回来，您教教我先给谁拜年吧。", "It's my first time here. Could you tell me whom to greet first?", "Cháu mới đến lần đầu, bác chỉ giúp cháu nên chúc Tết ai trước ạ."),
    },
  ],
  "polite-words": [
    {
      kind: "习语", term: "见外", listener: "邻居",
      cue: l("好朋友来吃饭，带了礼物还一直道谢。你想让他放松一点，怎么说？", "A close friend brings a gift and keeps thanking you for dinner. Put them at ease.", "Bạn thân đến ăn cơm, mang quà rồi cứ cảm ơn mãi. Bạn nói gì để họ tự nhiên hơn?"),
      spoken: l("咱俩还这么见外啊？快进来坐。", "No need to stand on ceremony with me! Come in and sit down.", "Hai đứa mình mà còn khách sáo thế à? Vào ngồi đi."),
      usage: l("把亲近的人当外人，显得太客气。适合彼此已经熟悉的人。", "Treating a friend like a stranger by being too formal. Best when you're already close.", "Coi người thân như người ngoài vì quá khách sáo. Hợp khi hai bên đã thân."),
      retell: l("您太客气了，快请进，喝杯茶吧。", "That's very kind. Please come in and have some tea.", "Bác khách sáo quá, mời bác vào uống chén trà ạ."),
    },
    {
      kind: "俗语", term: "礼轻情意重", listener: "同事",
      cue: l("朋友觉得自己带的小礼物太便宜。你怎么让他知道心意才重要？", "A friend worries their small gift cost too little. Tell them the thought matters.", "Bạn ngại món quà mình mang đến rẻ quá. Bạn nói sao để họ biết tấm lòng mới quan trọng?"),
      spoken: l("礼轻情意重，你还记得我爱喝这个茶，我就特别开心。", "It's the thought that counts. I'm so happy you remembered I love this tea.", "Của ít lòng nhiều. Bạn còn nhớ mình thích trà này là mình vui lắm rồi."),
      usage: l("看重情意。对方先说礼物小再接这句，免得像在嫌便宜。", "It values the gesture. Wait for the giver to downplay the gift or it may sound like a remark about price.", "Coi trọng tấm lòng. Đợi người tặng tự nói quà nhỏ rồi hãy đáp để tránh bị hiểu là chê rẻ."),
      retell: l("谢谢你还记得我的口味，这茶我很喜欢。", "Thank you for remembering what I like. I love this tea.", "Cảm ơn bạn vẫn nhớ khẩu vị của mình, mình rất thích trà này."),
    },
  ],
  "embarrassing-story": [
    {
      kind: "网络用语", term: "社死", listener: "长辈",
      cue: l("开着麦跟猫说话，全班都听见了。怎么发给好友吐槽？", "Your mic was on while you chatted to your cat and the whole class heard. Text a friend.", "Bạn quên tắt mic lúc nói chuyện với mèo, cả lớp nghe thấy. Bạn nhắn bạn thân than thế nào?"),
      spoken: l("我刚才没关麦，还叫猫咪“宝宝”，太社死了！", "I called my cat “baby” with my mic on. I could disappear!", "Nãy mình quên tắt mic, còn gọi mèo là “cục cưng”. Ngượng muốn độn thổ!"),
      usage: l("“社会性死亡”的缩写。熟人间夸张地说特别尴尬。", "Short for “social death”. Exaggerated slang for feeling mortified among friends.", "Viết tắt của “cái chết xã hội”. Cách nói quá với bạn bè khi cực kỳ xấu hổ."),
      retell: l("我忘了关麦，大家都听见我逗猫了，真不好意思。", "I forgot to mute myself and everyone heard me playing with the cat. So embarrassing.", "Cháu quên tắt mic nên mọi người đều nghe cháu nựng mèo, ngại quá ạ."),
    },
    {
      kind: "歇后语", term: "孔夫子搬家——净是输", listener: "同事",
      cue: l("下棋连输三盘，朋友问你战绩。你怎么借孔子的书开个玩笑？", "You lost three chess games in a row. Make a pun about Confucius and his books.", "Bạn thua liền ba ván cờ. Bạn chơi chữ về sách của Khổng Tử thế nào?"),
      spoken: l("我今天下棋可真是孔夫子搬家——净是输！", "My chess record today? Nothing but losses, just like those “books” in the pun.", "Hôm nay mình chơi cờ toàn thua, đúng như câu chơi chữ về sách của Khổng Tử!"),
      usage: l("孔子搬家全是书。“书”和“输”同音，适合笑自己连败。", "Confucius would move lots of books. “Books” and “lose” sound alike. Joke about your own losing streak.", "Khổng Tử chuyển nhà toàn là sách. “Sách” và “thua” đồng âm trong tiếng Trung. Dùng để tự trêu khi thua liên tiếp."),
      retell: l("今天下了三盘，一盘都没赢。", "I played three games today and didn't win a single one.", "Hôm nay mình chơi ba ván mà chẳng thắng ván nào."),
    },
  ],
  "write-to-client": [
    {
      kind: "习语", term: "给个准话", listener: "客户",
      cue: l("对方连着两次只回“尽快”。你想请熟同事帮忙确认一个确切日期，怎么说？", "They've said “soon” twice. Ask a close coworker for a definite date.", "Đối tác trả lời “sớm nhất có thể” hai lần rồi. Bạn nhờ đồng nghiệp thân xác nhận ngày cụ thể thế nào?"),
      spoken: l("能不能给个准话，周五到底发不发？", "Can we get a straight answer? Are we shipping on Friday or not?", "Cho mình câu trả lời chắc chắn được không, thứ sáu rốt cuộc có gửi hàng không?"),
      usage: l("想要明确答复。语气有点催，给客户写信时改成具体问题。", "Ask for a firm answer. It sounds impatient. Put a specific question in a customer email.", "Muốn có câu trả lời chắc chắn. Giọng hơi thúc, khi viết cho khách nên hỏi cụ thể."),
      retell: l("麻烦您今天下午确认一下，周五能否安排发货？", "Could you confirm this afternoon whether Friday shipping is possible?", "Nhờ anh chị xác nhận trong chiều nay xem thứ sáu có thể bố trí giao hàng được không ạ?"),
    },
    {
      kind: "成语", term: "开门见山", listener: "客户",
      cue: l("同事写了很长的开场，最后一行才提到要改时间。你怎么建议他改？", "A coworker's message only mentions a time change at the very end. Suggest a clearer opening.", "Đồng nghiệp mở đầu rất dài, cuối thư mới nhắc chuyện đổi giờ. Bạn góp ý thế nào?"),
      spoken: l("咱们开门见山吧，第一句就说想改时间。", "Let's get straight to the point. Mention the time change in the first line.", "Mình vào thẳng vấn đề đi, câu đầu nói luôn là muốn đổi giờ."),
      usage: l("一开始就讲重点。给同事提写作建议时常用。", "Lead with the main point. Useful when helping a colleague edit a message.", "Nói ngay ý chính. Hay dùng khi góp ý cách viết cho đồng nghiệp."),
      retell: l("您好，想跟您商量一下，周四的会议能改到三点吗？", "Hello, could we move Thursday's meeting to three?", "Chào anh chị, cho tôi hỏi cuộc họp thứ năm chuyển sang ba giờ được không ạ?"),
    },
  ],
  "boss-client-dinner": [
    {
      kind: "俗语", term: "客随主便", listener: "同事",
      cue: l("主人问吃本地菜还是家乡菜，两种你都行。怎么把决定权交给主人？", "Your host offers local food or dishes from home. Either is fine. Let them choose.", "Chủ nhà hỏi ăn món địa phương hay món quê bạn. Món nào cũng được, bạn nhường chủ nhà chọn thế nào?"),
      spoken: l("客随主便，您点几样这儿的招牌菜吧。", "I'll follow your lead. Please pick a few local specialties.", "Khách theo ý chủ, anh chị chọn giúp vài món đặc trưng ở đây nhé."),
      usage: l("做客时听主人安排。有忌口还是要提前说明。", "As a guest, go with the host's choice. Mention any dietary restrictions first.", "Làm khách thì theo sự sắp xếp của chủ nhà. Nếu kiêng món gì vẫn cần nói trước."),
      retell: l("我都行，你来点吧，挑几样你喜欢的。", "Either works for me. Go ahead and order some of your favorites.", "Mình ăn gì cũng được, bạn cứ gọi vài món bạn thích nhé."),
    },
    {
      kind: "习语", term: "以茶代酒", listener: "朋友",
      cue: l("客户举杯，你今晚要开车。怎么既表示谢意又说明自己不喝酒？", "A client raises a glass. You're driving tonight. Thank them without drinking alcohol.", "Khách nâng ly, tối nay bạn phải lái xe. Bạn cảm ơn mà không uống rượu thế nào?"),
      spoken: l("我今晚开车，就以茶代酒，谢谢大家的招待。", "I'm driving tonight, so I'll toast with tea. Thank you for having me.", "Tối nay tôi lái xe, xin lấy trà thay rượu, cảm ơn mọi người đã tiếp đón."),
      usage: l("用茶来敬对方。饭局里说很自然，无需反复解释。", "Raise tea for a toast. Natural at a dinner. One brief explanation is enough.", "Dùng trà để nâng ly. Tự nhiên trong bữa tiệc, không cần giải thích nhiều lần."),
      retell: l("我等下要开车，喝茶就好。来，碰一个！", "I'm driving later, so tea for me. Cheers!", "Lát mình lái xe nên uống trà thôi. Nào, cụng ly!"),
    },
  ],
  // 5 楼
  "give-and-take-compliments": [
    {
      kind: "网络用语", term: "情绪价值", listener: "同事",
      cue: l("每次你发一张新画，朋友总能夸到具体的细节。你怎么回夸他？", "A friend always finds a detail to praise in your drawings. Return the compliment.", "Lần nào bạn đăng tranh, bạn thân cũng khen đúng một chi tiết. Bạn khen lại thế nào?"),
      spoken: l("你也太会提供情绪价值了，连窗户上的小猫都看见了！", "You're so good at cheering me on. You even noticed the little cat in the window!", "Bạn đúng là biết động viên quá, thấy cả con mèo nhỏ bên cửa sổ luôn!"),
      usage: l("让人感到被理解或鼓励。熟人间可以打趣，认真道谢时说清细节。", "Making someone feel understood or encouraged. For heartfelt thanks, name the detail.", "Khiến người khác thấy được thấu hiểu hoặc động viên. Lúc cảm ơn chân thành nên nói rõ chi tiết."),
      retell: l("谢谢你留意到窗边那只猫，我画了好久呢。", "Thanks for noticing the cat by the window. I spent ages on it.", "Cảm ơn bạn đã để ý con mèo bên cửa sổ, mình vẽ nó lâu lắm đấy."),
    },
    {
      kind: "成语", term: "受宠若惊", listener: "长辈",
      cue: l("你只帮了个小忙，大家却给你准备了花。怎么说出又意外又高兴的心情？", "You did a small favor and everyone brought you flowers. Express delighted surprise.", "Bạn chỉ giúp chút việc mà mọi người lại tặng hoa. Bạn bày tỏ vừa bất ngờ vừa vui thế nào?"),
      spoken: l("还特意给我买了花？我真有点受宠若惊。", "You even got me flowers? I'm really flattered.", "Mọi người còn mua hoa riêng cho mình à? Mình vừa vui vừa bất ngờ quá."),
      usage: l("得到超出预期的重视，既高兴又有点不敢当。朋友间也可半开玩笑。", "Delighted and a little overwhelmed by unexpected attention. Can be playful with friends.", "Được quý mến hơn mong đợi nên vừa vui vừa ngại. Có thể nói đùa với bạn bè."),
      retell: l("您还专门带了花，我太开心了，谢谢您！", "You went out of your way to bring flowers. I'm so happy. Thank you!", "Bác còn mang hoa tới tận đây, cháu vui lắm, cảm ơn bác ạ!"),
    },
  ],
  "say-no-kindly": [
    {
      kind: "习语", term: "抽不开身", listener: "朋友",
      cue: l("同事临时请你下午帮忙，你得去接家人。怎么婉拒并另约时间？", "A colleague asks for help this afternoon but you have a family pickup. Decline and offer another time.", "Đồng nghiệp đột xuất nhờ giúp chiều nay nhưng bạn phải đón người nhà. Bạn từ chối khéo và hẹn lúc khác thế nào?"),
      spoken: l("我下午实在抽不开身，明早帮你看行吗？", "I'm really tied up this afternoon. Can I take a look tomorrow morning?", "Chiều nay mình thật sự không dứt ra được, sáng mai mình xem giúp bạn nhé?"),
      usage: l("有事走不开。用来拒绝临时请求比较委婉。", "You're occupied and can't step away. A polite way to turn down a last-minute request.", "Đang bận không rời đi được. Cách từ chối nhẹ nhàng khi được nhờ đột xuất."),
      retell: l("我下午得去接人，咱们改到明早吧。", "I'm picking someone up this afternoon. Let's make it tomorrow morning.", "Chiều mình phải đi đón người nhà, chuyển sang sáng mai nhé."),
    },
    {
      kind: "歇后语", term: "泥菩萨过河——自身难保", listener: "主管",
      cue: l("朋友想请你帮忙赶稿，你自己的稿子也快来不及了。怎么拿自己打趣？", "A friend wants help meeting a deadline. You're barely making your own. Make a joke at your expense.", "Bạn nhờ giúp viết cho kịp hạn, bài của bạn cũng sắp trễ. Bạn tự trêu thế nào?"),
      spoken: l("我这儿是泥菩萨过河——自身难保，今晚真帮不上了。", "I'm barely staying afloat myself. I'm afraid I can't help tonight.", "Mình còn lo thân chưa xong, tối nay thật sự không giúp được rồi."),
      usage: l("泥塑的菩萨遇水会化。形容自己都顾不过来，只跟熟人说。", "A clay statue dissolves in water. You can barely manage yourself. Use with close friends.", "Tượng đất gặp nước sẽ tan. Ý là tự lo cho mình còn khó. Chỉ nên nói với người thân quen."),
      retell: l("我的稿子今晚也要交，恐怕没时间接第二份。", "My draft is due tonight too. I'm afraid I can't take on a second one.", "Bài của em tối nay cũng đến hạn, e là em không kịp nhận thêm bài nữa ạ."),
    },
  ],
  "ask-for-a-favor": [
    {
      kind: "俗语", term: "远亲不如近邻", listener: "邻居",
      cue: l("临时出门，楼下邻居帮你收了好几个包裹。你怎么跟家人说起这件事？", "A downstairs neighbor took in several parcels while you were away. Tell your family how helpful that was.", "Bạn có việc ra ngoài, hàng xóm tầng dưới nhận giúp mấy kiện hàng. Bạn kể với gia đình thế nào?"),
      spoken: l("真是远亲不如近邻，多亏楼下阿姨帮我收了快递。", "A neighbor close by can help more than family far away. Luckily she took my parcels.", "Đúng là bà con xa không bằng láng giềng gần, may có cô tầng dưới nhận hàng giúp."),
      usage: l("说近处的人帮得上忙，重在感谢邻居。", "Praise a nearby neighbor for being there when needed.", "Khen người ở gần có thể giúp đúng lúc, chủ yếu là tỏ lòng biết ơn hàng xóm."),
      retell: l("阿姨，今天麻烦您了，下回您有快递也可以叫我。", "Thanks for helping today. Just let me know if you need me to take a parcel too.", "Hôm nay làm phiền cô rồi ạ. Lần sau cô có hàng cần nhận giúp thì cứ gọi cháu nhé."),
    },
    {
      kind: "习语", term: "搭把手", listener: "同事",
      cue: l("箱子太大，一个人抬不动。你怎么请旁边的朋友帮一下？", "The box is too bulky to lift alone. Ask a friend nearby to help.", "Thùng to quá, một mình không nhấc nổi. Bạn nhờ người bạn bên cạnh thế nào?"),
      spoken: l("能搭把手吗？咱俩一人抬一头。", "Can you give me a hand? Let's each take one end.", "Giúp mình một tay được không? Mỗi đứa khiêng một đầu."),
      usage: l("临时帮个小忙，常用在需要动手的场合。", "A quick helping hand, often with a physical task.", "Giúp một tay trong chốc lát, thường là việc cần động tay chân."),
      retell: l("方便帮我一起把这个箱子搬到门口吗？", "Could you help me carry this box to the door?", "Bạn có tiện cùng mình khiêng thùng này ra cửa không?"),
    },
  ],
  "clear-up-a-misunderstanding": [
    {
      kind: "成语", term: "词不达意", listener: "客户",
      cue: l("你写“再考虑”，对方以为你拒绝了。其实你只想再问个时间。怎么澄清？", "You wrote “think it over” and they heard a refusal. You only needed to check a time. Clarify.", "Bạn viết “cân nhắc thêm” khiến người ta tưởng bạn từ chối, thật ra bạn chỉ cần hỏi lại giờ. Bạn làm rõ thế nào?"),
      spoken: l("刚才我有点词不达意，我是想先确认一下时间。", "I didn't put that very well. I just wanted to confirm the time first.", "Nãy mình diễn đạt chưa đúng ý, mình chỉ muốn xác nhận giờ trước thôi."),
      usage: l("用词没把本意说出来。先承认自己表达不清，再补上原意。", "Your words missed your meaning. Own the confusion and restate your intention.", "Lời nói chưa diễn đạt đúng ý. Nhận mình nói chưa rõ rồi giải thích lại."),
      retell: l("抱歉，刚才没说清楚。我们愿意参加，想再跟您确认一下时间。", "Sorry for the confusion. We'd like to join and just need to confirm the time with you.", "Xin lỗi vì tôi nói chưa rõ. Chúng tôi muốn tham gia và xin xác nhận lại giờ với anh chị."),
    },
    {
      kind: "网络用语", term: "手滑", listener: "主管",
      cue: l("你把笑脸发到了同事请假的消息下面。明明是按错了，怎么赶紧解释？", "You sent a smiley under a leave request by mistake. How do you quickly explain?", "Bạn lỡ thả mặt cười dưới tin xin nghỉ của đồng nghiệp. Bạn giải thích ngay thế nào?"),
      spoken: l("不好意思，刚才手滑点错表情了，已经撤回了。", "Sorry, my finger slipped and I tapped the wrong emoji. I've removed it.", "Xin lỗi nhé, nãy mình lỡ tay bấm nhầm biểu tượng, mình gỡ rồi."),
      usage: l("聊天时说误触屏幕。真让人不舒服了，要认真道歉。", "In chat, an accidental tap. Apologize properly if someone was hurt.", "Trong tin nhắn, chỉ việc lỡ tay bấm nhầm. Nếu làm người khác khó chịu thì cần xin lỗi đàng hoàng."),
      retell: l("刚才我误发了表情，给您添麻烦了，对不起。", "I sent that emoji by mistake. I'm sorry for the trouble.", "Vừa rồi em gửi nhầm biểu tượng, xin lỗi vì đã làm phiền anh ạ."),
    },
  ],
  "boss-negotiate-delivery": [
    {
      kind: "俗语", term: "巧妇难为无米之炊", listener: "客户",
      cue: l("仓库还没收到原料，大家却一直催开工。你怎么对搭档说出眼下的难处？", "Materials haven't arrived but people want production to begin. Explain the obstacle to your teammate.", "Kho chưa nhận nguyên liệu mà mọi người cứ giục làm. Bạn nói với đồng đội về cái khó trước mắt thế nào?"),
      spoken: l("巧妇难为无米之炊，料都没到，怎么开工啊？", "Even the best cook needs rice. How do we start without materials?", "Khéo đến đâu cũng khó nấu cơm khi không có gạo. Nguyên liệu chưa tới thì làm sao bắt đầu?"),
      usage: l("再有本事也需要基本条件。对内感叹可以，对外要给方案。", "Skill alone can't replace essentials. Vent in private and offer the customer a plan.", "Giỏi đến đâu cũng cần điều kiện cơ bản. Có thể than với nhau, còn với khách cần đưa phương án."),
      retell: l("原料还没到，我们先做准备工作，下午给您更新交期。", "The materials haven't arrived. We'll do the prep now and update you on delivery this afternoon.", "Nguyên liệu chưa tới, chúng tôi sẽ chuẩn bị trước và báo lại thời gian giao hàng chiều nay."),
    },
    {
      kind: "习语", term: "打包票", listener: "客户",
      cue: l("运输时间没定，搭档问你敢不敢保证周五到。怎么给自己留点余地？", "Transit time is unclear. Your teammate asks if you can guarantee Friday arrival. Leave some room.", "Thời gian vận chuyển chưa chốt. Đồng nghiệp hỏi bạn có dám chắc thứ sáu hàng tới không. Bạn nói sao để còn đường lui?"),
      spoken: l("周五能不能到，我现在还不敢打包票。", "I can't promise yet that it'll arrive on Friday.", "Giờ mình chưa dám đảm bảo thứ sáu hàng sẽ tới."),
      usage: l("保证某事一定能成。“不敢”表示没有十足把握。", "To guarantee an outcome. Adding “不敢” signals you're not certain.", "Cam đoan một việc sẽ thành. Thêm “不敢” là chưa nắm chắc."),
      retell: l("周五到货还需要运输方确认，我下午四点前回复您。", "The carrier still needs to confirm Friday delivery. I'll get back to you by four.", "Đơn vị vận chuyển cần xác nhận lại việc giao vào thứ sáu. Tôi sẽ phản hồi trước bốn giờ chiều."),
    },
  ],
  // 6 楼
  "childhood-back-home": [
    {
      kind: "成语", term: "历历在目", listener: "家人",
      cue: l("想起小时候追着卖糖人的小车跑，连车上的铃铛都记得。怎么跟朋友形容？", "You still remember the little bell on the sugar artist's cart you chased as a child. Describe the memory.", "Bạn vẫn nhớ cả chiếc chuông trên xe bán kẹo tạo hình mà mình chạy theo hồi nhỏ. Bạn kể thế nào?"),
      spoken: l("小时候追着小车跑的情景，到现在还历历在目。", "I can still picture myself chasing that cart as a kid.", "Cảnh mình chạy theo chiếc xe hồi nhỏ đến giờ vẫn rõ mồn một."),
      usage: l("过去的画面好像还在眼前。适合带着感情讲回忆。", "A scene remains vivid as if you could see it. Good for a heartfelt memory.", "Hình ảnh ngày trước vẫn như ngay trước mắt. Hợp khi kể kỷ niệm có nhiều cảm xúc."),
      retell: l("我还记得那辆车呢，铃铛一响我就往外跑。", "I still remember that cart. As soon as the bell rang, I'd run outside.", "Con vẫn nhớ chiếc xe đó, cứ nghe chuông là con chạy ra ngoài."),
    },
    {
      kind: "歇后语", term: "外甥打灯笼——照旧", listener: "新朋友",
      cue: l("回老家，舅舅问你早餐是不是还吃那碗面。怎么借他的称呼接一句？", "Your uncle asks if you still have the same noodles for breakfast back home. Finish a pun about him.", "Về quê, cậu hỏi bạn vẫn ăn món mì quen vào bữa sáng à. Bạn chơi chữ với cách gọi cậu thế nào?"),
      spoken: l("外甥打灯笼——照旧！还去巷口那家。", "Same as always, Uncle! I'll go to the place at the end of the lane.", "Vẫn như cũ, cậu ạ! Cháu vẫn ra quán đầu ngõ."),
      usage: l("灯笼照着舅舅。“照舅”和“照旧”同音，说习惯没变。", "The lantern shines on an uncle. “Light up Uncle” sounds like “as before” in Mandarin.", "Đèn soi vào cậu. “Soi cậu” và “như cũ” đồng âm trong tiếng Trung, chỉ thói quen không đổi."),
      retell: l("我每次回来都去巷口吃面，这回也一样。", "I always go to the noodle shop at the end of the lane when I'm back. Same this time.", "Lần nào về mình cũng ra đầu ngõ ăn mì, lần này cũng thế."),
    },
  ],
  "when-stressed": [
    {
      kind: "流行表达", term: "内耗", listener: "主管",
      cue: l("白天说错一个词，晚上还一直想，越想越累。你怎么跟朋友说？", "One slip of the tongue keeps playing in your head all evening. Tell a friend.", "Ban ngày lỡ nói sai một từ, tối cứ nghĩ mãi càng lúc càng mệt. Bạn kể với bạn bè thế nào?"),
      spoken: l("我为那句话内耗了一晚上，其实人家早忘了。", "I spent the whole evening wearing myself out over that remark. They'd already forgotten it.", "Mình tự dằn vặt cả tối vì câu đó, thật ra người ta quên từ lâu rồi."),
      usage: l("反复纠结，消耗自己的精力。描述感受，少用来评判别人。", "Overthinking drains your energy. Describe how you feel and avoid judging others.", "Nghĩ quẩn khiến mình kiệt sức. Dùng để kể cảm giác của mình, tránh phán xét người khác."),
      retell: l("昨天那句话我一直有点在意，想跟您确认一下。", "I've been worried about what I said yesterday. Could I check something with you?", "Em vẫn hơi băn khoăn về câu nói hôm qua, muốn hỏi lại anh một chút ạ."),
    },
    {
      kind: "习语", term: "缓口气", listener: "同事",
      cue: l("连续开了三场会，朋友又打电话来。你想先歇五分钟，怎么说？", "After three meetings a friend calls. Ask for a five-minute breather.", "Vừa họp liền ba cuộc thì bạn gọi tới. Bạn xin nghỉ năm phút thế nào?"),
      spoken: l("让我先缓口气，五分钟后给你打过去。", "Let me catch my breath. I'll call you back in five.", "Cho mình nghỉ lấy hơi chút, năm phút nữa mình gọi lại."),
      usage: l("稍微休息一下，也可以是让心情平静下来。", "Take a short break or a moment to settle your nerves.", "Nghỉ một lát để lấy sức hoặc bình tĩnh lại."),
      retell: l("咱们先休息五分钟，三点十分接着聊。", "Let's take five minutes and pick this up at ten past three.", "Mình nghỉ năm phút rồi ba giờ mười nói tiếp nhé."),
    },
  ],
  "different-customs": [
    {
      kind: "俗语", term: "一方水土养一方人", listener: "来宾",
      cue: l("朋友说他家早餐吃米粉，你家吃面。怎么顺着地域差异继续聊？", "A friend grew up with rice noodles for breakfast and you had wheat noodles. Keep the conversation going.", "Nhà bạn ấy ăn bún buổi sáng còn nhà bạn ăn mì. Bạn nói tiếp về khác biệt vùng miền thế nào?"),
      spoken: l("一方水土养一方人。你们家那碗粉里都放什么？", "Where we grow up shapes our tastes. What goes in your family's rice noodles?", "Mỗi vùng đất nuôi dưỡng con người theo cách riêng. Nhà bạn thường cho gì vào bát bún?"),
      usage: l("说环境会影响生活习惯。接着问具体经历，别替整个地区下结论。", "Local conditions shape habits. Ask about their experience instead of generalizing.", "Môi trường ảnh hưởng đến thói quen. Hỏi trải nghiệm cụ thể, tránh quy chụp cả vùng."),
      retell: l("我家早餐常吃面，您家早上一般吃什么？", "We often have noodles for breakfast. What's typical in your family?", "Nhà tôi hay ăn mì vào buổi sáng, còn nhà anh chị thường ăn gì?"),
    },
    {
      kind: "成语", term: "大同小异", listener: "同事",
      cue: l("两家都给孩子发红包，只是发的时间不同。怎样一句话先概括？", "Both families give children red envelopes, just at different times. Summarize first.", "Hai nhà đều lì xì cho trẻ, chỉ khác lúc phát. Bạn khái quát bằng một câu thế nào?"),
      spoken: l("咱们两家的习惯大同小异，就是发红包的时间差一点。", "Our family customs are much the same. We just give out red envelopes at slightly different times.", "Hai nhà mình có nếp khá giống nhau, chỉ lệch nhau chút về lúc lì xì."),
      usage: l("主要的地方相同，小细节不一样。最好接着举一例。", "Similar overall, different in the details. Follow it with an example.", "Giống nhau về cơ bản, khác ở chi tiết nhỏ. Nên nêu ngay một ví dụ."),
      retell: l("我们两家都给孩子发红包，我家除夕发，他们家初一发。", "Both families give red envelopes. We do it on New Year's Eve and they do it the next day.", "Cả hai nhà đều lì xì cho trẻ. Nhà mình phát đêm giao thừa, nhà họ phát mùng một."),
    },
  ],
  "explain-improvement": [
    {
      kind: "成语", term: "对症下药", listener: "客户",
      cue: l("两种标签长得太像，老有人拿错。你建议改颜色，搭档却想让大家再培训一次。怎么解释？", "People keep mixing up two similar labels. You suggest changing colors and a teammate suggests retraining. Explain your choice.", "Mọi người hay lấy nhầm vì hai nhãn quá giống nhau. Bạn muốn đổi màu, đồng đội muốn đào tạo lại. Bạn giải thích lựa chọn thế nào?"),
      spoken: l("问题出在标签太像，改颜色才是对症下药。", "The problem is the look-alike labels. Changing colors tackles the cause.", "Vấn đề nằm ở hai nhãn quá giống nhau, đổi màu mới xử lý đúng nguyên nhân."),
      usage: l("针对原因找办法。用治病打比方，谈改善时也能用。", "Match the fix to the cause. This medical metaphor works for process improvements too.", "Chọn cách xử lý đúng nguyên nhân. Hình ảnh chữa bệnh cũng dùng khi nói về cải tiến."),
      retell: l("两种标签容易看混，我们会用不同颜色和文字区分，再做测试。", "The labels are easy to mix up. We'll distinguish them by color and text, then test again.", "Hai nhãn dễ bị nhầm, chúng tôi sẽ phân biệt bằng màu và chữ rồi thử lại."),
    },
    {
      kind: "俗语", term: "磨刀不误砍柴工", listener: "主管",
      cue: l("有人嫌开工前核对清单浪费时间。你想说准备充分能少返工，怎么劝？", "Someone thinks the pre-start check wastes time. Explain how preparation saves rework.", "Có người chê kiểm tra danh sách trước khi làm mất thời gian. Bạn nói sao để họ hiểu chuẩn bị kỹ sẽ đỡ làm lại?"),
      spoken: l("磨刀不误砍柴工，先核对一遍，省得回头重做。", "Time spent sharpening the ax pays off. One check now saves doing it over.", "Mài dao kỹ thì chặt củi nhanh. Kiểm tra trước một lượt đỡ phải làm lại."),
      usage: l("准备花点时间，做起来反而更快。用于解释为什么先准备。", "A little preparation can make the main job faster. Use it to explain a preliminary step.", "Chuẩn bị mất chút thời gian nhưng làm sẽ nhanh hơn. Dùng để giải thích vì sao cần chuẩn bị trước."),
      retell: l("建议开工前用两分钟核对清单，减少返工。", "I suggest a two-minute checklist before we start to reduce rework.", "Em đề xuất dành hai phút đối chiếu danh sách trước khi làm để giảm việc phải làm lại."),
    },
  ],
  "boss-joint-meeting": [
    {
      kind: "习语", term: "把话说开", listener: "客户",
      cue: l("两地同事对“尽快”的理解不一样。你怎么请大家直接聊清楚？", "Coworkers in two places interpret “as soon as possible” differently. Invite an open discussion.", "Đồng nghiệp hai nơi hiểu “sớm nhất có thể” khác nhau. Bạn mời mọi người nói rõ thế nào?"),
      spoken: l("咱们把话说开吧，各自说说最晚什么时候能交。", "Let's talk it through openly. What's the latest each side can deliver?", "Mình nói thẳng với nhau nhé, mỗi bên cho biết muộn nhất bao giờ giao được."),
      usage: l("把没说清的想法摊开谈。适合同事内部解开误会。", "Air what was left unsaid. Useful for clearing up a misunderstanding within a team.", "Nói rõ những điều còn vướng. Hợp để giải tỏa hiểu lầm trong nhóm."),
      retell: l("为了避免误会，麻烦双方确认一下具体日期和时区。", "To avoid confusion, could both sides confirm the exact date and time zone?", "Để tránh hiểu lầm, xin hai bên xác nhận ngày cụ thể và múi giờ."),
    },
    {
      kind: "成语", term: "求同存异", listener: "新同事",
      cue: l("两边对用哪个词还有争议，但同意先把交期定下来。你怎么收住讨论？", "The wording is still disputed but both sides agree to set the date. Wrap up the discussion.", "Hai bên còn tranh luận về từ ngữ nhưng đồng ý chốt ngày giao trước. Bạn kết thúc phần thảo luận thế nào?"),
      spoken: l("咱们先求同存异，把交期定下来。具体用哪个词，会后再商量。", "Let's agree where we can, settle delivery now and revisit wording afterwards.", "Mình thống nhất phần đã đồng thuận, chốt ngày giao trước rồi sau cuộc họp xem lại cách dùng từ."),
      usage: l("先找共识，允许保留分歧。会议中用比较正式。", "Find common ground while allowing differences. Fairly formal meeting language.", "Tìm điểm chung và chấp nhận còn khác biệt. Cách nói khá trang trọng trong cuộc họp."),
      retell: l("两边都同意周五交，叫法还没定，散会后再问一下。", "Both sides agree on Friday. The term is still open. Let's check after the meeting.", "Hai bên đều đồng ý giao thứ sáu, tên gọi chưa chốt thì họp xong mình hỏi lại."),
    },
  ],
  // 7 楼
  "moon-festival": [
    {
      kind: "成语", term: "花好月圆", listener: "同事",
      cue: l("中秋给刚结婚的朋友发祝福，想让花和月亮都入句。你会怎么说？", "Send newlyweds a Mid-Autumn greeting with flowers and the moon in it.", "Bạn muốn chúc đôi bạn mới cưới dịp Trung thu bằng hình ảnh hoa và trăng. Bạn nói thế nào?"),
      spoken: l("祝你们花好月圆，明年中秋咱们一起吃月饼！", "Wishing you happiness and togetherness. Let's share mooncakes next Mid-Autumn Festival!", "Chúc hai bạn hạnh phúc trọn vẹn, Trung thu năm sau cùng ăn bánh nhé!"),
      usage: l("花开得好，月亮又圆。常祝团圆美满，也常用于婚礼。", "Flowers in bloom and a full moon express happiness and togetherness, especially at weddings.", "Hoa đẹp trăng tròn gợi sự đoàn viên, viên mãn. Cũng thường dùng trong đám cưới."),
      retell: l("中秋快乐！祝你和家人过个愉快的节日。", "Happy Mid-Autumn Festival! I hope you and your family have a lovely holiday.", "Chúc bạn và gia đình đón Trung thu thật vui vẻ!"),
    },
    {
      kind: "网络用语", term: "天花板", listener: "长辈",
      cue: l("朋友寄来一盒月饼，你觉得是这几年吃过最好的。怎么发条夸张的评论？", "A friend sends your favorite mooncakes in years. Leave an over-the-top comment.", "Bạn được gửi hộp bánh Trung thu ngon nhất mấy năm qua. Bạn bình luận hơi phóng đại thế nào?"),
      spoken: l("这酥皮一碰就掉渣，简直是月饼界的天花板！", "The crust flakes at a touch. These mooncakes are on another level!", "Vỏ bánh vừa chạm đã tơi ra, đúng là đỉnh của các loại bánh Trung thu!"),
      usage: l("“某某界的天花板”说同类里顶尖的。朋友间夸张一下，不代表排名。", "“The ceiling of” a category means top tier. Friendly hype, not a ranking.", "“Trần” của một lĩnh vực chỉ mức đỉnh cao. Lời khen vui, không phải bảng xếp hạng."),
      retell: l("您送的月饼皮特别酥，是我这几年吃过最好吃的。", "Your mooncakes have such a flaky crust. They're the best I've had in years.", "Bánh bác tặng có vỏ xốp giòn, ngon nhất trong mấy năm nay cháu từng ăn ạ."),
    },
  ],
  "shadow-play": [
    {
      kind: "俗语", term: "台上一分钟，台下十年功", listener: "小朋友",
      cue: l("皮影小人转个身只花一秒，师傅却说练了好多年。你会感叹什么？", "A shadow puppet turns in a second after years of practice. What saying comes to mind?", "Con rối bóng xoay người chỉ một giây mà nghệ nhân tập bao năm. Bạn cảm thán thế nào?"),
      spoken: l("真是台上一分钟，台下十年功。光这个转身就不简单。", "A moment on stage takes years of practice. Even that turn is hard.", "Đúng là một phút trên sân khấu, mười năm khổ luyện. Chỉ động tác xoay người đã khó rồi."),
      usage: l("短短的表演背后有很多练习。“十年”不一定是实数。", "A brief performance hides long training. The ten years can be figurative.", "Sau tiết mục ngắn là thời gian luyện tập dài. Mười năm có thể chỉ là cách nói."),
      retell: l("你看，小人转得这么稳，是师傅练了好多年才做到的。", "See how smoothly the puppet turns? It took the artist years to learn.", "Con nhìn xem, để con rối xoay đều như thế, bác ấy phải tập nhiều năm đấy."),
    },
    {
      kind: "歇后语", term: "八仙过海——各显神通", listener: "观众",
      cue: l("后台有人唱，有人敲锣，还有人一手操纵两个皮影。你会怎么接这句？", "Backstage one sings, one plays the gong, and one works two puppets. Complete the saying.", "Sau màn có người hát, người gõ chiêng, người điều khiển hai con rối. Bạn nối vế sau thế nào?"),
      spoken: l("今晚后台真是八仙过海——各显神通。", "Everyone backstage is showing off a different talent tonight.", "Tối nay sau cánh gà mỗi người trổ một tài riêng."),
      usage: l("传说八仙各用自己的法宝过海。这里夸团队人人有绝活。", "In the legend, each of eight immortals crosses the sea in a different way. Praise varied skills.", "Trong truyền thuyết, tám vị tiên dùng phép riêng để vượt biển. Ở đây khen mỗi người một tài."),
      retell: l("一位师傅负责唱，一位敲锣，另一位同时操纵两个皮影。", "One artist sings, one plays the gong and another operates two puppets at once.", "Một nghệ nhân hát, một người gõ chiêng, người khác điều khiển hai con rối cùng lúc."),
    },
  ],
  "old-lane": [
    {
      kind: "流行表达", term: "烟火气", listener: "游客",
      cue: l("巷口有早点摊、大爷在下棋、孩子追着跑。你喜欢这里的什么？", "Breakfast stalls, older men playing chess, children running. What do you love about this lane?", "Đầu ngõ có hàng ăn sáng, các bác đánh cờ, trẻ con chạy chơi. Bạn thích điều gì ở đây?"),
      spoken: l("我就喜欢这条街的烟火气，一早就能听见卖豆浆的吆喝声。", "I love the everyday bustle here. You can hear the soy milk vendor calling out at dawn.", "Mình thích cái không khí đời thường ở phố này, sáng sớm đã nghe tiếng rao sữa đậu nành."),
      usage: l("日常生活热闹又亲切的感觉。这里说的是氛围。", "The warm bustle of everyday life. Here it describes an atmosphere.", "Cảm giác nhộn nhịp, gần gũi của đời sống thường ngày. Ở đây nói về bầu không khí."),
      retell: l("这儿早上有早点摊，街坊买完菜还会停下来聊几句。", "There are breakfast stalls in the morning. Neighbors stop to chat after shopping.", "Ở đây sáng có hàng ăn, bà con đi chợ về còn dừng lại trò chuyện."),
    },
    {
      kind: "成语", term: "千篇一律", listener: "店主",
      cue: l("改造后的三条街都开了同样的店、挂了同样的招牌。你怎么跟朋友吐槽？", "Three renovated streets now have identical shops and signs. Complain to a friend.", "Ba phố sửa xong đều có cửa hàng và biển hiệu giống hệt nhau. Bạn than với bạn bè thế nào?"),
      spoken: l("这几条街改完怎么都千篇一律了？我都快认不出咱家那条了。", "Why do all these streets look identical now? I can barely recognize ours.", "Sửa xong sao phố nào cũng giống hệt nhau thế? Mình sắp không nhận ra phố nhà mình rồi."),
      usage: l("差不多一个样，缺少特色。有批评意味，提建议时说具体一点。", "Everything looks the same and lacks character. It's critical, so make suggestions specific.", "Cái nào cũng như nhau, thiếu nét riêng. Có ý chê, khi góp ý nên nói cụ thể."),
      retell: l("我很喜欢您店里原来那块手写招牌，能留下来吗？", "I loved your shop's original hand-painted sign. Could you keep it?", "Tôi rất thích tấm biển viết tay cũ của cửa hàng, anh chị giữ lại được không?"),
    },
  ],
  "tea-guests": [
    {
      kind: "俗语", term: "茶七饭八酒十分", listener: "朋友",
      cue: l("长辈倒茶时特意留出一截空。你听过哪句老话能解释这种做法？", "An older host leaves room at the top of the teacup. What old saying might explain it?", "Người lớn rót trà cố ý chừa một khoảng ở miệng chén. Bạn biết câu xưa nào giải thích thói quen này?"),
      spoken: l("我外公常说，茶七饭八酒十分。他倒茶总留点空。", "Grandpa used to say seven tenths for tea, eight for rice, full for wine. He always left room for tea.", "Ông ngoại mình hay nói trà bảy phần, cơm tám phần, rượu mười phần. Rót trà ông luôn chừa chỗ."),
      usage: l("有些地方这样讲待客。各家习惯不同，添不添都先问本人。", "One regional hosting custom. Families differ, so ask before refilling anything.", "Một cách nói về đãi khách ở vài nơi. Mỗi nhà mỗi khác, rót thêm gì cũng nên hỏi trước."),
      retell: l("茶有点烫，我给你留点地方拿杯子。还要添吗？", "The tea is hot. I'll leave room so you can hold the cup. Would you like more?", "Trà hơi nóng, mình chừa chỗ cho bạn cầm chén nhé. Bạn uống thêm không?"),
    },
    {
      kind: "习语", term: "点到为止", listener: "长辈",
      cue: l("搭档想热情一点，客人说不用了，他还想再劝两遍。你怎么小声提醒？", "Your cohost wants to insist after a guest declines. Give them a quiet reminder.", "Khách đã từ chối mà người cùng tiếp khách vẫn muốn mời thêm vài lần. Bạn nhắc khẽ thế nào?"),
      spoken: l("咱们点到为止吧，人家说不喝了，就别再劝了。", "Let's leave it there. They've said they're done, so let's not push.", "Mình mời vừa thôi nhé, khách bảo không uống nữa thì đừng ép."),
      usage: l("做到合适的程度就停。提醒搭档时用“咱们”更柔和。", "Stop when you've done enough. Including yourself makes the reminder gentler.", "Biết dừng đúng lúc. Dùng cách xưng hô bao gồm cả mình thì lời nhắc nhẹ hơn."),
      retell: l("您慢慢坐，想再喝的时候跟我说一声就好。", "Please make yourself comfortable. Let me know if you'd like more.", "Bác cứ ngồi chơi, khi nào muốn uống thêm thì bảo cháu nhé."),
    },
  ],
  "paper-cut-booth": [
    {
      kind: "歇后语", term: "王婆卖瓜——自卖自夸", listener: "来宾",
      cue: l("你夸自己剪的小鱼最好看，说完又有点不好意思。怎么圆回来？", "You just called your own paper fish the prettiest. Laugh at yourself.", "Bạn vừa khen con cá giấy mình cắt đẹp nhất rồi thấy hơi ngại. Bạn tự trêu thế nào?"),
      spoken: l("我这算不算王婆卖瓜——自卖自夸？还是你们来评吧。", "Am I just singing my own praises? I'll let you decide.", "Thế này có phải mình tự bán tự khen không nhỉ? Để mọi người nhận xét nhé."),
      usage: l("卖瓜的人夸自己的瓜。适合自嘲，用来说别人有挖苦的意思。", "A seller praises their own melons. Funny about yourself, sarcastic about others.", "Người bán dưa tự khen dưa mình. Tự trêu thì vui, nói người khác lại thành mỉa mai."),
      retell: l("这条鱼是我剪的，您觉得哪儿还可以改？", "I cut out this fish. What could I improve?", "Con cá này do tôi cắt, anh chị thấy chỗ nào còn sửa được?"),
    },
    {
      kind: "流行表达", term: "出片", listener: "手艺人",
      cue: l("朋友想给剪纸拍照。你知道红纸贴在有光的窗上特别好看，怎么建议？", "A friend wants a photo. The red paper looks great against a bright window. Suggest a spot.", "Bạn muốn chụp ảnh tranh cắt giấy. Giấy đỏ lên hình đẹp khi dán ở cửa sổ sáng. Bạn gợi ý thế nào?"),
      spoken: l("贴窗边拍吧，光一透过来特别出片。", "Try the window. With the light coming through, it photographs beautifully.", "Chụp cạnh cửa sổ đi, ánh sáng xuyên qua lên hình đẹp lắm."),
      usage: l("很容易拍出好看的照片。拍照、旅行时常听到。", "It's easy to get a great shot. Common in photography and travel talk.", "Dễ chụp được ảnh đẹp. Hay nghe khi nói về chụp ảnh hoặc đi chơi."),
      retell: l("我能拿到窗边拍一张吗？那儿光好，花纹看得清楚。", "May I take it to the window for a photo? The light shows the pattern well.", "Cháu mang ra gần cửa sổ chụp một tấm được không ạ? Ở đó sáng, nhìn rõ hoa văn."),
    },
  ],
  // 8 楼
  "concert-buddy": [
    {
      kind: "流行表达", term: "氛围感", listener: "长辈",
      cue: l("灯一暗，全场拿起小灯一起摇。照片拍不清人，朋友问你为什么还喜欢这张。", "The audience sways with tiny lights. Faces are blurry. Why do you still love the photo?", "Đèn tắt, cả khán phòng cùng lắc đèn nhỏ. Ảnh không rõ mặt, sao bạn vẫn thích?"),
      spoken: l("人是拍糊了，可这张氛围感特别好。", "The faces are blurry, but this shot really captures the mood.", "Mặt người thì nhòe nhưng tấm này bắt được không khí quá hay."),
      usage: l("照片或现场给人的整体感觉。说完补个细节更生动。", "The mood of a photo or place. Bring it to life with a detail.", "Cảm giác chung mà bức ảnh hay khung cảnh mang lại. Thêm một chi tiết sẽ sinh động hơn."),
      retell: l("您看这一片小灯，我一看到就想起大家一起唱的那一刻。", "See all those little lights? They take me back to everyone singing together.", "Bác nhìn những đốm sáng này xem, cháu nhìn là nhớ ngay lúc cả hội trường cùng hát."),
    },
    {
      kind: "网络用语", term: "路转粉", listener: "同事",
      cue: l("陪朋友去看演出，之前只听过一首歌，散场时你已经关注了乐队。怎么发动态？", "You went along knowing one song and left following the band. Post about it.", "Bạn đi xem cùng bạn bè, trước đó chỉ biết một bài mà về đã theo dõi cả ban nhạc. Bạn đăng gì?"),
      spoken: l("本来是陪朋友来的，听完现场直接路转粉！", "I went to keep a friend company. One live show and I'm a fan!", "Ban đầu chỉ đi cùng bạn, nghe diễn trực tiếp xong thành fan luôn!"),
      usage: l("从“路人”变成粉丝。说自己被一场表演打动了。", "From casual observer to fan. Say it when a performance wins you over.", "Từ người qua đường thành người hâm mộ. Dùng khi một màn diễn khiến mình yêu thích."),
      retell: l("我以前不太了解这支乐队，听完现场就喜欢上了。", "I barely knew this band before. Seeing them live won me over.", "Trước đây mình ít biết ban nhạc này, nghe trực tiếp rồi thì thích luôn."),
    },
  ],
  "pin-trade": [
    {
      kind: "网络用语", term: "吃谷", listener: "家人",
      cue: l("你在展会上买了两枚徽章，朋友问你最近在迷什么。用圈里的说法怎么答？", "You bought two badges at a convention. Tell a fellow fan what you're into.", "Bạn mua hai huy hiệu ở hội chợ. Dùng tiếng lóng trong cộng đồng để kể mình đang mê gì?"),
      spoken: l("最近开始吃谷了，不过这个月只买了两个小徽章。", "I've gotten into collecting merch, though I only bought two little badges this month.", "Dạo này mình bắt đầu sưu tầm đồ lưu niệm của nhân vật, tháng này chỉ mua hai huy hiệu nhỏ thôi."),
      usage: l("“谷子”是粉丝说的周边。“吃谷”常指买、收这些小物件。", "Fans call merchandise “谷子”. The phrase usually means buying or collecting it.", "Fan gọi đồ lưu niệm là “谷子”. Cụm này thường chỉ việc mua hoặc sưu tầm những món đó."),
      retell: l("我喜欢收集印着这个角色的小东西。你看，这两枚是徽章。", "I like collecting little things with this character on them. Look, these are two badges.", "Con thích sưu tầm đồ có hình nhân vật này. Đây là hai chiếc huy hiệu ạ."),
    },
    {
      kind: "流行表达", term: "出圈", listener: "长辈",
      cue: l("起初只有同好认识这只兔子，现在连不逛展的朋友都认得。你怎么形容这种变化？", "Only fans knew this rabbit before. Now even friends who skip conventions recognize it. What changed?", "Trước chỉ người cùng sở thích biết chú thỏ này, giờ cả bạn bè không đi hội chợ cũng nhận ra. Bạn nói sao?"),
      spoken: l("这只兔子真出圈了，连我爸都拿它当头像。", "This rabbit has gone mainstream. Even my dad uses it as his profile picture.", "Chú thỏ này nổi ra ngoài cộng đồng rồi, bố mình cũng dùng làm ảnh đại diện."),
      usage: l("从小圈子传到更广的人群。可以说角色、作品或某个片段。", "Popularity spread beyond a niche. Use it for characters, works or clips.", "Được biết tới ngoài nhóm người hâm mộ ban đầu. Có thể nói về nhân vật, tác phẩm hay đoạn phim."),
      retell: l("以前只有看过漫画的人认识它，现在很多人都知道了。", "It used to be known only to readers of the comic. Now lots of people recognize it.", "Trước chỉ người đọc truyện mới biết nó, giờ nhiều người nhận ra rồi ạ."),
    },
  ],
  "park-reset": [
    {
      kind: "流行表达", term: "松弛感", listener: "同事",
      cue: l("朋友一个人在草地上慢悠悠地吃橘子，手机都没拿出来。你最羡慕什么？", "A friend slowly eats an orange on the grass without reaching for a phone. What do you envy?", "Bạn của bạn thong thả ăn quýt trên cỏ, chẳng mở điện thoại. Bạn thấy thích nhất điều gì?"),
      spoken: l("你这松弛感我真得学学，出来坐会儿也不惦记消息。", "I could learn from how relaxed you are, sitting here without worrying about messages.", "Mình phải học cách thư thái như bạn, ngồi đây mà không bận tâm tin nhắn."),
      usage: l("放松、从容的状态。夸朋友可以，别用来要求别人必须放松。", "A sense of ease. A compliment for a friend, not a demand that someone relax.", "Trạng thái thảnh thơi, tự nhiên. Dùng để khen, đừng ép người khác phải thư giãn."),
      retell: l("中午我也想出去坐十分钟，先把手机收起来。", "I'd like to sit outside for ten minutes at lunch too and put my phone away.", "Trưa nay mình cũng muốn cất điện thoại, ra ngoài ngồi mười phút."),
    },
    {
      kind: "网络用语", term: "回血", listener: "家人",
      cue: l("早上忙得没力气，午休在公园走一圈，精神好多了。怎么给朋友发消息？", "After a draining morning, a lap of the park perks you up. Text a friend.", "Sáng mệt rã rời, trưa đi một vòng công viên thì tỉnh táo hơn. Bạn nhắn gì cho bạn thân?"),
      spoken: l("出来晒了十分钟太阳，总算回血了。", "Ten minutes in the sun and I've finally got a bit of energy back.", "Ra nắng mười phút, cuối cùng cũng hồi được chút năng lượng."),
      usage: l("借游戏里恢复生命值的说法，打趣自己又有精神了。", "Healing in a game becomes a playful way to say you've recharged.", "Mượn cách nói hồi máu trong trò chơi để đùa rằng mình đã lấy lại sức."),
      retell: l("刚才去公园走了一圈，现在感觉精神多了。", "I just walked around the park and feel much more awake now.", "Con vừa đi một vòng công viên, giờ thấy tỉnh táo hơn nhiều rồi."),
    },
  ],
  "group-reply": [
    {
      kind: "流行表达", term: "接梗", listener: "主管",
      cue: l("同事发了一张猫举手的图，朋友顺着图开了个玩笑。你怎么夸他反应快？", "A coworker posts a cat raising a paw. A friend builds a joke on it. Praise their quick wit.", "Đồng nghiệp gửi ảnh mèo giơ chân, bạn của bạn đùa tiếp theo ảnh. Bạn khen họ nhanh trí thế nào?"),
      spoken: l("你也太会接梗了，猫刚举手，你就给它排了个早班。", "You're so quick with a joke. The cat puts a paw up and you've given it the early shift!", "Bạn bắt miếng nhanh thật, mèo vừa giơ chân là bạn xếp luôn ca sáng cho nó!"),
      usage: l("听懂笑点，顺着再说一句。工作群里还要问清正事。", "You catch a joke and play along. In work chats, still confirm the task.", "Hiểu ý đùa và đối đáp tiếp. Trong nhóm công việc vẫn cần xác nhận việc chính."),
      retell: l("刚才那张图是在开玩笑，明天早班我来值。", "The picture was a joke. I'll take tomorrow's early shift.", "Ảnh lúc nãy chỉ là nói vui, ca sáng mai em trực ạ."),
    },
    {
      kind: "网络用语", term: "已读乱回", listener: "同事",
      cue: l("群里问“几点到”，你却回了句“少放辣”。发现回错群，怎么自嘲？", "The group asks when you'll arrive. You reply “Less chili.” Joke about answering the wrong chat.", "Nhóm hỏi mấy giờ tới, bạn lại nhắn “ít cay thôi”. Nhận ra nhầm nhóm, bạn tự trêu thế nào?"),
      spoken: l("不好意思，我这是已读乱回。刚才在点菜，我六点到。", "Sorry, that reply was way off. I was ordering dinner. I'll be there at six.", "Xin lỗi, mình đọc một đằng trả lời một nẻo. Nãy đang gọi món, sáu giờ mình tới."),
      usage: l("模仿“已读不回”，调侃回复答非所问。玩笑后补上正经答案。", "A twist on “left on read” for an off-topic reply. Give the real answer next.", "Biến tấu câu “đã xem không trả lời”, trêu việc trả lời lạc đề. Nói vui xong nhớ trả lời đúng."),
      retell: l("抱歉，刚才回错群了。我六点到门口。", "Sorry, wrong chat. I'll be at the entrance at six.", "Xin lỗi, mình vừa nhắn nhầm nhóm. Sáu giờ mình tới cửa."),
    },
  ],
  "live-shop": [
    {
      kind: "网络用语", term: "拔草", listener: "店员",
      cue: l("你看直播很想买杯子，试过才发现太沉，决定不买了。怎么跟朋友说？", "A livestream sold you on a cup until you felt its weight. Tell a friend you've lost interest.", "Xem livestream thì rất muốn mua cốc, cầm thử thấy nặng nên thôi. Bạn kể với bạn thân thế nào?"),
      spoken: l("这杯子拿起来也太沉了，彻底拔草，不买了。", "Picking it up put me right off. It's too heavy. I'll pass.", "Vừa cầm cốc lên là mình hết muốn mua, nặng quá nên thôi."),
      usage: l("这里是打消购买念头。也有人用它说终于买到了，最好补一句结果。", "Here you lost interest. Some use it for finally buying something. Say what happened.", "Ở đây là hết muốn mua. Có người lại dùng khi cuối cùng đã mua được, nên nói rõ kết quả."),
      retell: l("这只杯子对我来说有点重，我想再看看轻一点的。", "This cup feels a bit heavy. I'd like to see a lighter one.", "Cốc này hơi nặng với tôi, cho tôi xem loại nhẹ hơn nhé."),
    },
    {
      kind: "流行表达", term: "反向带货", listener: "观众",
      cue: l("主播想演示杯子不漏，水却洒了一桌。你会怎么跟熟人开玩笑？", "The host tries to show the cup won't leak and soaks the table. Joke with a friend.", "Người bán định chứng minh cốc không rò mà nước đổ đầy bàn. Bạn trêu với bạn bè thế nào?"),
      spoken: l("这简直是反向带货，我刚把杯子从购物车里删了。", "Talk about a sales pitch backfiring. I just removed the cup from my cart!", "Quảng cáo kiểu này làm người ta hết muốn mua, mình vừa bỏ cốc ra khỏi giỏ hàng rồi."),
      usage: l("本想推销，反而让人不想买。带调侃意味，公开说明要讲事实。", "A sales pitch that puts people off. It's teasing. Stick to facts in public.", "Định bán hàng lại khiến người xem hết muốn mua. Có ý trêu, khi nói công khai nên nêu sự thật."),
      retell: l("刚才演示时杯子漏水了，我们先检查杯盖，再试一次。", "The cup leaked in our demo. We'll check the lid and try again.", "Cốc vừa bị rò trong lúc thử, chúng tôi sẽ kiểm tra nắp rồi thử lại."),
    },
  ],
  // 9 楼
  "phone-upgrade": [
    {
      kind: "流行表达", term: "钉子户", listener: "店员",
      cue: l("手机用了六年，朋友每年催你换，你都觉得还能用。怎么笑自己？", "Six years with one phone and friends still urge you to upgrade. Joke about yourself.", "Dùng điện thoại sáu năm, năm nào bạn bè cũng giục đổi mà bạn vẫn thấy dùng được. Bạn tự trêu thế nào?"),
      spoken: l("我算这款手机的钉子户了，换块电池还能再用两年。", "I'm one of the last holdouts on this model. A new battery could get me two more years.", "Mình thuộc hội bám trụ với mẫu này rồi, thay pin chắc còn dùng thêm hai năm."),
      usage: l("数码圈借来笑自己一直不换机。原词另有含义，别随便称呼别人。", "In gadget talk, a playful name for yourself when you resist upgrading. It has other senses, so avoid labeling others.", "Trong giới công nghệ, từ tự trêu khi mãi không đổi máy. Từ gốc có nghĩa khác, tránh gọi người khác như vậy."),
      retell: l("这款我用了六年，想先问问换电池多少钱。", "I've used this model for six years. How much would a battery replacement cost?", "Tôi dùng mẫu này sáu năm rồi, muốn hỏi thay pin hết bao nhiêu."),
    },
    {
      kind: "网络用语", term: "等等党", listener: "同事",
      cue: l("新手机刚发布，朋友催你首发就买。你打算等降价再看，怎么答？", "A friend wants you to buy on launch day. You prefer to wait for a price drop. Reply.", "Điện thoại mới vừa ra, bạn bè giục mua ngay. Bạn muốn chờ giảm giá thì trả lời sao?"),
      spoken: l("我还是当个等等党吧，等价格下来再说。", "I'll join the wait-and-see crowd and revisit it when the price drops.", "Mình cứ theo hội chờ giá xuống rồi tính sau."),
      usage: l("网上自称愿意等降价或等实测再买的人。这里的“党”指一群人。", "An online label for shoppers waiting for deals or real tests. “党” means a group here.", "Cách tự gọi trên mạng của người chờ giảm giá hoặc đánh giá thực tế rồi mới mua. “党” ở đây là hội."),
      retell: l("我不急着换，想等价格低一点再决定。", "I'm in no rush to upgrade. I'll decide when it's cheaper.", "Mình chưa vội đổi, đợi giá thấp hơn rồi quyết định."),
    },
  ],
  "ai-photo": [
    {
      kind: "流行表达", term: "AI 味儿", listener: "同事",
      cue: l("朋友发来一张猫的照片，毛发整齐得像复制出来的。你想说自己的第一印象，怎么留点余地？", "A cat's fur looks copied and pasted. Share your first impression without claiming certainty.", "Lông mèo trong ảnh đều như sao chép. Bạn nói ấn tượng ban đầu thế nào mà không khẳng định chắc chắn?"),
      spoken: l("这张图有点 AI 味儿，猫毛也太整齐了吧。不过我可说不准。", "It has a bit of an AI look. The fur seems too neat, but I can't tell for sure.", "Ảnh này trông hơi giống do AI tạo, lông mèo đều quá. Nhưng mình không dám chắc."),
      usage: l("说图片或文字像机器生成的。这是印象，不能当成证据。", "The image or text feels machine-generated. An impression isn't proof.", "Ảnh hoặc chữ có vẻ do máy tạo ra. Cảm giác này không phải bằng chứng."),
      retell: l("毛发看着有点奇怪，图片来源还没核实，先别下结论。", "The fur looks odd. We haven't verified the source. Let's hold off on conclusions.", "Lông trông hơi lạ, nguồn ảnh chưa được xác minh nên khoan kết luận."),
    },
    {
      kind: "成语", term: "真假难辨", listener: "家人",
      cue: l("两张照片并排放，一张是合成的，你看了好久还选不出来。你会怎么形容？", "One of two photos is edited. After a long look you still can't tell which. Describe it.", "Trong hai ảnh đặt cạnh nhau có một ảnh ghép. Nhìn mãi vẫn không phân biệt được, bạn nói sao?"),
      spoken: l("这两张照片放一块儿，真是真假难辨。我得找找原图。", "It's so hard to tell which photo is real. I need to find the originals.", "Hai ảnh này thật giả khó phân biệt quá, mình phải tìm ảnh gốc."),
      usage: l("很难分清真的和假的。只表示难判断，没说哪张有问题。", "It's hard to tell real from fake. You haven't identified a fake yet.", "Khó phân biệt thật giả. Chỉ nói khó đánh giá, chưa xác định ảnh nào có vấn đề."),
      retell: l("我还看不出哪张改过，咱们先找原来发图的人问问。", "I can't tell which was changed. Let's ask whoever posted them first.", "Con chưa biết ảnh nào đã sửa, mình hỏi người đăng ảnh ban đầu trước nhé."),
    },
  ],
  "feed-loop": [
    {
      kind: "网络用语", term: "硬控", listener: "长辈",
      cue: l("本来只想划过去，结果盯着小狗学下楼看了整整两分钟。怎么写一条有趣的评论？", "You meant to scroll on but watched a puppy learn stairs for two full minutes. Leave a fun comment.", "Định lướt qua mà bạn xem cún con tập xuống cầu thang suốt hai phút. Bạn bình luận vui thế nào?"),
      spoken: l("被这只小狗硬控两分钟，我连屏幕都忘了划。", "That puppy had me glued to the screen for two minutes. I forgot to scroll.", "Chú cún này giữ chân mình suốt hai phút, quên cả lướt."),
      usage: l("借游戏里被限制行动的说法，夸张地说看得挪不开眼。常接时长。", "A gaming term for losing control becomes a joke about being glued to something. Often add a duration.", "Mượn từ chỉ bị khống chế trong game để nói vui là không rời mắt được. Thường thêm khoảng thời gian."),
      retell: l("那只小狗学下楼太可爱了，我从头看到尾。", "The puppy learning to go downstairs was adorable. I watched the whole thing.", "Chú cún tập xuống cầu thang đáng yêu quá, cháu xem từ đầu đến cuối luôn ạ."),
    },
    {
      kind: "流行表达", term: "电子榨菜", listener: "家人",
      cue: l("朋友好奇你为什么每次吃饭都要打开同一部老剧。你怎么介绍这个习惯？", "A friend wonders why you put on the same old show at every meal. Explain the habit.", "Bạn bè thắc mắc sao bữa nào bạn cũng mở lại một bộ phim cũ. Bạn giải thích thói quen này thế nào?"),
      spoken: l("这部老剧就是我的电子榨菜，吃饭的时候放一集正好。", "This old show is my digital side dish. One episode goes perfectly with dinner.", "Bộ phim cũ này là “món ăn kèm” trên màn hình của mình, ăn cơm mở một tập là vừa."),
      usage: l("把吃饭时配着看的轻松内容比作小菜。跟熟人聊习惯时用。", "Light entertainment with a meal, like a side dish. Casual talk about viewing habits.", "Ví nội dung giải trí nhẹ nhàng xem lúc ăn như món ăn kèm. Dùng khi trò chuyện thân mật."),
      retell: l("我一个人吃饭时，喜欢放一集熟悉的电视剧。", "I like putting on a familiar episode when I eat alone.", "Lúc ăn cơm một mình con thích mở một tập phim quen thuộc."),
    },
  ],
  "ai-minutes": [
    {
      kind: "网络用语", term: "AI 幻觉", listener: "主管",
      cue: l("工具把没开过的会写得有时间有地点。跟熟同事吐槽，怎么说出好笑的地方？", "The tool gives a time and place for a meeting that never happened. Joke with a close coworker.", "Công cụ ghi cả giờ và nơi của cuộc họp chưa từng diễn ra. Bạn than vui với đồng nghiệp thân thế nào?"),
      spoken: l("这下见识到 AI 幻觉了，连没开过的会都写得有鼻子有眼的。", "Now I know what an AI hallucination looks like. It made up a very convincing meeting we never had.", "Giờ mình mới thấy AI “ảo giác” là thế nào, cuộc họp không có thật mà nó kể chi tiết như thật."),
      usage: l("模型编出了看似可信的内容。这里说工具的输出，工作中要指出错在哪儿。", "A model invents plausible details. At work, specify which part of the output is wrong.", "Mô hình bịa ra thông tin nghe có vẻ đáng tin. Khi làm việc cần chỉ rõ chỗ sai trong kết quả."),
      retell: l("纪要里多了一场没有举行的会议，我会对照日程更正。", "The minutes include a meeting that didn't happen. I'll check the calendar and correct it.", "Biên bản ghi thừa một cuộc họp không diễn ra. Em sẽ đối chiếu lịch và sửa lại ạ."),
    },
    {
      kind: "歇后语", term: "打破砂锅——问到底", listener: "新同事",
      cue: l("工具把建议写成决定。你追着问谁提的、谁批准的，怎么形容自己这一串问题？", "A suggestion became a decision in the summary. You ask who suggested and approved it. Complete the saying.", "Bản tóm tắt biến đề xuất thành quyết định. Bạn hỏi ai đề xuất, ai duyệt. Nối vế sau thế nào?"),
      spoken: l("这回我得打破砂锅——问到底。这个时间是谁定的？", "This time I'll keep asking until I get to the bottom of it. Who set the time?", "Lần này mình phải hỏi cho ra nhẽ, rốt cuộc ai đã chốt giờ?"),
      usage: l("砂锅裂纹一直到底。“纹”和“问”音近，表示追问到弄清为止。", "A crack runs to the bottom of the pot. “Crack” and “ask” sound similar. Keep asking until it's clear.", "Vết nứt chạy tới đáy nồi đất. “Vân” và “hỏi” gần âm trong tiếng Trung, ý là hỏi đến cùng."),
      retell: l("咱们回看一下记录，确认是谁提议的、有没有人同意。", "Let's check the notes to see who proposed it and whether anyone agreed.", "Mình xem lại ghi chép để biết ai đề xuất và đã có ai đồng ý chưa."),
    },
  ],
  "robot-demo": [
    {
      kind: "网络用语", term: "翻车", listener: "客户",
      cue: l("机器狗彩排一直走得稳，一上台就绊了一下。你怎么在内部群里说？", "The robot dog rehearsed perfectly but stumbled onstage. Tell the team chat.", "Chó robot chạy thử rất ổn, vừa lên sân khấu lại vấp. Bạn báo trong nhóm nội bộ thế nào?"),
      spoken: l("刚才的演示差点翻车，还好它自己站稳了。", "The demo almost went sideways. Luckily it steadied itself.", "Màn trình diễn vừa rồi suýt hỏng, may mà nó tự đứng vững lại."),
      usage: l("原指车辆翻倒，网上也说展示意外出错。客户面前描述观察到的现象。", "Literally a vehicle overturning. Online it can mean a demo went wrong. State observations to clients.", "Nghĩa gốc là lật xe, trên mạng còn chỉ màn thể hiện gặp sự cố. Với khách nên tả điều quan sát được."),
      retell: l("刚才它过门槛时晃了一下，随后恢复了平衡。", "It wobbled crossing the threshold and then regained its balance.", "Vừa rồi nó hơi chao lúc qua ngưỡng cửa, sau đó đã lấy lại thăng bằng."),
    },
    {
      kind: "流行表达", term: "科技感", listener: "来宾",
      cue: l("朋友问现场哪一幕最像科幻片，你想夸灯光和机械动作配合得好。怎么说？", "A friend asks what felt like science fiction. Praise the way the lights and movement worked together.", "Bạn hỏi cảnh nào giống phim khoa học viễn tưởng nhất. Bạn khen ánh sáng phối hợp với chuyển động thế nào?"),
      spoken: l("灯一亮，机械臂同时展开，那个画面科技感十足。", "The lights came on and the arms opened together. It looked so futuristic.", "Đèn bật lên, các cánh tay máy đồng loạt mở ra, khung cảnh đầy chất công nghệ."),
      usage: l("看着很有未来气息。说外观或体验，不能替代性能说明。", "It looks futuristic. Describe appearance or experience separately from performance.", "Trông rất hiện đại, có cảm giác tương lai. Tả vẻ ngoài hay trải nghiệm, không thay cho thông số."),
      retell: l("灯亮时两只机械臂会同时展开，您可以从侧面看清动作。", "Both arms open when the lights come on. You can see the motion clearly from the side.", "Khi đèn sáng, hai cánh tay máy sẽ cùng mở ra. Anh chị xem từ bên cạnh sẽ thấy rõ chuyển động."),
    },
  ],
  // 10 楼
  "news-source": [
    {
      kind: "网络用语", term: "有图有真相", listener: "家人",
      cue: l("模拟消息说“周末地铁免费”。群友觉得有截图就可信，你怎么借一句老梗提醒他？", "In a mock chat, a screenshot says the metro is free this weekend. Use a familiar meme to question the proof.", "Trong nhóm giả định có ảnh chụp tin cuối tuần đi tàu miễn phí. Bạn dùng câu đùa quen thuộc nào để nhắc mọi người kiểm tra?"),
      spoken: l("都说有图有真相，可这图连哪个城市都没写啊。", "They say a picture is proof, but this one doesn't even name the city.", "Ai cũng bảo có ảnh là có bằng chứng, nhưng ảnh này còn chẳng ghi thành phố nào."),
      usage: l("网上常用来要图或打趣。截图也可能缺少关键信息。", "An old online call for pictures, often ironic. Screenshots can leave out vital details.", "Câu đùa trên mạng khi đòi xem ảnh. Ảnh chụp màn hình vẫn có thể thiếu thông tin quan trọng."),
      retell: l("我刚发的图没写城市和日期，先别转，我去找原公告。", "My screenshot has no city or date. Please hold off sharing while I find the original notice.", "Ảnh con vừa gửi không có tên thành phố và ngày. Cả nhà khoan chuyển tiếp, để con tìm thông báo gốc."),
    },
    {
      kind: "成语", term: "张冠李戴", listener: "群友",
      cue: l("你把另一个城市去年的优惠当成了本地这周的活动。你怎么跟朋友认错？", "You mixed up another city's offer from last year with a local event this week. Admit it to a friend.", "Bạn nhầm ưu đãi năm ngoái của nơi khác thành chương trình tuần này ở chỗ mình. Bạn nhận lỗi thế nào?"),
      spoken: l("怪我张冠李戴，把别的城市的通知当成咱们这儿的了。", "My mistake. I mixed up another city's notice with one for here.", "Lỗi tại mình, lấy nhầm thông báo của thành phố khác thành của chỗ mình."),
      usage: l("把张家的帽子戴在李家人头上。比喻把对象弄错，常用来纠正误会。", "Putting the Zhang family's hat on a Li means attributing something to the wrong person or place.", "Đội mũ của người họ Trương lên đầu người họ Lý. Ví chuyện gán nhầm người hoặc nhầm nơi."),
      retell: l("更正一下，刚才那张图是别的城市去年的通知，请别按它安排行程。", "Correction. That was another city's notice from last year. Please don't plan your trip around it.", "Mình xin đính chính, ảnh đó là thông báo năm ngoái của thành phố khác. Mọi người đừng dựa vào đó để lên lịch đi nhé."),
    },
  ],
  "rainy-delivery": [
    {
      kind: "流行表达", term: "换位思考", listener: "骑手",
      cue: l("大雨里外卖还没到，朋友正准备催单。怎么请他从送餐的人那边想一想？", "A friend wants to chase a late delivery in heavy rain. Invite them to consider the courier's situation.", "Mưa to, đồ ăn chưa tới, bạn định giục đơn. Bạn nhắc người ấy thử nghĩ từ phía người giao hàng thế nào?"),
      spoken: l("咱们换位思考一下，雨这么大，骑车也不安全啊。", "Let's put ourselves in their shoes. It's risky riding in rain like this.", "Mình thử đặt mình vào vị trí của họ xem, mưa thế này đi xe cũng nguy hiểm."),
      usage: l("从对方的位置想问题。用“咱们”一起商量，语气更柔和。", "Consider the other person's perspective. Saying “let's” softens the suggestion.", "Đặt mình vào vị trí của người khác. Rủ cùng suy nghĩ sẽ nhẹ nhàng hơn."),
      retell: l("雨太大了，您找个安全的地方先歇会儿，我这边不急。", "The rain's heavy. Please stop somewhere safe. I'm in no hurry.", "Mưa to quá, anh chị cứ tìm chỗ an toàn nghỉ trước nhé, tôi không vội."),
    },
    {
      kind: "俗语", term: "远水解不了近渴", listener: "同事",
      cue: l("有人提议以后给小区加个雨棚，可这会儿骑手正被雨淋着。怎么把讨论拉回眼前？", "Someone suggests a future shelter but couriers are getting soaked now. Bring the conversation back to today.", "Có người đề xuất sau này làm mái che, nhưng người giao hàng đang ướt mưa. Bạn kéo câu chuyện về hiện tại thế nào?"),
      spoken: l("雨棚是个好主意，可远水解不了近渴，今天先让大家进门厅避雨吧。", "A shelter sounds good, but it won't help right now. Let's open the lobby to people today.", "Mái che là ý hay nhưng nước xa không cứu được lửa gần. Hôm nay mình cho mọi người vào sảnh trú mưa trước đi."),
      usage: l("远处的水赶不上眼前的口渴。说长期办法解决不了当前的急事。", "Distant water can't quench thirst now. A long-term fix won't meet the immediate need.", "Nước ở xa không giải được cơn khát trước mắt. Giải pháp dài hạn chưa xử lý được việc gấp."),
      retell: l("建雨棚还得等，今天能不能先开放门厅让人避雨？", "A shelter will take time. Could we open the lobby to people out of the rain today?", "Làm mái che còn phải chờ. Hôm nay mình mở sảnh cho mọi người trú mưa trước được không?"),
    },
  ],
  "three-hosts": [
    {
      kind: "网络用语", term: "云看球", listener: "长辈",
      cue: l("朋友在现场给你拍了球迷区，你在家边看直播边跟大家聊天。怎么打趣自己的参与方式？", "A friend sends fan-zone pictures. You're at home watching live and chatting. Describe your way of joining in.", "Bạn gửi ảnh khu cổ động viên, còn bạn ở nhà xem trực tiếp và trò chuyện. Bạn nói vui về cách tham gia của mình thế nào?"),
      spoken: l("你们在现场，我在家云看球，也跟着喊哑了嗓子。", "You're there in person. I'm watching online at home and I've still shouted myself hoarse.", "Mọi người có mặt ở sân, mình xem bóng đá qua mạng ở nhà mà cũng hò khản giọng."),
      usage: l("“云”加活动，表示在网上远程参与。朋友间也说“云旅游”。", "Add “云” to an activity to join it online. Friends use it for virtual travel too.", "Thêm “云” trước hoạt động để nói tham gia từ xa qua mạng. Cũng có cách nói đi du lịch qua màn hình."),
      retell: l("我在家看比赛直播，还跟在现场的朋友一起聊球。", "I watched the game live online and chatted with friends at the venue.", "Cháu xem trận đấu trực tiếp qua mạng ở nhà và nhắn tin với bạn đang ở sân ạ."),
    },
    {
      kind: "成语", term: "人山人海", listener: "游客",
      cue: l("散场后车站挤满了人，你站在出口十分钟都没挪动。怎么给朋友报个信？", "After the match the station is packed. You've been stuck at the exit for ten minutes. Message a friend.", "Tan trận, nhà ga đông nghịt. Bạn đứng ở lối ra mười phút chưa nhúc nhích, nhắn bạn bè thế nào?"),
      spoken: l("车站这边人山人海，咱们换个地方碰头吧。", "The station's absolutely packed. Let's meet somewhere else.", "Bên ga đông nghịt người, mình đổi chỗ gặp nhé."),
      usage: l("形容人特别多。适合讲现场感受，报道人数要有数据。", "An immense crowd. Good for describing a scene. Use figures for reported attendance.", "Tả cảnh đông người vô cùng. Hợp để kể cảm nhận, còn đưa tin về số người thì cần số liệu."),
      retell: l("车站出口很挤，您可以在广场那边等，别挡着通道。", "The exit is crowded. You can wait by the square and keep the walkway clear.", "Lối ra ga rất đông, anh chị có thể đợi phía quảng trường để lối đi được thông thoáng."),
    },
  ],
  "repair-label": [
    {
      kind: "歇后语", term: "擀面杖吹火——一窍不通", listener: "店员",
      cue: l("朋友问你会不会拆手机换电池。你想幽默地承认一点也不会，怎么接？", "A friend asks if you can replace a phone battery. Finish a joke about having no idea.", "Bạn hỏi bạn biết tháo điện thoại thay pin không. Bạn nối vế sau để tự trêu là hoàn toàn không biết thế nào?"),
      spoken: l("说到拆手机，我是擀面杖吹火——一窍不通。", "Taking a phone apart? I haven't got the slightest clue.", "Nói đến tháo điện thoại thì mình chẳng biết tí gì."),
      usage: l("实心擀面杖没有通气的孔。借“窍”说完全不懂，适合自嘲。", "A solid rolling pin has no air passage. The word for an opening also suggests understanding. Joke about yourself.", "Cây cán bột đặc không có lỗ thông khí. Chơi chữ để tự trêu mình hoàn toàn không hiểu."),
      retell: l("我不懂维修，您能帮我看一下这个电池标志吗？", "I'm unfamiliar with repairs. Could you explain this battery symbol to me?", "Tôi không rành sửa chữa, anh chị giải thích giúp tôi biểu tượng pin này được không?"),
    },
    {
      kind: "流行表达", term: "平替", listener: "家人",
      cue: l("看中一台好修的手机，可价格太高。你想找一台便宜、功能又接近的，怎么问店员？", "The phone you like is easy to repair but expensive. Ask for a cheaper model with similar features.", "Bạn thích một máy dễ sửa nhưng giá cao. Bạn hỏi nhân viên về mẫu rẻ hơn có tính năng gần giống thế nào?"),
      spoken: l("这款有平替吗？我最在意的是换电池方不方便。", "Is there a more affordable alternative to this model? I care most about how easy it is to replace the battery.", "Mẫu này có lựa chọn thay thế rẻ hơn không? Tôi quan tâm nhất là có dễ thay pin không."),
      usage: l("价格更低、能代替原款的选择。购物时说，先讲清哪些功能得保留。", "A cheaper substitute. When shopping, mention the features you still need.", "Lựa chọn thay thế có giá thấp hơn. Khi mua nên nói rõ tính năng nào cần giữ."),
      retell: l("我想再找台便宜点的，也得跟这台一样好换电池。", "I want a cheaper one where the battery is just as easy to replace.", "Con muốn tìm máy rẻ hơn mà vẫn dễ thay pin như máy này."),
    },
  ],
  "news-brief": [
    {
      kind: "成语", term: "断章取义", listener: "观众",
      cue: l("假设报道说“部分车次增开”，朋友转成了“所有车次都增加”。你怎么提醒他读完原文？", "Suppose a report says some services increased. A friend says all did. Remind them to read the context.", "Giả sử bản tin nói tăng một số chuyến, bạn lại kể thành tất cả đều tăng. Bạn nhắc bạn ấy đọc đầy đủ thế nào?"),
      spoken: l("咱们别断章取义了，原文前面还有“部分”两个字呢。", "Let's keep the context. The original said “some” right before that.", "Mình đừng tách câu ra khỏi ngữ cảnh nhé, bản gốc phía trước còn có chữ “một số”."),
      usage: l("只取片段，意思变了。批评语气比较重，播报时直接补回范围。", "Quoting a fragment distorts the meaning. It's a strong criticism. In a briefing, restore the scope.", "Trích một đoạn làm sai ý. Đây là lời phê bình khá nặng, khi đưa tin nên nêu lại phạm vi."),
      retell: l("刚才的例子里，报道提到的是部分车次，其他车次的情况还不清楚。", "In that example the report only mentioned some services. We don't know about the rest.", "Trong ví dụ vừa rồi, bản tin chỉ nhắc đến một số chuyến. Các chuyến còn lại thì chưa rõ."),
    },
    {
      kind: "习语", term: "打个比方", listener: "观众",
      cue: l("同事没听懂“人次”和“人数”的区别。你想用自己坐火车的例子解释，怎么起头？", "A coworker confuses trips with individual passengers. Introduce a train example.", "Đồng nghiệp chưa phân biệt lượt người và số người. Bạn mở đầu ví dụ đi tàu của mình thế nào?"),
      spoken: l("打个比方，我坐火车去一趟再回来，一个人就算两人次。", "For example, if I go by train and return, that's one person but two passenger trips.", "Ví dụ mình đi tàu rồi quay về, một người đã được tính là hai lượt."),
      usage: l("先提醒听众接下来是例子。数字和真实报道要分开说。", "Signal an illustration. Keep example numbers separate from the figures in a report.", "Báo cho người nghe sắp có ví dụ. Tách số minh họa khỏi số liệu của bản tin."),
      retell: l("报道统计的是乘车人次，同一名乘客往返一次会被计入两次。", "The report counts passenger trips. One passenger making a round trip counts twice.", "Bản tin tính lượt hành khách. Một người đi rồi về được tính hai lượt."),
    },
  ],
  ...listeningExpressions,
  ...foodExpressions,
};

/** 和课程原句分开查找，首屏及常规预习不下载口语卡。 */
export function expressionLine(topicId: string, lineKey: string) {
  const match = /^(term|cue|spoken|usage|retell)-([01])$/.exec(lineKey);
  if (!match) return;
  const card = EXPRESSIONS[topicId]?.[Number(match[2])];
  if (!card) return;
  switch (match[1]) {
    case "term": return { zh: card.term };
    case "cue": return card.cue;
    case "spoken": return card.spoken;
    case "usage": return card.usage;
    case "retell": return card.retell;
  }
}
