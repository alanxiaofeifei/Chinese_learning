import type { Syllable } from "../content/types.ts";
import { customPinyin, pinyin } from "pinyin-pro";

/** 词库认错的词在这里纠正。改完跑 npm test，例句在 test/unit/pinyin.test.ts。 */
customPinyin({
  // 跟读时能看见的提示要与厨房示范、采访中的词义相符。
  教大家: "jiāo dà jiā",
  切成: "qiē chéng",
  一点二厘米: "yī diǎn èr lí mǐ",
  记得当时: "jì de dāng shí",
  不断地: "bú duàn de",
  达不到: "dá bu dào",
  只拍: "zhǐ pāi",
  只买: "zhǐ mǎi",
  你有空: "nǐ yǒu kòng",
  吃过: "chī guo",
  来不及: "lái bu jí",
  还给: "huán gěi",
  一动不动: "yí dòng bú dòng",
  怎么着: "zěn me zhe",
  抱着: "bào zhe",
  请个假: "qǐng gè jià",
  半天假: "bàn tiān jià",
  只回: "zhǐ huí",
  好嘞: "hǎo lei",

  // 默片练习里的动词和口语轻声。
  自家种的: "zì jiā zhòng de",
  锯子: "jù zi",
  一下子: "yí xià zi",
  冲楼上喊: "chòng lóu shàng hǎn",
  姑娘: "gū niang",
  走不开: "zǒu bu kāi",
  忙不过来: "máng bu guò lái",
  站不稳: "zhàn bu wěn",

  // 看图说话的多音字和轻声。
  只说: "zhǐ shuō",
  只看: "zhǐ kàn",
  自然地: "zì rán de",
  客气地: "kè qi de",
  骑行道: "qí xíng dào",
  拿着手机: "ná zhe shǒu jī",
  看着手里: "kàn zhe shǒu lǐ",
  背着包: "bēi zhe bāo",
  背书包: "bēi shū bāo",
  背好了登山包: "bēi hǎo le dēng shān bāo",
  相似: "xiāng sì",
  记录夹: "jì lù jiā",
  吃得了: "chī de liǎo",
  一卷标签: "yì juǎn biāo qiān",
  倒水: "dào shuǐ",
  这双行吗: "zhè shuāng xíng ma",
  有没有空: "yǒu méi yǒu kòng",
  怎么教: "zěn me jiāo",
  板子: "bǎn zi",
  毯子: "tǎn zi",
  箱子: "xiāng zi",
  猜猜: "cāi cai",
  招呼: "zhāo hu",
  玻璃: "bō li",
  查过了: "chá guo le",
  看过: "kàn guo",

  // 真人听辨里的可能补语、连说和句末助词。
  接触不到: "jiē chù bu dào",
  周五一定: "zhōu wǔ yí dìng",
  收到通知了: "shōu dào tōng zhī le",

  // 听清再确认。可能补语里的“不”按口语轻读，否定单独重读时仍可读全声。
  冲你招手: "chòng nǐ zhāo shǒu",
  想不起: "xiǎng bu qǐ",
  聊过: "liáo guo",
  碰过面: "pèng guo miàn",
  听听: "tīng ting",
  试试: "shì shi",
  只占: "zhǐ zhàn",
  只匆匆: "zhǐ cōng cōng",
  只适合: "zhǐ shì hé",
  只发十箱: "zhǐ fā shí xiāng",
  冰量: "bīng liàng",
  勺子: "sháo zi",
  差不多: "chà bu duō",
  差不离: "chà bu lí",
  数一下: "shǔ yí xià",
  系红丝带: "jì hóng sī dài",
  听不见: "tīng bu jiàn",
  听不清: "tīng bu qīng",
  听不懂: "tīng bu dǒng",
  听不到: "tīng bu dào",
  看不清: "kàn bu qīng",
  打不开: "dǎ bu kāi",
  没收到: "méi shōu dào",
  重发: "chóng fā",
  声音调大: "shēng yīn tiáo dà",
  刚数过: "gāng shǔ guo",
  没量过: "méi liáng guo",

  // 口语卡中的谐音、多音字和轻声。
  连轴转: "lián zhóu zhuàn",
  百闻不如一见: "bǎi wén bù rú yí jiàn",
  卖个关子: "mài gè guān zi",
  和尚: "hé shang",
  摸不着头脑: "mō bu zháo tóu nǎo",
  抽不开身: "chōu bu kāi shēn",
  菩萨: "pú sa",
  一天假: "yì tiān jià",
  干完: "gàn wán",
  家长: "jiā zhǎng",
  长得: "zhǎng de",
  重做: "chóng zuò",
  尽快: "jǐn kuài",
  轻松地: "qīng sōng de",
  夸张地: "kuā zhāng de",
  幽默地: "yōu mò de",
  慢悠悠地: "màn yōu yōu de",
  教教我: "jiāo jiao wǒ",
  更生动: "gèng shēng dòng",
  忘了划: "wàng le huá",
  只吃辣: "zhǐ chī là",
  只表期待: "zhǐ biǎo qī dài",
  只表示: "zhǐ biǎo shì",
  只担心: "zhǐ dān xīn",
  只取: "zhǐ qǔ",
  只帮: "zhǐ bāng",
  只花一秒: "zhǐ huā yì miǎo",
  只跟熟人: "zhǐ gēn shú rén",
  留点空: "liú diǎn kòng",
  一截空: "yì jié kòng",

  // 文化、数码和新闻里的口语、圈内用语和多音字。
  切开: "qiē kāi",
  看门道: "kàn mén dao",
  一刀一刀: "yì dāo yì dāo",
  舍不得: "shě bu de",
  长队: "cháng duì",
  包子: "bāo zi",
  街坊: "jiē fang",
  好处: "hǎo chu",
  别倒了: "bié dào le",
  倒茶: "dào chá",
  倒过来: "dào guo lái",
  我倒不是: "wǒ dào bú shì",
  睡不着: "shuì bu zháo",
  教她: "jiāo tā",
  教我看: "jiāo wǒ kàn",
  夹好: "jiā hǎo",
  搭子: "dā zi",
  谷子: "gǔ zi",
  空出: "kòng chū",
  种草: "zhòng cǎo",
  眼见为实: "yǎn jiàn wéi shí",
  稳稳地: "wěn wěn de",
  噱头: "xué tou",
  重写: "chóng xiě",
  类似: "lèi sì",
  洋相: "yáng xiàng",
  更正一下: "gēng zhèng yí xià",
  划走: "huá zǒu",
  盯着: "dīng zhe",
  袋子: "dài zi",
  稿子: "gǎo zi",
  只在: "zhǐ zài",
  只给: "zhǐ gěi",
  只剩: "zhǐ shèng",
  只够: "zhǐ gòu",
  只收: "zhǐ shōu",
  只听: "zhǐ tīng",
  只约: "zhǐ yuē",
  见过: "jiàn guo",
  去过: "qù guo",
  试过: "shì guo",
  听过: "tīng guo",
  测过: "cè guo",
  收集过: "shōu jí guo",

  // 五、六楼的多音字、台湾写法和口语轻声。只覆盖明确的词组。
  只想: "zhǐ xiǎng",
  只试: "zhǐ shì",
  只用: "zhǐ yòng",
  有空吗: "yǒu kòng ma",
  还你个人情: "huán nǐ ge rén qíng",
  欠个人情: "qiàn ge rén qíng",
  给水给猫: "gěi shuǐ gěi māo",
  倒是: "dào shì",
  週一: "zhōu yī",
  我們: "wǒ men",
  時間: "shí jiān",
  谢谢: "xiè xie",
  劝劝: "quàn quan",
  问问: "wèn wen",
  说说: "shuō shuo",
  看看: "kàn kan",
  讲究: "jiǎng jiu",
  例子: "lì zi",
  脑子: "nǎo zi",
  主意: "zhǔ yi",
  知道: "zhī dao",
  对不起: "duì bu qǐ",
  赶不上: "gǎn bu shàng",
  找不到: "zhǎo bu dào",
  吃不消: "chī bu xiāo",
  夸过: "kuā guo",
  说过了: "shuō guo le",
  没去过: "méi qù guo",
  没试过: "méi shì guo",
  没见过: "méi jiàn guo",
  有空一起: "yǒu kòng yì qǐ",
  谁有空谁: "shéi yǒu kòng shéi",
  拐个弯: "guǎi ge wān",
  帮个小忙: "bāng ge xiǎo máng",

  // 轻声词：词库多半标成全声，念出来就不像中国人说话。
  舒服: "shū fu",
  意思: "yì si",
  消息: "xiāo xi",
  热闹: "rè nao",
  麻烦: "má fan",
  东西: "dōng xi",
  客气: "kè qi",
  朋友: "péng you",
  味道: "wèi dao",
  告诉: "gào su",
  事情: "shì qing",
  别人: "bié ren",
  家里: "jiā li",
  哪里: "nǎ li",
  时候: "shí hou",
  老婆: "lǎo po",
  先生: "xiān sheng",
  明白: "míng bai",
  生意: "shēng yi",
  耽误: "dān wu",
  打听: "dǎ ting",
  打算: "dǎ suan",
  商量: "shāng liang",
  脑袋: "nǎo dai",
  眼睛: "yǎn jing",
  清楚: "qīng chu",
  厉害: "lì hai",
  地方: "dì fang",
  关系: "guān xi",
  学生: "xué sheng",
  故事: "gù shi",
  名字: "míng zi",
  笑话: "xiào hua",
});

/** “得”读 dé 的词。词库常把助词 de 也标成 dé，所以反过来：不在这张表里的都不读 dé。 */
const DE2_WORDS = ["难得", "值得", "获得", "取得", "得到", "得出", "得知", "得分", "得意", "得罪", "心得", "所得", "不得不", "不得了", "笑不得"];
/** “得”前面是这些字，或者在句首，读 děi（必须）。 */
const BEFORE_DEI = "我你您他她它们就也还都总定必";
const DEI_PHRASES = ["得加班", "得货比三家", "得吃多少", "得接着做", "得去接人", "得学学", "得保留", "得来两次", "得再确认"];

function readDe(text: string, i: number): string {
  // “看得到”的“得”和“得到消息”的“得”用法不同。
  if (i > 0 && "看听收".includes(text[i - 1]!) && text[i + 1] === "到") return "de";
  const inWord = DE2_WORDS.some((w) => {
    const start = i - w.indexOf("得");
    return start >= 0 && text.startsWith(w, start);
  });
  if (inWord) return "dé";
  if (DEI_PHRASES.some((word) => text.startsWith(word, i))) return "děi";
  const prev = text[i - 1];
  return prev === undefined || /\P{Script=Han}/u.test(prev) || BEFORE_DEI.includes(prev) ? "děi" : "de";
}

/** 儿化音写成 r；“女儿”“儿子”里是独立音节，照旧。 */
function isErhua(text: string, i: number): boolean {
  return i > 0 && !"女婴幼孤".includes(text[i - 1]!) && !"子女童歌".includes(text[i + 1] ?? " ");
}

export function annotate(text: string): Syllable[] {
  return pinyin(text, { type: "all" }).map(({ origin, pinyin: reading, isZh }, i) => {
    if (!isZh) return { char: origin, reading: null };
    if (origin === "得") return { char: origin, reading: readDe(text, i) };
    if (origin === "儿" && isErhua(text, i)) return { char: origin, reading: "r" };
    return { char: origin, reading };
  });
}
