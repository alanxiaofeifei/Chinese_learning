# 部署

目标：`https://chinese.alanzhu.dev`。配置一次，以后合并到 `main` 自动发布。

## 1. 建一个 Cloudflare API Token

打开 [API Tokens 页面](https://dash.cloudflare.com/profile/api-tokens)，用 **Edit Cloudflare Workers** 模板创建，再加一条权限：

- Account → **D1** → Edit

区域（Zone Resources）只选 `alanzhu.dev`。

## 2. 在 GitHub 填 5 个 Secret

仓库 → Settings → Secrets and variables → Actions → New repository secret：

| 名字 | 填什么 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 上一步的 Token |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 后台 → Workers & Pages 页面上的 Account ID |
| `COACH_PASSCODE` | 教练口令，自己定，至少 12 位 |
| `LEARNER_PASSCODE` | 学员口令，和教练的不能一样 |
| `SESSION_SECRET` | 一串随机字符，下面的命令可以生成 |

```bash
openssl rand -hex 32
```

## 3. 合并到 main

GitHub Actions 会依次：跑检查 → 新建数据库（第一次）→ 更新数据库结构 → 发布 → 绑定 `chinese.alanzhu.dev`。DNS 记录和证书由 Cloudflare 自动配置，第一次可能要等几分钟。

没填 Token 时部署会自动跳过，不会报错。

## 改口令

改 GitHub Secret，然后在 Actions 里重新跑一次最近的 `CI`。改口令不会让已经登录的设备退出；要让所有人重新登录，同时换掉 `SESSION_SECRET`。

## 误删了怎么办

D1 自带[时间点恢复](https://developers.cloudflare.com/d1/reference/time-travel/)，免费版可以回到最近 7 天内的任意一分钟，付费版 30 天。

## 主页入口

主页的源码不在这个仓库。把下面的卡片加到主页“公开项目”的最后，紧跟在“AI Agent 科普课程”后面。

中文首页：

```html
<article class="link-card card-s3" aria-labelledby="chinese-title">
  <div class="card-heading">
    <h3 id="chinese-title">六点开聊</h3>
    <p class="project-summary">每晚一个话题，真人视频练中文口语。话题、错句本、间隔复习和闯关，配英文与越南语。</p>
  </div>
  <div class="card-actions">
    <a class="action-link" href="https://chinese.alanzhu.dev/">访问网站<span aria-hidden="true">↗</span></a>
    <a class="action-link secondary" href="https://github.com/alanxiaofeifei/Chinese_learning">查看源码<span aria-hidden="true">↗</span></a>
  </div>
</article>
```

英文首页：

```html
<article class="link-card card-s3" aria-labelledby="chinese-title">
  <div class="card-heading">
    <h3 id="chinese-title">Six O'Clock Chinese</h3>
    <p class="project-summary">Spoken Chinese practice with a real person: a topic a night, a mistake log, spaced review and levels, with English and Vietnamese support.</p>
  </div>
  <div class="card-actions">
    <a class="action-link" href="https://chinese.alanzhu.dev/">Visit site<span aria-hidden="true">↗</span></a>
    <a class="action-link secondary" href="https://github.com/alanxiaofeifei/Chinese_learning">View source<span aria-hidden="true">↗</span></a>
  </div>
</article>
```

主页的宋体字体只包含页面上已有的字。加完卡片后，按主页 README 的“字体”一节重新生成字体子集，否则新字会掉回系统字体。
