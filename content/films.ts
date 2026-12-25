import type { ClipId } from "./clips.ts";
import type { Line } from "./types.ts";

interface Scene {
  title: Line;
  before: Line;
  guess: Line;
  after: Line;
  role: Line;
  a: Line;
  b: Line;
}

/** 《劳工之爱情》（1922）画面说明和练习。对话为本课新写，非原片台词。 */
export const FILMS: Record<ClipId, Scene> = {
  melon: {
    title: { zh: "瓜摊上的木匠", en: "A carpenter at the fruit stall", vi: "Thợ mộc ở quầy trái cây" },
    before: { zh: "摊主放下手里的工具，转身又拿了一样东西。", en: "The vendor puts a tool down, turns and picks up something else.", vi: "Người bán đặt dụng cụ xuống, quay lại lấy một thứ khác." },
    guess: { zh: "他拿的是什么？猜猜他要怎么切这个瓜。", en: "What is he holding? Guess how he'll cut the melon.", vi: "Ông ấy đang cầm gì? Đoán xem ông ấy sẽ cắt dưa thế nào." },
    after: { zh: "他像锯木头一样锯起了西瓜，自己也笑了。", en: "He saws into the watermelon like a piece of wood, grinning as he goes.", vi: "Ông ấy cưa dưa hấu như cưa gỗ, vừa cưa vừa cười." },
    role: { zh: "你想买半个瓜。一个人当顾客，另一个人当摊主。", en: "You want half a melon. Play the customer and the vendor.", vi: "Bạn muốn mua nửa quả dưa. Một người đóng vai khách, một người làm người bán." },
    a: { zh: "师傅，买半个也行吗？", en: "Could I buy just half a melon?", vi: "Chú ơi, cháu mua nửa quả được không ạ?" },
    b: { zh: "行啊，你瞧，我连锯子都带来了。", en: "Sure. Look, I even brought a saw!", vi: "Được chứ. Cháu xem, chú còn mang cả cưa đây này!" },
  },
  parcel: {
    title: { zh: "隔空送水果", en: "A special delivery", vi: "Chuyến giao trái cây đặc biệt" },
    before: { zh: "摊主抬头望向对面。姑娘正坐在桌前，朝他这边看。", en: "The vendor looks over at a young woman who looks back from her desk.", vi: "Người bán ngước nhìn sang bên kia. Cô gái ngồi ở bàn cũng nhìn về phía anh." },
    guess: { zh: "两个人都不出门，水果怎么送过去？", en: "If neither of them goes outside, how will the fruit get across?", vi: "Cả hai đều không ra ngoài thì làm sao chuyển trái cây qua được?" },
    after: { zh: "他把小篮子送了出去。姑娘伸手接住，拿出水果尝了一口。", en: "He sends a little basket across. She catches it, takes out some fruit and tries it.", vi: "Anh ấy chuyển chiếc giỏ nhỏ qua. Cô gái đón lấy, lấy trái cây ra ăn thử." },
    role: { zh: "把这段演成今天的送货现场。一个人喊一声，另一个人回一句。", en: "Imagine this delivery today. Call out, then answer as the customer.", vi: "Hãy diễn lại cảnh giao hàng thời nay. Một người gọi, người kia đáp lại." },
    a: { zh: "你的水果到了，接一下！", en: "Your fruit is here! Catch!", vi: "Trái cây của bạn đến rồi, đón lấy nhé!" },
    b: { zh: "收到了！这也太快了吧，我才刚下单。", en: "Got it! That was fast. I just placed the order.", vi: "Nhận được rồi! Nhanh thế, tôi vừa mới đặt mà." },
  },
  glasses: {
    title: { zh: "谁的眼镜", en: "Whose glasses?", vi: "Kính của ai?" },
    before: { zh: "摊主一边笑，一边把一副眼镜架到鼻子上。", en: "The vendor laughs as he puts on a pair of glasses.", vi: "Người bán vừa cười vừa đeo một cặp kính lên." },
    guess: { zh: "他戴上眼镜后，看东西会更清楚吗？", en: "Will he see more clearly with those glasses on?", vi: "Đeo kính vào rồi, ông ấy có nhìn rõ hơn không?" },
    after: { zh: "他张开双手，身子晃了晃。镜片里的街景一片模糊。", en: "He spreads his arms and sways. The street looks blurry through the lenses.", vi: "Ông ấy dang hai tay, người lảo đảo. Nhìn qua tròng kính, cảnh phố mờ tịt." },
    role: { zh: "你戴错了眼镜。朋友问你怎么了，开个玩笑吧。", en: "You've put on the wrong glasses. A friend asks what's wrong. Make a joke.", vi: "Bạn đeo nhầm kính. Khi bạn mình hỏi có chuyện gì, hãy trả lời đùa một câu." },
    a: { zh: "你怎么站不稳了？", en: "Why are you wobbling like that?", vi: "Sao bạn đứng không vững thế?" },
    b: { zh: "我站得挺稳的，是整条街都在晃！", en: "I'm perfectly still. It's the whole street that's moving!", vi: "Tôi đứng vững lắm, cả con phố đang lắc đấy chứ!" },
  },
  gift: {
    title: { zh: "第一次登门", en: "A first visit", vi: "Lần đầu đến chơi" },
    before: { zh: "客人带了西瓜来。主人笑着跟他说话，姑娘走到桌边。", en: "A guest has brought watermelons. His host smiles and chats with him as a young woman walks over.", vi: "Khách mang dưa hấu đến. Chủ nhà cười nói với khách, cô gái bước tới bên bàn." },
    guess: { zh: "桌上的西瓜这么大，接下来谁会来帮忙？", en: "Those melons are huge. Who do you think will help move them?", vi: "Dưa trên bàn to quá. Bạn đoán ai sẽ tới phụ bê dưa?" },
    after: { zh: "姑娘抱起一个西瓜放到旁边，又转身回来帮忙。", en: "The young woman picks up a melon, puts it to one side and comes back for more.", vi: "Cô gái ôm một quả dưa, quay người đặt sang bên rồi quay lại bê tiếp." },
    role: { zh: "换成你们家，客人提着水果进门，主人和客人怎么说？", en: "At your home, what would the host and guest say when someone brings fruit?", vi: "Nếu là nhà bạn, khi khách xách trái cây đến thì chủ nhà và khách sẽ nói gì?" },
    a: { zh: "来就来嘛，还带什么东西！", en: "You didn't have to bring anything!", vi: "Đến chơi là vui rồi, còn mang quà làm gì!" },
    b: { zh: "自家种的，您尝尝甜不甜。", en: "We grew it ourselves. Try a bite and see if it's sweet.", vi: "Dưa nhà trồng đấy ạ, bác ăn thử xem có ngọt không." },
  },
  dream: {
    title: { zh: "坐下以后", en: "A moment to himself", vi: "Một phút thảnh thơi" },
    before: { zh: "他回到房间，擦了擦脸，在床边坐了下来。", en: "Back in his room, he wipes his face and sits down by the bed.", vi: "Về phòng, anh ấy lau mặt rồi ngồi xuống cạnh giường." },
    guess: { zh: "他刚才还忙个不停，现在会想起谁？", en: "He's been busy all day. Who might he think of now?", vi: "Vừa rồi anh ấy còn bận túi bụi, giờ anh ấy sẽ nhớ đến ai?" },
    after: { zh: "画面一角浮现出他和姑娘在一起的样子。他越想越开心。", en: "An image of him with a young woman appears in the corner. His smile gets bigger.", vi: "Ở góc màn hình hiện ra cảnh anh đứng bên một cô gái. Càng nghĩ anh càng vui." },
    role: { zh: "一个人偷着乐，另一个人追问。把电影里的事换成今天的一件开心事。", en: "One of you is smiling to yourself. The other asks why. Use a happy moment from today.", vi: "Một người cười tủm tỉm, người kia hỏi vì sao. Hãy kể một chuyện vui hôm nay." },
    a: { zh: "一个人在这儿乐什么呢？", en: "What are you smiling about all by yourself?", vi: "Ngồi một mình mà cười gì thế?" },
    b: { zh: "今天碰到个老同学，聊着聊着就忘了时间。", en: "I ran into an old classmate today. We talked for so long we lost track of time.", vi: "Hôm nay tôi gặp một người bạn học cũ. Hai đứa nói chuyện quên cả giờ." },
  },
  clock: {
    title: { zh: "夜里几点了", en: "What time is it?", vi: "Đêm rồi, mấy giờ nhỉ?" },
    before: { zh: "他穿着睡衣，仰头朝楼上喊，又弯下腰去看表。", en: "In his pajamas, he calls up to the people upstairs and bends down to check his watch.", vi: "Mặc đồ ngủ, anh ấy ngẩng lên gọi người tầng trên rồi cúi xuống xem đồng hồ." },
    guess: { zh: "楼上还没安静下来。你猜现在几点了？", en: "It's still noisy upstairs. What time do you think it is?", vi: "Tầng trên vẫn ồn. Bạn đoán bây giờ là mấy giờ?" },
    after: { zh: "表上已经快到三点了。他抬起头，又冲楼上喊了一声。", en: "The watch shows almost three. He looks up and calls out again.", vi: "Đồng hồ chỉ gần ba giờ. Anh ấy ngẩng lên, lại gọi với lên tầng trên." },
    role: { zh: "一个人想睡觉，另一个人还在聊天。怎么让邻居小点儿声？", en: "One neighbor wants to sleep and the other is still chatting. Ask them to keep it down.", vi: "Một người muốn ngủ, người kia vẫn còn nói chuyện. Bạn nhờ hàng xóm nói nhỏ thế nào?" },
    a: { zh: "不好意思，能小点儿声吗？我明天还得早起。", en: "Sorry, could you keep it down a bit? I have to get up early tomorrow.", vi: "Xin lỗi, bạn nói nhỏ một chút được không? Mai tôi phải dậy sớm." },
    b: { zh: "哎呀，没注意时间，打扰你了。", en: "Oh, I lost track of the time. Sorry we disturbed you.", vi: "Ôi, tôi không để ý giờ. Xin lỗi đã làm phiền bạn." },
  },
  toast: {
    title: { zh: "这杯怎么敬", en: "A toast at dinner", vi: "Nâng ly trong bữa tối" },
    before: { zh: "一桌人正吃着饭。留胡子的客人站了起来，大家朝他看。", en: "At dinner, a bearded guest stands up. The others look his way.", vi: "Mọi người đang ăn. Vị khách có râu đứng lên, cả bàn quay sang nhìn." },
    guess: { zh: "他会先动筷子，还是先举杯？你会怎么招呼大家？", en: "Will he reach for his chopsticks or raise a cup? How would you address the table?", vi: "Ông ấy sẽ cầm đũa hay nâng ly trước? Bạn sẽ nói gì với cả bàn?" },
    after: { zh: "他端起杯子喝了一口，旁边的人也站起来举杯。", en: "He takes a sip. The person next to him also stands up and raises a cup.", vi: "Ông ấy nâng ly uống một ngụm, người bên cạnh cũng đứng dậy nâng ly." },
    role: { zh: "换你招待客户。一个人敬茶，另一个人接一句。", en: "Now you're hosting a client. One of you offers a toast with tea. The other responds.", vi: "Giờ bạn tiếp khách hàng. Một người nâng chén trà mời, người kia đáp lại." },
    a: { zh: "您大老远过来，辛苦了。我以茶代酒，敬您一杯！", en: "Thank you for coming all this way. Let me toast you with tea!", vi: "Anh từ xa đến vất vả rồi. Tôi xin lấy trà thay rượu mời anh một chén!" },
    b: { zh: "谢谢，您太客气了。来，咱们一起！", en: "Thanks, you're too kind. Cheers, everyone!", vi: "Cảm ơn, anh khách sáo quá. Nào, mời cả nhà!" },
  },
  clinic: {
    title: { zh: "哪儿不舒服", en: "Where does it hurt?", vi: "Đau ở đâu?" },
    before: { zh: "一个人走进诊所，旁边的人扶他坐下。", en: "A man walks into a clinic and is helped into a seat.", vi: "Một người đàn ông bước vào phòng khám và được dìu ngồi xuống." },
    guess: { zh: "看他的动作，猜猜他哪儿不舒服。", en: "Watch how he moves. Where do you think it hurts?", vi: "Nhìn động tác của ông ấy, bạn đoán ông ấy đau ở đâu?" },
    after: { zh: "他护着一边胳膊，医生凑过来问他。", en: "He holds one arm close to his body. The doctor leans in to ask him something.", vi: "Ông ấy giữ một cánh tay sát người. Bác sĩ ghé lại hỏi thăm." },
    role: { zh: "一个人演医生，一个人演病人。说清楚哪里不舒服，从什么时候开始的。", en: "Play the doctor and patient. Say where it hurts and when it started.", vi: "Một người đóng vai bác sĩ, một người là bệnh nhân. Nói rõ đau ở đâu và từ bao giờ." },
    a: { zh: "您这胳膊疼多久了？", en: "How long has your arm been hurting?", vi: "Tay bác đau bao lâu rồi ạ?" },
    b: { zh: "从昨天晚上开始的，一抬手就疼。", en: "Since last night. It hurts when I lift my arm.", vi: "Từ tối qua, cứ giơ tay lên là đau." },
  },
  crowd: {
    title: { zh: "一下子忙起来了", en: "Suddenly busy", vi: "Bỗng dưng đông khách" },
    before: { zh: "一个人刚起身离开，门口又来了一位。", en: "One person gets up to leave just as another arrives at the door.", vi: "Một người vừa đứng dậy ra về thì ở cửa lại có người tới." },
    guess: { zh: "等这位坐下，屋里的人会越来越多，还是越来越少？", en: "Once this visitor sits down, will the room fill up or empty out?", vi: "Khi người này ngồi xuống, trong phòng sẽ càng đông hay càng vắng?" },
    after: { zh: "门口的人一个接一个往里走，桌子周围很快就挤满了人。", en: "People keep filing in. Soon there's a crowd around the desk.", vi: "Mọi người nối đuôi nhau đi vào. Chẳng mấy chốc quanh bàn đã chật kín người." },
    role: { zh: "你一个人忙不过来了。请同事帮个具体的忙，再换同事答一句。", en: "You're swamped. Ask a colleague to do one specific thing, then give their reply.", vi: "Bạn làm một mình không xuể. Nhờ đồng nghiệp giúp một việc cụ thể rồi đổi vai trả lời." },
    a: { zh: "我这儿走不开，你能帮我招呼一下门口的人吗？", en: "I can't leave my post. Could you greet the people at the door for me?", vi: "Tôi đang bận không đi được. Bạn ra tiếp những người ở cửa giúp tôi nhé?" },
    b: { zh: "行，你先忙，我去问问谁先来的。", en: "Sure, go ahead. I'll find out who arrived first.", vi: "Được, bạn cứ làm đi, tôi ra hỏi xem ai đến trước." },
  },
};
