# 部署

目标：`https://chinese.alanzhu.dev`。配置一次，以后合并到 `main` 自动发布。

## 1. 建一个 Cloudflare API Token

打开 [API Tokens 页面](https://dash.cloudflare.com/profile/api-tokens)，用 **Edit Cloudflare Workers** 模板创建，再加上下面的账号权限。

- Account → **D1** → Edit
- Account → **Workers R2 Storage** → Edit（迁移前完整备份）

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

这个项目已经在运行。发布只认现有的 `chinese-learning` 数据库和 Worker，找不到就停，避免意外连到空库。不要手动跑 `cf deploy`。

1. CI 跑检查和发布演练。合并后先读迁移表，没有新文件就不写数据库。
2. 有迁移时，核对备份桶的托管域名和自定义域名都不公开，完整导出 SQL，写入私有桶 `chinese-learning-backups`，再读回比对。R2 权限不足时，验证 D1 时间点书签，日志只记下发起查询的 UTC 恢复时间。两种保护都没有就终止。备份、下载地址和登录响应都不能放进日志或 Actions 产物。
3. 迁移后用 `cf` 发布。等 `/api/health` 返回当前提交号和正常的数据库状态，再用教练口令登录、用返回的 Cookie 读 `/api/me`，不读取学习内容。
4. 发布或验证失败会尝试把流量切回发布前的 Worker 版本并让 CI 失败。核对线上首页和版本，按项目规则用 `git revert` 回退坏的合并。数据库不自动回退，新增结构始终兼容旧代码。

没填 Token 时部署会自动跳过，不会报错。

## 改口令

改 GitHub Secret，然后在 Actions 里重新跑一次最近的 `CI`。改口令不会让已经登录的设备退出；要让所有人重新登录，同时换掉 `SESSION_SECRET`。

## 误删了怎么办

D1 自带[时间点恢复](https://developers.cloudflare.com/d1/reference/time-travel/)，免费版可以回到最近 7 天内的任意一分钟，付费版 30 天。

## 主页入口

主页 `alanzhu.dev` 的“公开项目”里有入口卡片，源码在主页仓库。改网站名称或域名时，两边一起改。

## 私有录音

发布脚本核对录音专用的 R2 桶 `chinese-learning-voice`，不存在时创建。须有 R2 读写和桶管理权限。自定义域名和 r2.dev 都必须关闭，否则停止部署。`VOICES` 只绑定 Worker，站内播放每次经登录检查，允许字节范围请求，禁止缓存。

录音在浏览器内转成 16 kHz 单声道、16 位 PCM WAV，服务端验证文件头、字节数和时长，超过 3 分钟拒收。总量限制为 4 GB，超出时拒绝上传，不清除已有录音。重录先写新文件，成功后才切换并清除旧文件。上传中断超过半小时的临时文件会在下一次上传时清理。

数据库和教练导出的 JSON 只含录音目录和时长，文件单独保存在私有桶。删除录音会从桶移除文件，不能靠恢复旧数据库找回。恢复数据库后如有失效目录项，由录音本人删除或重录。生产录音不要下载到本机用于调试，不要放进仓库或 Actions 产物。
