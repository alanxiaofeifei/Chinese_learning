import { describe, expect, it } from "vitest";
import { TOPICS } from "../../content/index.ts";
import { annotate } from "../../src/pinyin.ts";

const read = (text: string) =>
  annotate(text)
    .flatMap((s) => s.reading ?? [])
    .join(" ");

describe("自动注音：标错会教错人", () => {
  it.each([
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
  ])("%s", (text, expected) => {
    expect(read(text)).toBe(expected);
  });

  it("注音不会丢字：拼回来和原文一样", () => {
    for (const t of TOPICS) {
      for (const line of [t.title, ...t.openers, ...t.phrases]) {
        const syllables = annotate(line.zh);
        expect(syllables.map((s) => s.char).join("")).toBe(line.zh);
      }
    }
  });
});
