/** 原片授权与截取区间（秒）。逐条署名、改动和采样方法见 docs/LISTENING.md。 */
interface Source {
  title: string;
  author: string;
  commons: number;
  license: "CC BY 3.0" | "CC BY 4.0" | "CC BY-SA 3.0";
  youtube?: string;
}

export const SOURCES: Record<string, Source> = {
  greeting: {
    title: "Zh nǐ hǎo.ogg",
    author: "Sjors Provoost", commons: 13307125, license: "CC BY-SA 3.0",
  },
  tableTennis: {
    title: "马龙世乒赛后总结：最好的表现、发挥和最稳定的心态是胜利的前提",
    author: "中国新闻社", commons: 146341961, license: "CC BY 3.0", youtube: "lj5itPOjxwc",
  },
  volleyball: {
    title: "【巴黎奥运会】袁心玥：队员在每一个位置的付出 结合到一起就是“女排精神”",
    author: "中国新闻社", commons: 151351110, license: "CC BY 3.0", youtube: "e8vOwnUKCIg",
  },
  hurdles: {
    title: "【巴黎奥运会】徐卓一：会尽最大的努力向刘翔靠近",
    author: "中国新闻社", commons: 151350818, license: "CC BY 3.0", youtube: "CFncfGjd514",
  },
  shop: {
    title: "北京老佛爷百货迎来“谢幕” 消费者纷至作最后告别",
    author: "中国新闻社", commons: 193396422, license: "CC BY 4.0", youtube: "eVzgvEArwKo",
  },
  director: {
    title: "张艺谋：我是中国电影界最忙的一个导演",
    author: "中国新闻社", commons: 146610256, license: "CC BY 3.0", youtube: "mg6PjNlZM0Q",
  },
  basketball: {
    title: "再次征战WNBA 韩旭：自己变得更加果断",
    author: "中国新闻社", commons: 133794928, license: "CC BY 3.0", youtube: "fyqS7-Z4qjo",
  },
};

/** 每段原声等分 60 份的相对音量（0–z），供听前隐藏画面时显示。 */
export const CLIPS = {
  hello: { source: "greeting", start: 0, end: 1.057, wave: "39gmnnonoonoopoqppswxzwvvtpeedcbddeffgjoommhefefffknmnmcd666" },
  give: { source: "tableTennis", start: 80.09, end: 81.91, wave: "6898755699nvutrnhigrxztllgfedb9a8adoxyusrloommuplkihkkk87895" },
  clear: { source: "volleyball", start: 4.38, end: 6.09, wave: "55frpnljkrspnlgdbcoiddpnhbagokcbcegebbcaa9lsozwsh9ijib456542" },
  no: { source: "hurdles", start: 11.47, end: 12.64, wave: "2223222222236bfeecccccdccbcccb9632327dke766iuxzuiki644544343" },
  edge: { source: "tableTennis", start: 92.34, end: 95.78, wave: "asrjrxzkgfiifcolqihjhcbeffeghheaanklibcedcfffdfcc99bklebgihb" },
  year: { source: "shop", start: 68.73, end: 70.2, wave: "89bhmwztmjigjkijecagmilhfhjhghlhggklkga9876789888bbaabdbcb98" },
  days: { source: "shop", start: 17.735, end: 20.74, wave: "dimvzmilrc98mwusplpsbckifnqoljb8ihrutlmplljf879bbhpqbquoe766" },
  dozen: { source: "shop", start: 70.26, end: 72.06, wave: "679nyztiaforprqoolnfghkqtgccejjfdcebagdacjmmidcadlhedccbabc9" },
  task: { source: "volleyball", start: 7.21, end: 9.35, wave: "46ekj9fppmjf89a8svn757fplxzs9ouwnjjqtspnkhhhiaad9mgaeh7ejmi3" },
  way: { source: "shop", start: 65.46, end: 68.53, wave: "3jlehrzwrhhgilmiephhkbjnthfggca889fg8dpmjnneb8oqphrpbaffcab8" },
  reach: { source: "volleyball", start: 17.57, end: 20.13, wave: "9doo87jqomqlgbdndzwb9tu5ehkgfsi4kfghafd6mn7hfbnwwo795gdlql44" },
  win: { source: "tableTennis", start: 88.125, end: 92.31, wave: "uutllqovsndcsjqmhjfpqtmfvmmgmongcba989cmnonoppoitzwulhkklmgc" },
  news: { source: "director", start: 18.46, end: 21.39, wave: "34339kokqsoszi89jkf74gnibcpodm96opc6438nbjpg98ceeee953222455" },
  fire: { source: "director", start: 42.93, end: 46.42, wave: "44449jigfgigkohosnjgstjnsrniisvndblle9cdkzniedeegfca76567655" },
  sale: { source: "shop", start: 72.125, end: 76.335, wave: "dosppkjdaesogglsilgmoe8bzlpwopelf8kibigd8bchgecdgmjejhkgcbri" },
  if: { source: "basketball", start: 85.51, end: 90.37, wave: "lhvzmj91111lgynnhrgvlfob5xkmhcpnkighmqbffssijja14jmngdf7qumi" },
  pause: { source: "shop", start: 47.71, end: 51.98, wave: "a99mpwwmfgotlnsxwrzumhgda9ccaaca9bcjfmnolljfcemnckdagggb9763" },
} as const;

export type ClipId = keyof typeof CLIPS;
