import type { Contrast, Line } from "./types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

/** 供两个人当面说的对照句。读法提示写常见听感，不对教练或学员的口音打分。 */
export const contrasts = {
  "lobby-greeting": [
    {
      cue: { ...l("很好。", "Very well.", "Rất ổn."), sound: "hěn hǎo → hén hǎo" },
      clue: l("两个三声连在一起，听第一个音往上走。", "With two third tones together, listen for the first one rising.", "Hai thanh 3 liền nhau, hãy nghe âm đầu đi lên."),
      reply: l("那就好！最近有什么开心的事？", "Glad to hear it! What’s made you happy lately?", "Vậy thì tốt quá! Dạo này có chuyện gì vui không?"),
    },
    {
      cue: { ...l("很忙。", "Very busy.", "Bận lắm."), sound: "hěn máng" },
      clue: l("“忙”是二声，前面的“很”通常读低，不用再拐上来。这叫半三声。", "忙 has second tone. 很 usually stays low before it, without a final rise. That’s a half third tone.", "忙 mang thanh 2. Âm 很 phía trước thường xuống thấp, không cần vòng lên. Đó là nửa thanh 3."),
      reply: l("辛苦了。周末能歇会儿吗？", "That sounds tiring. Can you rest this weekend?", "Vất vả rồi. Cuối tuần bạn có được nghỉ một chút không?"),
    },
  ],
  "cafe-here": [
    {
      cue: { ...l("在这儿喝。", "I’ll have it here.", "Mình uống ở đây."), sound: "zài zhèr hē" },
      clue: l("“这儿”只占一拍。整句四个字，听起来是三个音节。", "这儿 takes one beat. Four characters, three syllables.", "这儿 chỉ chiếm một nhịp. Cả câu có bốn chữ nhưng ba âm tiết."),
      reply: l("好，给您用瓷杯。", "Sure, I’ll use a ceramic cup.", "Vâng, để tôi dùng ly sứ nhé."),
    },
    {
      cue: { ...l("女儿那杯带走。", "My daughter’s drink is to go.", "Ly của con gái tôi thì mang đi nhé."), sound: "nǚ’ér nà bēi dài zǒu" },
      clue: l("听“女儿”里的两拍。说到“带走”时，你要换哪种杯子？", "Listen for two beats in 女儿. When you hear 带走, which cup do you need?", "Nghe hai nhịp trong 女儿. Nghe đến 带走 thì cần đổi sang loại ly nào?"),
      reply: l("好的，我给您盖好盖子。", "Of course. I’ll put the lid on securely.", "Vâng, tôi đậy nắp kỹ cho anh chị nhé."),
    },
  ],
  "flower-count": [
    {
      cue: { ...l("七八枝。", "Seven or eight stems.", "Bảy tám cành."), sound: "qī bā zhī" },
      clue: l("连着报相邻的两个数，买花时通常是在估数量。还要问清最后选几枝。", "Two neighboring numbers together usually give an estimate here. Ask for the final count.", "Trong tình huống mua hoa, hai số liền nhau thường chỉ số lượng ước chừng. Hỏi lại số chốt."),
      reply: l("那我给您包八枝，行吗？", "Shall I wrap eight for you?", "Vậy tôi gói tám cành cho anh chị nhé?"),
    },
    {
      cue: { ...l("七十八枝。", "Seventy-eight stems.", "Bảy mươi tám cành."), sound: "qī shí bā zhī" },
      clue: l("两个数字之间多了一拍“十”。数量相差很大，一定要再确认单位。", "There’s an extra syllable, 十. That’s a big difference, so check the unit too.", "Giữa hai số có thêm một nhịp 十. Chênh lệch rất lớn nên cần xác nhận cả đơn vị."),
      reply: l("一共七十八枝，您想分几束？", "Seventy-eight stems in total. How many bouquets would you like?", "Tổng cộng bảy mươi tám cành, anh chị muốn chia thành mấy bó ạ?"),
    },
  ],
  "broken-call": [
    {
      cue: { ...l("听得见。", "I can hear you.", "Nghe thấy."), sound: "tīng de jiàn" },
      clue: l("“听得见”里，中间那一拍又轻又短。听见了声音，也可能没听清内容。", "The middle 得 is short. Sound can come through even if the words aren’t clear.", "Âm 得 ở giữa rất ngắn. Nghe thấy tiếng vẫn có thể chưa nghe rõ lời."),
      reply: l("好，那我把时间再说一遍。", "Great. I’ll repeat the time.", "Vâng, vậy tôi nhắc lại giờ nhé."),
    },
    {
      cue: { ...l("听不见。", "I can’t hear you.", "Không nghe thấy."), sound: "tīng bu jiàn" },
      clue: l("“不”即使说得很轻，也会把意思反过来。漏听了就换成文字。", "Even a very light 不 reverses the meaning. Switch to text if the sound drops.", "Dù đọc rất nhẹ, 不 vẫn đảo ngược ý nghĩa. Nếu mất tiếng, hãy chuyển sang nhắn tin."),
      reply: l("我在聊天框里发了时间，您看得到吗？", "I’ve put the time in the chat. Can you see it?", "Tôi vừa gửi giờ vào khung chat, anh chị thấy không ạ?"),
    },
  ],
  "boss-confirm-shipment": [
    {
      cue: { ...l("周五能发。", "It can ship Friday.", "Thứ Sáu gửi được."), sound: "zhōu wǔ néng fā" },
      clue: l("重读“发”，说的是货离开仓库的时间。客户还不知道哪天能收到。", "Stress 发. That’s when the goods leave the warehouse. The client still needs an arrival date.", "Nhấn vào 发. Đó là lúc hàng rời kho. Khách vẫn chưa biết ngày nhận."),
      reply: l("明白了。那预计什么时候能到？", "Got it. When do you expect it to arrive?", "Tôi hiểu rồi. Vậy dự kiến khi nào hàng đến ạ?"),
    },
    {
      cue: { ...l("周五能到。", "It can arrive Friday.", "Thứ Sáu hàng đến được."), sound: "zhōu wǔ néng dào" },
      clue: l("重读“到”，说的是货到目的地。再问一句，弄清是哪一批。", "Stress 到. That’s arrival at the destination. Find out which batch they mean.", "Nhấn vào 到. Đó là lúc hàng tới nơi. Hỏi thêm để biết họ nói đến đợt hàng nào."),
      reply: l("您说周五能到的，是第一批十箱吗？", "Do you mean the first ten boxes can arrive Friday?", "Ý anh chị là mười thùng đợt đầu có thể đến vào thứ Sáu phải không ạ?"),
    },
  ],
} satisfies Record<string, [Contrast, Contrast]>;
