# 影子跟读

## 怎么用

1. 进[跟读](https://chinese.alanzhu.dev/shadow)，选「换课文」。第一次只听，留意原话的停顿、重音和句尾。第二次落后半拍跟着说，别等他说完。
2. 想拆开练，选「3 遍」和 2 秒间隔，点一句。第一遍听，第二遍跟，第三遍尽量不看字。语速可调 0.6–1.25 倍，停顿可调 0–5 秒。切到后台暂停，回到页面点继续。
3. 「全文连读」按画面顺序播放，自动突出当前句。三遍时每句走完三遍再换句。循环时点哪句就重复哪句，点全文就重复整篇。方块停止。浏览器记住设置。
4. 「新手指引」的快捷入口可直接去跟读。已经在跟读页时，点「跟读演示」亮起各个按钮，原声页可跟着操作听一句。「查找功能」支持中英越三语搜索。

## 和同伴一起用

- 话题预习里的「跟读本课」按顺序列出问题和目标句。教练点待配音的行录音或选文件，录好先试听，点保存双方才能听。原先给目标句录过的示范仍可用。
- 登录后点「导入课文」，粘贴文本或选 UTF-8 TXT。可先按标点分句，再编辑成每行一句。上限 300 句、12,000 个字符。两个人以后都能从「换课文」找到。正文自动标拼音，私人文本不会交给外部服务翻译或合成语音。
- 公开原声库里有一样的句子时可以直接听。文字相似、语气不同的不借音。没有原声的行标为「待配音」，全文连读跳过这些行。可以先换到下面八篇真人原声。
- 可以请中文母语者给导入的文本配音。空位双方都能填，已有录音只能由录音者替换或删除。上传前先取得许可。只选口语，不带音乐、私人信息或无权转发的内容。每个文件最多 32 MB，0.25 秒到 3 分钟，推荐 MP3 或 WAV。
- 也可选「给整篇配音」，在设备上载入一段顺序完全吻合的真人录音。边听边点「在这里断句」，最后一句自动到结尾。可撤回断点、逐句试听，点「保存分句录音」只补缺的行。中途断网时先保留弹窗，检查网络后继续，已存的录音不会被覆盖。

## 内置原声

节选自公开发布的采访、现场交流和烹饪示范，按原片许可再利用。原作者保留署名。剪辑步骤为选取人声、按语义和停顿切分、调整音量、首尾短淡入淡出并转为单声道 MP3。没有替换说话人的声音。文字按听到的口语整理，保留口误、停顿词和重复。每个片段的起止秒数见 [content/shadow.ts](../content/shadow.ts)，每篇的「跟读提示与来源」也列出作者、许可和原视频。

| 练习 | 原片与作者 | 截取范围（秒） | 许可 |
| --- | --- | --- | --- |
| [好久没吃火锅了](https://chinese.alanzhu.dev/shadow/hotpot) · 8 句 | 中国新闻网 [重庆部分火锅店恢复堂食](https://commons.wikimedia.org/?curid=90472715) | 63.85–91.55 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [这家店，我来惯了](https://chinese.alanzhu.dev/shadow/shop) · 4 句 | 中国新闻社 [北京老佛爷百货迎来“谢幕”](https://commons.wikimedia.org/?curid=193396422) | 65.46–76.335 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [跟厨师做麻婆豆腐](https://chinese.alanzhu.dev/shadow/tofu) · 9 句 | 美食作家王刚 [厨师长教你川菜麻婆豆腐的正宗做法](https://commons.wikimedia.org/?curid=115925896) | 0.12–25.81 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [一提中餐，你想到什么？](https://chinese.alanzhu.dev/shadow/cuisine) · 5 句 | 中国新闻社 [专家访谈](https://commons.wikimedia.org/?curid=204463436) · [原视频](https://www.youtube.com/watch?v=wZA6KoIK8xE) | 42.19–69.24 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [肉夹馍，香在哪儿？](https://chinese.alanzhu.dev/shadow/roujiamo) · 6 句 | 中国新闻社 [“西安肉夹馍”非遗传承人](https://commons.wikimedia.org/?curid=143815884) · [原视频](https://www.youtube.com/watch?v=h__T0mgkWA4&t=20s) | 20.105–44.66 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [这场比赛，有遗憾也有收获](https://chinese.alanzhu.dev/shadow/team) · 4 句 | 中国新闻社 [马龙世乒赛后总结](https://commons.wikimedia.org/?curid=146341961) | 36.22–52.85 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [那一球，我没犹豫](https://chinese.alanzhu.dev/shadow/shot) · 9 句 | 中国新闻社 [再次征战 WNBA](https://commons.wikimedia.org/?curid=133794928) | 33.35–61.64 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [心里那团火](https://chinese.alanzhu.dev/shadow/cinema) · 5 句 | 中国新闻社 [导演采访](https://commons.wikimedia.org/?curid=146610256) | 31.23–49.30 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

## 数据

内置原声是公开的。自己导入的课文、录音和录音目录仅供登录后的这间课堂使用。数据库迁移 0008 新增课文表。导出的 JSON v6 包括课文和录音目录，兼容 v1–v5 恢复，音频文件仍由私有 R2 存储。只有导入者能删除课文，要先由各录音者移除相应录音。练习不计分，不改变复习队列。
