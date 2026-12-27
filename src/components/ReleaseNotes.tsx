import { Ui } from "./Ui.tsx";
import { Link } from "react-router";

export function ReleaseNotes() {
  return (
    <details className="release-notes">
      <summary><Ui inline zh="查看总结和上课建议" en="Teaching tips" vi="Gợi ý dạy học" /></summary>
      <h3>今晚可以直接用</h3>
      <p>头一次带课，可以先在<Link to="/#coach-practice"><Ui inline zh="今晚页试带 1 分钟" en="1-min practice" vi="Dạy thử 1 phút" /></Link>。试带不会开课。正式上课接通视频，共享屏幕，再点“开聊”。</p>
      <p>想换个聊法时，打开<Link to="/topics/how-was-today#picture-talk"><Ui inline zh="橘猫图" en="Cat picture" vi="Tranh mèo" /></Link>再点数字，或者选一段<Link to="/topics#short-films"><Ui inline zh="默片" en="Clips" vi="Phim câm" /></Link>轮流接话。关掉窗口就能接着聊。</p>
      <p>课前先读<Link to="/#prep"><Ui inline zh="今晚的备课卡" en="Lesson plan" vi="Soạn bài" /></Link>，挑一两句常错的说法。十二层楼共 60 个话题，生活 36 个，工作 24 个。</p>
      <p>跟着<Link to="/shadow/hotpot"><Ui inline zh="重庆食客" en="Chongqing diners" vi="Thực khách Trùng Khánh" /></Link>练一句，去<Link to="/topics#floor-12"><Ui inline zh="十二楼" en="Floor 12" vi="Tầng 12" /></Link>聊口味、面点和家乡菜。打开<Link to="/topics/eight-cuisines#cuisine-menu"><Ui inline zh="八大菜系图菜单" en="Eight cuisines" vi="Tám trường phái ẩm thực" /></Link>猜菜名，试着问一句，再听对方怎么接。</p>
      <p>到<Link to="/topics#floor-11"><Ui inline zh="十一楼" en="Floor 11" vi="Tầng 11" /></Link>练听力。先听一小段真人原声，再展开「听教练说，选一句」。教练任选一句，学员先接话，再对照。最后演一通电话，确认周五是发货还是到货。</p>
      <p>想猜一句歇后语，去<Link to="/topics#natural-expressions"><Ui inline zh="地道说法" en="Expressions" vi="Cách nói tự nhiên" /></Link>按类别挑。开聊时也可以练本课两张卡。先猜，再看例句。黑板上单独写下想练的词，学员回看时就能换个听众再说一遍。</p>
      <p>开聊时勾上自然用到的目标句。遇到以前记过的错句，点“又犯了”。纠错后还有时间，可以把同一件事讲三遍，每次短一点。</p>
      <p>收工前写一句反馈，最多选三句留到明天。<Link to="/mistakes"><Ui inline zh="错句本" en="Notebook" vi="Sổ ôn tập" /></Link>每天最多评分 15 句，先自己说，再翻答案听示范。满 30 条错句能做五分钟小练，满 100 条可以搜索。</p>
      <p>周末补课时，点「今晚」的日期或在错句本<Link to="/mistakes#review-dates"><Ui inline zh="按日期复习" en="Review by date" vi="Ôn theo ngày" /></Link>。有圆点的日期可以翻卡、找课堂反馈和黑板。点“更早”“更晚”换一天，自由加练不限次数。</p>
      <h3>最值得留下的两分钟</h3>
      <p>请学员今晚在<Link to="/growth#monthly-title"><Ui inline zh="成长页" en="Progress" vi="Tiến bộ" /></Link>录第一次月度独白。以后每月回答同一个问题，放在一起听。睡前作业在每场<Link to="/growth#lesson-history"><Ui inline zh="回顾" en="History" vi="Xem lại" /></Link>里，最长 30 秒。两种录音都能先在手机上试听，再决定要不要保存。</p>
      <p>录音只有登录的两个人能听，保存后只有录音本人能删除。每周一自动备份数据库，保留最近 12 份。备份状态在成长页顶部，已经删除的声音找不回来。</p>
      <h3>还需要两个人确认</h3>
      <p>用平时上课的手机试一次录音和回放。微信内如果录不了，就用系统浏览器打开。用 Google Meet 共享标签页时，看看文字和动画是否清楚。发现翻译、拼音或现场用语不合适，点“这句不对”，教练在<Link to="/corrections"><Ui inline zh="待改清单" en="Reports" vi="Báo lỗi" /></Link>里处理。</p>
      <h3>一个月后再看</h3>
      <p>在成长页展开<Link to="/growth#weekly-summary"><Ui inline zh="一周小结" en="Weekly card" vi="Tổng kết tuần" /></Link>，确认没有隐私内容再截图分享。先看每周有没有聊满四晚，再看同类错误有没有减少、听的人还用不用猜。聊得多也会记得多。最后一起听两段独白，挑一句下个月接着练。</p>
    </details>
  );
}
