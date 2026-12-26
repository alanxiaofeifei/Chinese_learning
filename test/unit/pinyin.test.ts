import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { annotate } from "../../src/pinyin.ts";

const read = (text: string) =>
  annotate(text)
    .flatMap((s) => s.reading ?? [])
    .join(" ");

describe("自动注音：标错会教错人", () => {
  it.each([
    ["我只拍了三张照片", "wǒ zhǐ pāi le sān zhāng zhào piàn"],
    ["我只买了一件外套", "wǒ zhǐ mǎi le yí jiàn wài tào"],
    ["要是你有空", "yào shi nǐ yǒu kòng"],
    ["你吃过越南春卷吗", "nǐ chī guo yuè nán chūn juǎn ma"],
    ["来不及吃早饭", "lái bu jí chī zǎo fàn"],
    ["今晚得加班", "jīn wǎn děi jiā bān"],
    ["今天忙得要命", "jīn tiān máng de yào mìng"],
    ["您说得对", "nín shuō de duì"],
    ["这个我得确认一下", "zhè ge wǒ děi què rèn yí xià"],
    ["您一定得尝尝", "nín yí dìng děi cháng cháng"],
    ["难得休息", "nán dé xiū xi"],
    ["哭笑不得", "kū xiào bù dé"],
    ["恨不得", "hèn bù de"],
    ["有点儿贵", "yǒu diǎn r guì"],
    ["老大是女儿", "lǎo dà shì nǚ ér"],
    ["抱着手机不放", "bào zhe shǒu jī bú fàng"],
    ["想请个假", "xiǎng qǐng gè jià"],
    ["还没还给他", "hái méi huán gěi tā"],
    ["什么意思", "shén me yì si"],
    ["不舒服", "bù shū fu"],
    ["您太客气了", "nín tài kè qi le"],
    ["麻烦您换一下", "má fan nín huàn yí xià"],
    ["我吃不了", "wǒ chī bù liǎo"],
    ["算我还你个人情", "suàn wǒ huán nǐ ge rén qíng"],
    ["你还有别的办法吗", "nǐ hái yǒu bié de bàn fǎ ma"],
    ["周日你有空吗", "zhōu rì nǐ yǒu kòng ma"],
    ["我话说重了", "wǒ huà shuō zhòng le"],
    ["目前只试了一个班次", "mù qián zhǐ shì le yí gè bān cì"],
    ["我们那儿倒是反过来的", "wǒ men nà r dào shì fǎn guò lái de"],
    ["还得再跟几天", "hái děi zài gēn jǐ tiān"],
    ["週五出貨，週一送到", "zhōu wǔ chū huò zhōu yī sòng dào"],
    ["自家种的", "zì jiā zhòng de"],
    ["锯子", "jù zi"],
    ["一下子", "yí xià zi"],
    ["又冲楼上喊", "yòu chòng lóu shàng hǎn"],
    ["姑娘", "gū niang"],
    ["我走不开", "wǒ zǒu bu kāi"],
    ["忙不过来了", "máng bu guò lái le"],
    ["站不稳", "zhàn bu wěn"],
    ["只说", "zhǐ shuō"],
    ["只看", "zhǐ kàn"],
    ["自然地", "zì rán de"],
    ["客气地", "kè qi de"],
    ["骑行道", "qí xíng dào"],
    ["拿着手机", "ná zhe shǒu jī"],
    ["看着手里", "kàn zhe shǒu lǐ"],
    ["背着包", "bēi zhe bāo"],
    ["背书包", "bēi shū bāo"],
    ["背好了登山包", "bēi hǎo le dēng shān bāo"],
    ["相似", "xiāng sì"],
    ["记录夹", "jì lù jiā"],
    ["吃得了", "chī de liǎo"],
    ["一卷标签", "yì juǎn biāo qiān"],
    ["倒水", "dào shuǐ"],
    ["这双行吗", "zhè shuāng xíng ma"],
    ["有没有空", "yǒu méi yǒu kòng"],
    ["怎么教", "zěn me jiāo"],
    ["板子", "bǎn zi"],
    ["毯子", "tǎn zi"],
    ["箱子", "xiāng zi"],
    ["猜猜", "cāi cai"],
    ["招呼", "zhāo hu"],
    ["招呼客人尝尝", "zhāo hu kè rén cháng cháng"],
    ["玻璃", "bō li"],
    ["查过了", "chá guo le"],
    ["看过", "kàn guo"],
    ["只想", "zhǐ xiǎng"],
    ["只试", "zhǐ shì"],
    ["只用", "zhǐ yòng"],
    ["有空吗", "yǒu kòng ma"],
    ["还你个人情", "huán nǐ ge rén qíng"],
    ["欠个人情", "qiàn ge rén qíng"],
    ["给水给猫", "gěi shuǐ gěi māo"],
    ["倒是", "dào shì"],
    ["週一", "zhōu yī"],
    ["我們", "wǒ men"],
    ["時間", "shí jiān"],
    ["谢谢", "xiè xie"],
    ["劝劝", "quàn quan"],
    ["问问", "wèn wen"],
    ["说说", "shuō shuo"],
    ["看看", "kàn kan"],
    ["讲究", "jiǎng jiu"],
    ["例子", "lì zi"],
    ["脑子", "nǎo zi"],
    ["主意", "zhǔ yi"],
    ["知道", "zhī dao"],
    ["对不起", "duì bu qǐ"],
    ["赶不上", "gǎn bu shàng"],
    ["找不到", "zhǎo bu dào"],
    ["吃不消", "chī bu xiāo"],
    ["夸过", "kuā guo"],
    ["说过了", "shuō guo le"],
    ["没去过", "méi qù guo"],
    ["没试过", "méi shì guo"],
    ["没见过", "méi jiàn guo"],
    ["有空一起", "yǒu kòng yì qǐ"],
    ["谁有空谁", "shéi yǒu kòng shéi"],
    ["拐个弯", "guǎi ge wān"],
    ["帮个小忙", "bāng ge xiǎo máng"],
  ])("%s", (text, expected) => {
    expect(read(text)).toBe(expected);
  });

  it("注音不会丢字：拼回来和原文一样", () => {
    for (const t of TOPICS) {
      const lines = [
        t.title.zh, t.scene.zh, t.homework.zh, ...t.openers.map((l) => l.zh), ...t.followUps,
        ...t.phrases.flatMap((p) => p.tw ? [p.zh, p.tw] : [p.zh]), ...t.upgrades.flatMap((pair) => [pair.from, pair.to]),
      ];
      for (const line of lines) {
        const syllables = annotate(line);
        expect(syllables.map((s) => s.char).join("")).toBe(line);
        for (const s of syllables) {
          if (/\p{Script=Han}/u.test(s.char)) expect(s.reading, line).toBeTruthy();
        }
      }
    }
  });
});
