import { Ui, useText } from "./Ui.tsx";
import { totalsCopy } from "../../content/statsCopy.ts";
import type { Line } from "../../content/types.ts";
import type { Statistics } from "../../shared/stats.ts";
import { Gloss } from "./Zh.tsx";

function Definition({ label, value }: { label: Line; value: number }) {
  return (
    <div>
      <dt>{label.zh}<Gloss line={label} /></dt>
      <dd>{value}</dd>
    </div>
  );
}

export function Overview({ stats }: { stats: Statistics }) {
  const text = useText();
  return (
    <section className="overview" aria-label={text("累计", "Totals", "Tổng cộng")}>
      <dl className="totals">
        <Definition label={totalsCopy.nights} value={stats.nights} />
        <Definition label={totalsCopy.minutes} value={stats.minutes} />
        <Definition label={totalsCopy.stars} value={stats.stars} />
        <Definition label={totalsCopy.phrases} value={stats.phrases} />
      </dl>
      {stats.excluded.size > 0 && (
        <p className="muted excluded">
          {stats.excluded.size} 场超过两小时或时间不完整，只算晚数，没计时长。详情见下方的回顾。
          <Gloss line={{
            en: `Time excluded for ${stats.excluded.size} sessions over two hours or with missing times. See history below.`,
            vi: `Không tính thời lượng của ${stats.excluded.size} buổi dài hơn hai giờ hoặc thiếu mốc thời gian. Xem lịch sử bên dưới.`,
          }} />
        </p>
      )}
      <p className="summary-counts">
        共 {stats.finished.length} 场，聊了 {stats.minutes} 分钟。记下 {stats.total} 个错句，已掌握 {stats.mastered} 句，<strong>真改了 {stats.fixed} 句</strong>。
        <Gloss line={{
          en: `${stats.finished.length} sessions · ${stats.minutes} min · ${stats.total} noted · ${stats.mastered} mastered · ${stats.fixed} clear for 30 days`,
          vi: `${stats.finished.length} buổi · ${stats.minutes} phút · Đã ghi ${stats.total} câu · Nắm vững ${stats.mastered} câu · ${stats.fixed} câu không lặp lỗi trong 30 ngày`,
        }} />
      </p>
      <details className="stats-rules">
        <summary><Ui inline zh="怎么算的" en="How we count" vi="Cách tính" /></summary>
        <p>
          同一天聊两场算一晚。听感只看有记录的场次。用过的说法只算不同的句子。
          <Gloss line={{
            en: "Two sessions on one day count as one night. We count recorded listening impressions and distinct phrases only.",
            vi: "Hai buổi trong một ngày tính là một tối. Chỉ tính cảm nhận đã ghi và các câu khác nhau.",
          }} />
        </p>
        <p>
          掌握后一直没有再犯的记录，满 30 天才算真改了。旧记录缺少掌握日期时不推算。删过文字的错句只保留匿名计数。
          <Gloss line={{
            en: "We count 30 days since mastery with no recorded repeat. We never guess missing dates. Erased text leaves anonymous counts only.",
            vi: "Chỉ tính khi đã nắm vững đủ 30 ngày mà không ghi nhận lỗi lặp lại. Không đoán ngày còn thiếu. Câu đã xóa chỉ để lại số liệu ẩn danh.",
          }} />
        </p>
      </details>
    </section>
  );
}
