# 部署

目标：`https://chinese.alanzhu.dev`。配置一次，以后合并到 `main` 自动发布。

## 1. 建一个 Cloudflare API Token

打开 [API Tokens 页面](https://dash.cloudflare.com/profile/api-tokens)，用 **Edit Cloudflare Workers** 模板创建，再加上下面的账号权限。

- Account → **D1** → Edit
- Account → **Workers R2 Storage** → Edit（迁移前和每周备份、私有录音桶）

区域（Zone Resources）只选 `alanzhu.dev`。

## 2. 在 GitHub 填 5 个必需的 Secret

仓库 → Settings → Secrets and variables → Actions → New repository secret：

| 名字 | 填什么 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 上一步的 Token |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 后台 → Workers & Pages 页面上的 Account ID |
| `COACH_PASSCODE` | 教练口令，自己定，至少 12 位 |
| `LEARNER_PASSCODE` | 仅原学员的兼容口令，和教练的不能一样。不要给新学员共用 |
| `SESSION_SECRET` | 一串随机字符，下面的命令可以生成 |

```bash
openssl rand -hex 32
```

### 学员的 AI 短建议

要启用这项可选功能，在同一仓库的 [Actions Secrets](https://github.com/alanxiaofeifei/Chinese_learning/settings/secrets/actions) 添加 `OPENAI_API_KEY`。只填原始值。不要写进仓库、前端环境变量、聊天或截图。下次主分支发布生效。要停用，移除这项 Secret 再发布。缺少该值时关闭建议，普通例句仍可使用。

- 只有主分支部署步骤接收这个值。发布脚本从构建子进程的环境去掉业务密钥，改用权限为 `0600` 的临时文件配置 Worker Secrets，发布后移除文件。浏览器只能查到启用状态。
- 登录学员点确认后，本站把选中的一句中文和可选的短问题发送给 OpenAI Responses API。模型为 `gpt-5.4-mini`，按量计费，网站不设调用次数上限。每次输出最多 360 个 token。没有自动续问、整课上传、录音上传或失败自动重发。
- 站内不把问答存到学习库、浏览器存储、日志或备份。调用设 `store: false`，OpenAI 可能按[数据政策](https://platform.openai.com/docs/guides/your-data)保留服务安全日志。发送前移除个人和业务信息。
- 发布检查登录后只读 `GET /api/review-tip`，核对启用状态。另用 OpenAI 的模型信息接口查询模型是否可见，不触发生成。此查询无法验证余额或生成权限。只允许生成的密钥可能无法读模型信息，查询失败不影响主站发布。

## 3. 合并到 main

这个项目已经在运行。发布只认现有的 `chinese-learning` 数据库和 Worker，找不到就停，避免意外连到空库。不要手动跑 `cf deploy`。

1. CI 跑类型、代码规范、测试、构建演练和首屏体积检查。对生产构建跑收工动效、手机慢网首屏和千场记录三项计时。Chromium 分别用正常和减少动效两种设置跑完整浏览器测试，WebKit 也跑一遍。合并后主分支再测一次，两组都通过才开始发布。发布脚本核对录音桶的私有访问，权限不足时停止。读取迁移表后，没有新文件就不写数据库。
2. 有迁移时，核对备份桶的托管域名和自定义域名都不公开，完整导出 SQL，写入私有桶 `chinese-learning-backups`，再读回比对。R2 权限不足时，验证 D1 时间点书签，日志只记下发起查询的 UTC 恢复时间。两种保护都没有就终止。备份、下载地址和登录响应都不能放进日志或 Actions 产物。
3. 迁移后用 `cf` 发布。等 `/api/health` 返回当前提交号和正常的数据库状态，再用教练口令登录、用返回的 Cookie 读 `/api/me` 和 `/api/students/ready`。后者用 `LIMIT 0` 检查账号字段，以一次性随机值验证线上密码派生可用，只返回就绪状态。不创建账号，不下载名单，不读取学习内容。
4. 发布或验证失败会尝试把流量切回发布前的 Worker 版本并让 CI 失败。核对线上首页和版本，按项目规则用 `git revert` 回退坏的合并。数据库不自动回退，新增结构始终兼容旧代码。

没填 Token 时部署会自动跳过，不会报错。

## 改口令

**日常管理**　用教练口令登录，进入[学员管理](https://chinese.alanzhu.dev/students)。显示名不超过 32 个字符。账号 3–32 位，以英文字母或数字开头，允许英文字母、数字、点、下划线和短横线，不区分大小写。密码 12–128 个字符，首尾不留空格。新学员的 AI 短建议需教练单独启用，开启后和原来一样按用量计费。管理操作直接生效，无需重新部署。

**账号保护**　学员表只保存带独立随机盐的 PBKDF2-SHA256 校验值，采用 Workers Web Crypto 支持的 100,000 次派生。管理接口只给已登录教练，名单和导出不含校验值。登录沿用每个地址每分钟 10 次的尝试限制。账号修改、重设密码、停用和恢复会提高登录版本号，旧登录在下次请求时失效。改显示名和 AI 开关不影响登录。停用不清除任何学习记录。

**原口令**　教练和未转为账号的原学员，登录时留空「学员账号」。如需轮换这两个兼容口令，改对应的 GitHub Secret 并重新运行最新主分支 CI。仅轮换部署口令不会让已有会话退出。需要全体重新登录时再换 `SESSION_SECRET`。原学员在管理页明确改用账号和密码后，原学员口令即失效。部署脚本仍需要保留该配置项，勿把它分配给新学员。

## 误删了怎么办

D1 自带[时间点恢复](https://developers.cloudflare.com/d1/reference/time-travel/)，免费版可以回到最近 7 天内的任意一分钟，付费版 30 天。

## 主页入口

主页 `alanzhu.dev` 的“公开项目”里有入口卡片，源码在主页仓库。改网站名称或域名时，两边一起改。

## 私有录音

发布脚本核对录音专用的 R2 桶 `chinese-learning-voice`，不存在时创建。须有 R2 读写和桶管理权限。自定义域名和 r2.dev 都必须关闭，否则停止部署。`VOICES` 只绑定 Worker，站内播放每次经登录检查，允许字节范围请求，禁止缓存。

录音在浏览器内转成 16 kHz 单声道、16 位 PCM WAV，服务端验证文件头、字节数和时长，超过 3 分钟拒收。总量限制为 4 GB，超出时拒绝上传，不清除已有录音。重录先写新文件，成功后才切换并清除旧文件。上传中断超过半小时的临时文件会在下一次上传时清理。

数据库和教练导出的 JSON 只含录音目录和时长，文件单独保存在私有桶。删除录音会从桶移除文件，不能靠恢复旧数据库找回。恢复数据库后如有失效目录项，由录音本人删除或重录。生产录音不要下载到本机用于调试，不要放进仓库或 Actions 产物。

课文表 `shadow_texts` 和跟读录音目录从迁移 0008 起一起备份。教练导出格式为 v6（八张表），旧 v1 至 v5 通过本地恢复脚本补空表。录音文件仍遵循上面的私有桶规则。

### 课堂隔离与回退

- 迁移 0009 给八张学习表增加归属，旧行通过默认值读取，不改写历史。5.25 上线确认后，0010 才解除旧版的四个全站唯一索引。0009 已建立同等的分学员约束，不回填记录。启用多学员后，代码最多退到 5.25。早期版本无法按学员过滤，也依赖旧索引。
- 教练的 JSON 是单个课堂的学习记录，可在空白本地库恢复。它不含账号、密码校验值或录音字节。含账号的完整 D1 SQL 只保存在私有备份桶。存储和恢复都按敏感数据处理，不上传到公开仓库。录音字节仍在私有录音桶。

## 每周自动备份

在 GitHub Actions 的「每周数据库备份」中运行。按 UTC 周日 20:17 排队，相当于越南时间周一 03:17，实际开始时间可能稍晚。也可选择 main 手动运行。当周已有备份时复核原件，不覆盖。并发运行会排队。没有拿到完整导出、私有权限或读回校验失败时保留旧副本，任务报错。

1. 使用已有的 Cloudflare 账号和 API Token，在内存中导出 D1 全部 SQL，核对 7 张业务表，压缩后写入私有桶 `chinese-learning-backups` 的 `weekly-YYYY-MM-DD.sql.gz`，日期是课堂时区的周一。
2. 读回比对压缩字节和解压后的原文，成功后按周保留最新 12 份。只轮换符合命名的周备份，迁移前的 `before-*.sql` 另存，保留期可能更长。备份里可能有已从网站删除的文字和录音目录，没有语音文件。不得公开桶、签名下载地址或原始日志。
3. 核对完成后，在站点已绑定的私有桶写一份 `weekly-status.json`，只含备份所在周的周一和保留份数。站点 Worker 不绑定备份桶。教练成长页显示最后一次成功的周备份，查不到或到下周二还没更新就提示检查。
4. 手动运行还会把一份编造的课堂数据用同样方式写入 R2，读回到运行器的本地 SQLite。逐项检查完整性、外键、所有表和字段、再次导出结果，最后清除本次演练对象。线上记录从不用于演练，Actions 不保留数据库文件。
5. 公开仓库连续 60 天没有活动时，[GitHub 可能停用定时任务](https://docs.github.com/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/disabling-and-enabling-a-workflow)。如果看不到新的周备份，检查 Actions，重新启用后手动运行，检查本周的读回校验和恢复演练。

### 恢复步骤

先确认所需的是教练导出的 JSON 还是 R2 中的 SQL。JSON 按 [README](../README.md#备份和本地恢复) 恢复。完整 SQL 包含建表语句，应恢复到一个全新的空 SQLite 文件，不能对现有库直接执行。日常验证使用手动工作流里的演示数据。

真实故障时，在获授权的私人设备上从私有桶选择丢失前最后一份完整副本，确认本地目标路径不存在。在仓库外的受保护目录中检验压缩包并恢复，不记录表的具体内容。以下命令只用于可信的本项目周备份。

```sh
umask 077
set -C
gzip -t "$BACKUP" &&
  gzip -dc "$BACKUP" > copy.sql &&
  test ! -e recovered.sqlite &&
  sqlite3 -bail recovered.sqlite < copy.sql &&
  sqlite3 -bail recovered.sqlite 'PRAGMA integrity_check; PRAGMA foreign_key_check;'
```

应只输出 `ok`。按备份当时的结构检查各表和时间范围，并保管好所有副本。恢复到线上属于改写学习记录，须先由负责人确认恢复范围并保留当前库的完整备份。
