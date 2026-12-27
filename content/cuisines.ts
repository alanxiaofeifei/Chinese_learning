import type { Line } from "./types.ts";

const l = (zh: string, en: string, vi: string): Line => ({ zh, en, vi });

export interface MenuDish {
  id: string;
  cuisine: Line;
  dish: Line;
  taste: Line;
  ask: Line;
  answer: Line;
}

/** 一道菜引出一种聊法。课内待改位置引用下标，发布后保持顺序。 */
export const dishes: readonly MenuDish[] = [
  {
    id: "lu",
    cuisine: l("鲁菜 · 山东", "Shandong", "Sơn Đông"),
    dish: l("葱烧海参", "Sea cucumber braised with scallions", "Hải sâm om hành"),
    taste: l("大葱先煎出香味，再用葱油和汤汁烧海参。", "Scallions are fried until fragrant. Their oil and stock flavor the sea cucumber.", "Phi hành cho thơm rồi dùng dầu hành và nước dùng om hải sâm."),
    ask: l("这道菜里，大葱也能吃吗？", "Do you eat the scallions in this dish too?", "Hành trong món này cũng ăn được à?"),
    answer: l("当然，我就爱吃这段葱，吸饱了汤汁，特别香。", "Of course! I love that piece. It soaks up all the sauce.", "Có chứ, mình thích nhất khúc hành thấm đẫm nước sốt này, thơm lắm."),
  },
  {
    id: "chuan",
    cuisine: l("川菜 · 四川", "Sichuan", "Tứ Xuyên"),
    dish: l("麻婆豆腐", "Mapo tofu", "Đậu phụ Ma Bà"),
    taste: l("豆腐嫩，花椒麻，辣椒辣。家常做法里也常加肉末。", "Soft tofu meets tingling peppercorns and hot chilies. Home cooks often add minced meat.", "Đậu phụ mềm, hoa tiêu tê, ớt cay. Nhiều nhà còn cho thịt băm."),
    ask: l("舌尖有点儿麻，吃到的是什么呀？", "My tongue is tingling. What am I tasting?", "Đầu lưỡi mình tê tê, đó là vị gì vậy?"),
    answer: l("那是花椒。你要是喜欢，下回我给你带点儿花椒面。", "That’s Sichuan pepper. I can bring you some ground peppercorns next time.", "Đó là hoa tiêu. Nếu thích, lần sau mình mang cho bạn ít bột hoa tiêu."),
  },
  {
    id: "yue",
    cuisine: l("粤菜 · 广东", "Guangdong", "Quảng Đông"),
    dish: l("白切鸡", "Poached chicken", "Gà luộc kiểu Quảng Đông"),
    taste: l("鸡煮好再斩件，常配一小碟姜葱蘸料。", "The poached chicken is chopped into pieces, often with ginger and scallions for dipping.", "Gà luộc xong mới chặt miếng, thường ăn kèm một đĩa nhỏ nước chấm gừng hành."),
    ask: l("你吃鸡肉最喜欢蘸什么？", "What’s your favorite dip for chicken?", "Bạn thích chấm thịt gà với gì nhất?"),
    answer: l("这碟姜葱我挺喜欢。在越南，我还爱往椒盐里挤点儿青柠汁，蘸着吃。", "I like this ginger and scallion dip. In Vietnam I also love salt and pepper with lime.", "Mình thích đĩa gừng hành này. Ở Việt Nam mình còn thích chấm muối tiêu chanh."),
  },
  {
    id: "su",
    cuisine: l("苏菜 · 江苏", "Jiangsu", "Giang Tô"),
    dish: l("松鼠鳜鱼", "Squirrel-shaped mandarin fish", "Cá quế tạo hình con sóc"),
    taste: l("苏州这道鱼先打花刀，炸得酥脆，再浇上酸甜的汁儿。", "For this Suzhou dish, the fish is scored, fried crisp and topped with sweet and sour sauce.", "Món cá Tô Châu này được khía tạo hình, chiên giòn rồi rưới sốt chua ngọt."),
    ask: l("鱼肉怎么都翘起来了，像小刺一样？", "How did the fish puff up into little spikes?", "Sao thịt cá lại xòe lên thành từng miếng nhỏ thế?"),
    answer: l("下锅前就切好花纹了。你看，尾巴一翘，是不是有点儿像松鼠？", "They cut a pattern before frying. Doesn’t that raised tail look a bit like a squirrel’s?", "Người ta khía sẵn trước khi chiên. Nhìn đuôi vểnh lên có giống đuôi sóc không?"),
  },
  {
    id: "min",
    cuisine: l("闽菜 · 福建", "Fujian", "Phúc Kiến"),
    dish: l("佛跳墙", "Buddha Jumps Over the Wall", "Phật nhảy tường"),
    taste: l("福州这道菜常把多种海味和肉放在坛里慢慢煨，各家用料都有讲究。", "For this Fuzhou dish, seafood and meats simmer together in a crock. The ingredients vary.", "Món Phúc Châu này thường hầm nhiều loại hải sản và thịt trong vò. Mỗi nhà chọn nguyên liệu riêng."),
    ask: l("这坛子一打开就这么香，里头都放了什么？", "That smells wonderful. What’s in the crock?", "Mở vò ra đã thơm thế này, bên trong có những gì vậy?"),
    answer: l("我看见鲍鱼和香菇了，其他的咱们问问师傅吧。", "I can see abalone and shiitake. Let’s ask the chef about the rest.", "Mình thấy bào ngư và nấm hương. Còn lại mình hỏi đầu bếp nhé."),
  },
  {
    id: "zhe",
    cuisine: l("浙菜 · 浙江", "Zhejiang", "Chiết Giang"),
    dish: l("龙井虾仁", "Shrimp with Longjing tea", "Tôm nõn xào trà Long Tỉnh"),
    taste: l("杭州把龙井茶和虾仁配在一起，一口鲜里带着淡淡的茶香。", "This Hangzhou pairing adds a delicate tea aroma to the sweetness of shrimp.", "Ở Hàng Châu, vị ngọt tươi của tôm quyện với hương trà Long Tỉnh thoang thoảng."),
    ask: l("茶叶也能拿来炒菜啊？", "You can stir-fry with tea leaves?", "Lá trà cũng dùng để xào được à?"),
    answer: l("能啊！你先尝个虾仁，咽下去还有股茶香。", "Yes! Try a shrimp. The tea fragrance lingers.", "Được chứ! Bạn thử một con tôm đi, nuốt rồi vẫn còn thơm mùi trà."),
  },
  {
    id: "xiang",
    cuisine: l("湘菜 · 湖南", "Hunan", "Hồ Nam"),
    dish: l("剁椒鱼头", "Steamed fish head with chopped chilies", "Đầu cá hấp ớt băm"),
    taste: l("把剁辣椒铺在鱼头上一起蒸。盘底的汤汁咸鲜带辣。", "Chopped chilies steam on top of the fish head, leaving a spicy, savory sauce.", "Phủ ớt băm lên đầu cá rồi hấp. Nước sốt dưới đĩa đậm đà, cay cay."),
    ask: l("鱼吃完了，怎么还点了一碗白面条？", "The fish is gone. Why order plain noodles now?", "Ăn hết cá rồi, sao còn gọi một bát mì không?"),
    answer: l("我喜欢拿盘里的汤汁拌面。你想尝一小口吗？", "I like tossing noodles in the sauce. Want a bite?", "Mình thích trộn mì với nước sốt trong đĩa. Bạn muốn thử một miếng không?"),
  },
  {
    id: "hui",
    cuisine: l("徽菜 · 安徽", "Anhui", "An Huy"),
    dish: l("毛豆腐", "Fermented hairy tofu", "Đậu phụ lông lên men"),
    taste: l("徽州的毛豆腐在发酵时长出一层细细的白毛。图里这盘煎得两面金黄。", "Fine white fuzz forms as this Huizhou tofu ferments. Here it’s pan-fried until golden.", "Đậu phụ vùng Huy Châu mọc lớp tơ trắng mịn khi lên men. Đĩa trong ảnh được rán vàng hai mặt."),
    ask: l("我头一回吃，咬开里面也是脆的吗？", "It’s my first time trying it. Is the inside crisp too?", "Lần đầu mình ăn món này, cắn vào trong có giòn không?"),
    answer: l("外面有层焦香的皮，里头软软的。你家那边怎么吃豆腐？", "The crust is toasty but the middle is soft. How do you eat tofu back home?", "Vỏ ngoài vàng thơm, bên trong mềm lắm. Quê bạn hay ăn đậu phụ kiểu gì?"),
  },
];

export function menuLine(topicId: string, key: string): Line | undefined {
  if (topicId !== "eight-cuisines") return undefined;
  const found = /^(cuisine|dish|taste|ask|answer)-(0|[1-9]\d*)$/.exec(key);
  if (!found) return undefined;
  return dishes[Number(found[2])]?.[found[1] as Exclude<keyof MenuDish, "id">];
}
