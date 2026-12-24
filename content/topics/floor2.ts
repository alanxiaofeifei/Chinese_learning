import type { Line, Topic } from "../types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

/** 2 楼 · 跟人热乎起来：闲聊、微信、寒暄，还有把不良说清楚。 */
export const floor2: Topic[] = [
  {
    unreviewed: true,
    id: "weekend",
    floor: 2,
    kind: "life",
    title: l("周末怎么过", "Weekend plans", "Cuối tuần làm gì"),
    scene: l(
      "周五下班前，同事们随口聊周末。你也说说自己的打算，顺便约人。",
      "It's Friday, people are chatting about the weekend. Share your plans and invite someone along.",
      "Thứ sáu sắp tan làm, mọi người nói chuyện cuối tuần. Bạn kể dự định của mình và rủ ai đó đi cùng.",
    ),
    openers: [
      l("这周末有什么安排？", "Any plans this weekend?", "Cuối tuần này có kế hoạch gì không?"),
      l("你是喜欢宅在家，还是喜欢出去？", "Do you like staying in or going out?", "Bạn thích ở nhà hay thích ra ngoài?"),
      l("带孩子一般去哪儿玩？", "Where do you usually take the kids?", "Thường đưa con đi chơi ở đâu?"),
      l("要是我第一次来你们这儿，你带我去哪儿？", "If it were my first time in your town, where would you take me?", "Nếu tôi lần đầu đến chỗ bạn, bạn dẫn tôi đi đâu?"),
    ],
    followUps: ["怎么去？要多长时间？", "跟谁一起去？", "要是下雨呢？"],
    phrases: [
      l("还没想好，到时候再说吧。", "Haven't decided, let's see when the time comes.", "Chưa nghĩ ra, đến lúc đó rồi tính."),
      l("难得休息，我想睡个懒觉。", "I rarely get a day off, I want to sleep in.", "Hiếm khi được nghỉ, mình muốn ngủ nướng."),
      l("要不咱们一起去？", "How about we go together?", "Hay là mình đi cùng nhau?"),
      l("带孩子出去透透气。", "Take the kids out for some fresh air.", "Đưa con ra ngoài cho thoáng."),
      l("下次吧，这周末真走不开。", "Next time, I really can't get away this weekend.", "Để lần sau nhé, cuối tuần này thật sự không đi được."),
    ],
    upgrades: [
      {
        from: "周末我去玩和我的家人。",
        to: "周末我跟家里人出去玩。",
        why: {
          en: "“跟 + person” goes before the verb. “家里人” is warmer than “我的家人”.",
          vi: "“跟 + người” đứng trước động từ. “家里人” thân mật hơn “我的家人”.",
        },
      },
      {
        from: "我不能去，我有事情。",
        to: "不巧，那天正好有点儿事，下次一定。",
        why: {
          en: "A soft refusal: bad timing + small reason + next time.",
          vi: "Từ chối khéo: không đúng lúc + lý do nhỏ + hẹn lần sau.",
        },
      },
    ],
    homework: l("约一个朋友周末喝咖啡，像发语音一样自然。", "Invite a friend for weekend coffee, as natural as a voice message.", "Rủ một người bạn đi cà phê cuối tuần, tự nhiên như gửi tin thoại."),
  },
  {
    unreviewed: true,
    id: "wechat-tone",
    floor: 2,
    kind: "life",
    title: l("微信聊天怎么回", "Texting like a local", "Nhắn WeChat như người bản xứ"),
    scene: l(
      "同一句话，加不加“哈”“呢”“啦”，语气完全不一样。一起把几条微信改得像中国人发的。",
      "The same sentence feels different with 哈, 呢 or 啦. Rewrite a few messages so they read like a native wrote them.",
      "Cùng một câu, thêm 哈, 呢, 啦 là sắc thái khác hẳn. Cùng sửa vài tin nhắn cho giống người Trung Quốc viết.",
    ),
    openers: [
      l("别人发“在吗”，你一般怎么回？", "When someone texts “在吗”, how do you reply?", "Ai đó nhắn “在吗”, bạn thường trả lời thế nào?"),
      l("你觉得只回一个“嗯”，对方会怎么想？", "How does a bare “嗯” come across?", "Chỉ trả lời “嗯” thì người kia nghĩ sao?"),
      l("请人帮忙，微信上怎么开口？", "How do you ask for a favour over WeChat?", "Nhờ ai giúp trên WeChat thì mở lời thế nào?"),
      l("聊到最后，怎么自然地结束？", "How do you end a chat naturally?", "Kết thúc cuộc trò chuyện sao cho tự nhiên?"),
    ],
    followUps: ["这句发给老板行不行？", "发给客户呢？要改哪里？", "你手机里有没有看不懂的中文消息？念给我听听。"],
    phrases: [
      l("好嘞，马上发你。", "Sure thing, sending it right over.", "OK, gửi bạn ngay."),
      l("不急，你先忙。", "No rush, finish what you're doing first.", "Không gấp đâu, bạn cứ làm việc đi."),
      l("刚看到，不好意思啊。", "Just saw this, sorry!", "Mình vừa mới thấy, xin lỗi nha."),
      l("麻烦帮我看一下哈。", "Could you take a look for me, please?", "Phiền bạn xem giúp mình nhé."),
      l("那先这样，回头聊。", "OK then, talk later.", "Vậy thế đã nhé, nói chuyện sau."),
    ],
    upgrades: [
      {
        from: "好的，我知道了。",
        to: "好的好的，收到！",
        why: {
          en: "“我知道了” can sound annoyed. Doubling “好的” or saying “收到” sounds friendly.",
          vi: "“我知道了” có thể nghe như khó chịu. Lặp “好的” hoặc “收到” nghe thân thiện hơn.",
        },
      },
      {
        from: "你什么时候给我？",
        to: "这个大概什么时候能好呀？",
        why: {
          en: "Ask about the thing, not the person. “大概” and “呀” take the pressure off.",
          vi: "Hỏi về việc, không hỏi thẳng người. “大概” và “呀” làm câu bớt áp lực.",
        },
      },
    ],
    homework: l("把今天发过的一条中文微信，改得更像中国人说的，念出来。", "Take one Chinese text you sent today, make it more native, and read it out.", "Lấy một tin nhắn tiếng Trung hôm nay, sửa cho tự nhiên hơn rồi đọc lên."),
  },
  {
    unreviewed: true,
    id: "small-talk",
    floor: 2,
    kind: "life",
    title: l("天气、堵车和电梯里的三分钟", "Weather, traffic and three minutes in the lift", "Thời tiết, kẹt xe và ba phút trong thang máy"),
    scene: l(
      "电梯里、去吃饭的车上，跟不太熟的中国同事待三分钟。怎么聊才不尴尬？",
      "Three minutes in a lift or a car with a Chinese colleague you barely know. How do you keep it from being awkward?",
      "Ba phút trong thang máy hay trên xe với đồng nghiệp Trung Quốc chưa thân. Nói gì để không ngượng?",
    ),
    openers: [
      l("这两天热得受不了，你那边呢？", "It's unbearably hot these days, how about your side?", "Mấy hôm nay nóng không chịu nổi, chỗ bạn thì sao?"),
      l("今天路上堵不堵？", "Was traffic bad today?", "Hôm nay đường có tắc không?"),
      l("来这边多久了？还习惯吗？", "How long have you been here? Settling in?", "Sang đây bao lâu rồi? Đã quen chưa?"),
      l("你平时怎么上下班？", "How do you usually commute?", "Bình thường bạn đi làm bằng gì?"),
    ],
    followUps: ["对方只说“嗯”，你怎么接？", "你来问，我来答，换一下。", "什么话题跟不熟的人不要聊？"],
    phrases: [
      l("这天儿说变就变。", "The weather changes just like that.", "Trời thay đổi nhanh thật."),
      l("堵得一动不动。", "Traffic was at a dead stop.", "Tắc cứng không nhúc nhích."),
      l("可不是嘛！", "Tell me about it!", "Chứ còn gì nữa!"),
      l("慢慢就习惯了。", "You'll get used to it.", "Từ từ rồi quen thôi."),
      l("那你忙，我先过去了。", "I'll let you get on, I'm heading over.", "Vậy bạn làm việc đi, mình qua bên kia trước."),
    ],
    upgrades: [
      {
        from: "对，你说得对。",
        to: "可不是嘛！我也觉得。",
        why: {
          en: "“你说得对” sounds like grading an answer. “可不是嘛” is how friends agree.",
          vi: "“你说得对” nghe như chấm bài. “可不是嘛” là cách bạn bè đồng tình.",
        },
      },
      {
        from: "今天下雨很大。",
        to: "今天雨下得真大。",
        why: {
          en: "Use “verb + 得 + how”: 雨下得大, 跑得快, 说得好.",
          vi: "Dùng “động từ + 得 + mức độ”: 雨下得大, 跑得快, 说得好.",
        },
      },
    ],
    homework: l("用“可不是嘛”接一句话，自己演两个人。", "Act out two people, with one replying “可不是嘛”.", "Tự đóng hai vai, một người đáp “可不是嘛”."),
  },
  {
    unreviewed: true,
    id: "describe-defect",
    floor: 2,
    kind: "work",
    title: l("把一个不良说清楚", "Describing a defect clearly", "Mô tả lỗi cho rõ"),
    scene: l(
      "拿一个真实见过的不良类型（不说客户名和料号），说清楚：是什么、在哪儿、多少、影响什么。",
      "Take a defect type you've really seen (no client names or part numbers) and explain what, where, how many and the impact.",
      "Chọn một loại lỗi bạn từng gặp (không nói tên khách và mã hàng), nói rõ: lỗi gì, ở đâu, bao nhiêu, ảnh hưởng gì.",
    ),
    openers: [
      l("这是什么不良？你怎么看出来的？", "What defect is this? How can you tell?", "Đây là lỗi gì? Sao bạn nhận ra?"),
      l("不良在什么位置？有多大？", "Where is it, and how big?", "Lỗi ở vị trí nào? Lớn cỡ nào?"),
      l("抽了多少，不良几个？", "How many were sampled, how many failed?", "Lấy mẫu bao nhiêu, lỗi mấy con?"),
      l("流到客户那边会怎么样？", "What happens if it reaches the client?", "Nếu lọt đến khách thì sẽ thế nào?"),
    ],
    followUps: ["说得让不懂技术的人也能听懂。", "是个别的，还是一批都有？", "跟上个月那次一样吗？"],
    phrases: [
      l("边上缺了个角，肉眼就能看出来。", "There's a chip at the edge, visible to the naked eye.", "Mép bị mẻ một góc, nhìn bằng mắt thường là thấy."),
      { ...l("抽了两百个，挑出来三个不良。", "We sampled 200 and found 3 defects.", "Lấy mẫu 200 con, phát hiện 3 con lỗi."), tw: "抽了兩百顆，挑出三顆不良。" },
      l("目前看是个别现象，不是整批的问题。", "So far it looks isolated, not a whole-batch issue.", "Hiện tại là cá biệt, không phải cả lô."),
      l("引脚氧化了，上锡上不好。", "The leads are oxidised, so they don't solder well.", "Chân linh kiện bị oxy hóa nên bám thiếc không tốt."),
      { ...l("产品质量没问题，是包装压坏的。", "The product quality is fine, it was crushed by the packaging.", "Chất lượng sản phẩm không sao, là do bao bì đè hỏng."), tw: "產品品質沒問題，是包裝壓壞的。" },
    ],
    upgrades: [
      {
        from: "这个产品坏了，不好看。",
        to: "这颗外观不良，边上缺了个角。",
        why: {
          en: "Name the category (外观不良), then the exact place and shape.",
          vi: "Nói loại lỗi (外观不良) trước, rồi nói đúng vị trí và hình dạng.",
        },
      },
      {
        from: "我们检查两百个，有三个不良品。",
        to: "我们抽检了两百个，发现三个不良。",
        why: {
          en: "Finished actions need “了”. “抽检” is the precise word for a sample check.",
          vi: "Hành động đã xong cần “了”. “抽检” là từ chính xác cho kiểm tra lấy mẫu.",
        },
      },
    ],
    homework: l("用“是什么、在哪儿、多少、影响”四句话说一个不良。", "Describe a defect in four sentences: what, where, how many, impact.", "Mô tả một lỗi bằng bốn câu: lỗi gì, ở đâu, bao nhiêu, ảnh hưởng."),
  },
  {
    unreviewed: true,
    id: "boss-client-complaint",
    floor: 2,
    kind: "work",
    boss: true,
    title: l("客户指着一颗不良问你", "The client points at a defect", "Khách chỉ vào một con lỗi và hỏi bạn"),
    scene: l(
      "教练演有点儿生气的客户，拿着一颗不良品问你怎么回事。先稳住他，再说事实，最后说你马上做什么。",
      "The coach plays an upset client holding a defective part. Calm them, give the facts, then say what you'll do right away.",
      "Huấn luyện viên đóng vai khách đang bực, cầm con hàng lỗi hỏi bạn. Trấn an trước, nói sự thật, rồi nói bạn sẽ làm gì ngay.",
    ),
    openers: [
      l("这怎么回事？上次不是说已经改善了吗？", "What's going on? Didn't you say this was fixed?", "Chuyện này là sao? Lần trước chẳng phải nói đã cải thiện rồi à?"),
      l("你们出货之前没检查吗？", "Didn't you check before shipping?", "Trước khi xuất hàng các bạn không kiểm à?"),
      l("我库存里还有多少这种货？", "How many of these are in my stock?", "Trong kho của tôi còn bao nhiêu hàng kiểu này?"),
      l("什么时候能给我一个说法？", "When will I get an explanation?", "Bao giờ cho tôi câu trả lời?"),
    ],
    followUps: ["你说“马上”，到底是几点？", "我凭什么相信这次能改好？", "你能做主吗？不能就叫你们领导来。"],
    phrases: [
      l("您先别着急，我马上去核实。", "Please don't worry, I'll verify it right now.", "Anh/chị đừng lo, tôi đi xác minh ngay."),
      l("这是我们的疏忽，给您添麻烦了。", "This was our oversight, sorry for the trouble.", "Đây là sơ suất của chúng tôi, làm phiền anh/chị rồi."),
      l("库存的货我们先全检，不让它再流出去。", "We'll 100% inspect the stock so nothing else gets out.", "Hàng tồn chúng tôi sẽ kiểm 100%, không để lọt ra nữa."),
      l("今天下班之前，我给您一个初步的说法。", "I'll give you an initial explanation by the end of today.", "Trước khi tan làm hôm nay tôi sẽ có trả lời sơ bộ."),
      l("原因还在查，我不想随便给您一个答案。", "We're still looking into the cause, I don't want to just give you any answer.", "Nguyên nhân còn đang tìm, tôi không muốn trả lời qua loa."),
    ],
    upgrades: [
      {
        from: "对不起，对不起，是我们不好。",
        to: "实在不好意思，这是我们的疏忽。",
        why: {
          en: "Repeating 对不起 sounds helpless. One sincere line, then move to action.",
          vi: "Lặp 对不起 nghe bất lực. Một câu chân thành rồi chuyển sang hành động.",
        },
      },
      {
        from: "我会告诉我的老板。",
        to: "我马上跟上面汇报，今天就给您回复。",
        why: {
          en: "“跟上面汇报” plus a time shows you own the problem.",
          vi: "“跟上面汇报” kèm thời gian cho thấy bạn chịu trách nhiệm.",
        },
      },
    ],
    homework: l("录 30 秒：客户生气了，你的头三句话。", "Record 30 seconds: your first three sentences to an upset client.", "Ghi âm 30 giây: ba câu đầu tiên khi khách nổi giận."),
  },
];
