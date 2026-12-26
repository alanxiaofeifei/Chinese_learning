import { Ui } from "./Ui.tsx";
import { type ReactNode } from "react";
import { chartNotes, chartTitles } from "../../content/chartCopy.ts";
import { kindNames } from "../../content/statsCopy.ts";
import type { Line } from "../../content/types.ts";
import { percentage, type Statistics } from "../../shared/stats.ts";
import { GuessPlot, NightsPlot, ReviewPlot, TypesPlot } from "./Plots.tsx";
import { Gloss } from "./Zh.tsx";

function Chart({ name, note, plot, columns, headings, children }: {
  name: keyof typeof chartTitles; note: Line; plot: ReactNode; columns: Line; headings: string[]; children: ReactNode;
}) {
  const title = chartTitles[name];
  return (
    <section className={"chart chart-" + name} aria-labelledby={"chart-" + name}>
      <h2 id={"chart-" + name} tabIndex={-1}>{title.zh}<Gloss line={title} /></h2>
      <p>{note.zh}<Gloss line={note} /></p>
      {plot}
      <details>
        <summary><Ui inline zh="看表格" en="Data" vi="Xem bảng" /><span className="sr-only"> · {title.zh}</span></summary>
        <div className="chart-data">
          <table>
            <caption>{columns.zh}<Gloss line={columns} /></caption>
            <thead><tr>{headings.map((text) => <th scope="col" key={text}>{text}</th>)}</tr></thead>
            <tbody>{children}</tbody>
          </table>
        </div>
      </details>
    </section>
  );
}

export function GrowthCharts({ stats }: { stats: Statistics }) {
  const notes = chartNotes(stats);
  return (
    <div className="growth-charts">
      <Chart name="nights" note={notes.nights} plot={<NightsPlot weeks={stats.weeks} />}
        headings={["周一", "晚数", "分钟", "未计时长"]}
        columns={{
          zh: "每周一开始，未计时长列出排除的场次。",
          en: "Monday · Nights · Minutes · Sessions with time excluded",
          vi: "Thứ hai · Số buổi · Số phút · Buổi không tính thời lượng",
        }}>
        {stats.weeks.toReversed().map((w) => (
          <tr key={w.start}><th scope="row">{w.start}</th><td>{w.nights}</td><td>{w.minutes}</td><td>{w.excluded}</td></tr>
        ))}
      </Chart>
      <Chart name="guesses" note={notes.guesses} plot={<GuessPlot months={stats.months} />}
        headings={["月份", "几乎不猜", "偶尔", "经常", "没记录"]}
        columns={{
          zh: "按场计数，比例只看有听感记录的场次。",
          en: "Month · Hardly · Sometimes · Often · Not recorded. Shares exclude missing entries.",
          vi: "Tháng · Hầu như không · Đôi lúc · Thường xuyên · Chưa ghi. Chỉ tính tỷ lệ trên các buổi đã ghi.",
        }}>
        {stats.months.toReversed().map((m) => (
          <tr key={m.month}>
            <th scope="row">{m.month}</th>
            {(["rare", "sometimes", "often"] as const).map((g) => (
              <td key={g}>{m.counts[g]}{m.ratios && <small>{percentage(m.ratios[g])}</small>}</td>
            ))}
            <td>{m.missing}</td>
          </tr>
        ))}
      </Chart>
      <Chart name="reviews" note={notes.reviews} plot={<ReviewPlot weeks={stats.weeks} />}
        headings={["周一", "一次过", "占比", "教练 / 学员 / 未知"]}
        columns={{
          zh: "脱口而出次数 / 总次数。右栏按评分人分开。每周不足 10 次不算比例。",
          en: "Monday · Immediate / Total · Share · Coach / Learner / Unknown. At least 10 ratings per week.",
          vi: "Thứ hai · Nhớ ngay / Tổng · Tỷ lệ · Giáo viên / Học viên / Không rõ. Từ 10 lượt mỗi tuần.",
        }}>
        {stats.weeks.toReversed().map((w) => (
          <tr key={w.start}>
            <th scope="row">{w.start}</th>
            <td>{w.good} / {w.ratings}</td><td>{percentage(w.passRate)}</td>
            <td>{w.coach} / {w.learner} / {w.unknown}</td>
          </tr>
        ))}
      </Chart>
      <Chart name="kinds" note={notes.kinds} plot={<TypesPlot kinds={stats.byKind} />}
        headings={["类型", "记下", "已掌握", "真改了"]}
        columns={{
          zh: `累计聊了 ${stats.minutes} 分钟。按不同类型列出所有记录。`,
          en: `${stats.minutes} min · Type · Noted · Mastered · Clear for 30 days`,
          vi: `${stats.minutes} phút · Loại · Đã ghi · Đã nắm vững · 30 ngày không lặp lỗi`,
        }}>
        {stats.byKind.length ? stats.byKind.map((k) => (
          <tr key={k.kind}>
            <th scope="row">{kindNames[k.kind].zh}<Gloss line={kindNames[k.kind]} /></th>
            <td>{k.total}</td><td>{k.mastered}</td><td>{k.fixed}</td>
          </tr>
        )) : <tr><td colSpan={4}><Ui inline zh="暂无记录" en="No notes" vi="Chưa có dữ liệu" /></td></tr>}
      </Chart>
    </div>
  );
}
