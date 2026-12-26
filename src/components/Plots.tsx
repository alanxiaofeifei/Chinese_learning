import { useText } from "./Ui.tsx";
import { useId } from "react";
import { kindNames } from "../../content/statsCopy.ts";
import { percentage, type Statistics } from "../../shared/stats.ts";

// 坐标只负责把统计结果放到画布上。周、月、样本阈值与百分比均由同一份数据提供。
const x = (i: number, count: number) => 42 + (i + 0.5) * 292 / count;
const y = (ratio: number) => 143 - ratio * 115;
const shortDate = (day: string) => day.slice(5).replace("-", "/");
type Weeks = Statistics["weeks"];

function Axis({ weeks, labels }: { weeks: Weeks; labels: string[] }) {
  return (
    <g className="axis">
      {labels.map((label, i) => (
        <g key={label} transform={`translate(0 ${y(i / (labels.length - 1))})`}>
          <line x1="42" x2="334" stroke="currentColor" strokeOpacity="0.3" strokeDasharray={i ? "4 4" : undefined} />
          <text x="38" y="4" textAnchor="end">{label}</text>
        </g>
      ))}
      {weeks.map((w, i) => (
        <text key={w.start} x={x(i, weeks.length)} y="165" textAnchor="middle">{shortDate(w.start)}</text>
      ))}
    </g>
  );
}

export function NightsPlot({ weeks }: { weeks: Weeks }) {
  const text = useText();
  const rows = weeks.slice(-6);
  if (!rows.some((w) => w.nights)) return null;
  return (
    <svg role="img" viewBox="0 0 340 176" aria-label={text("每周晚数", "Nights", "Số buổi") + " — " + rows.map((w) => w.start + " " + w.nights).join("，")}>
      <Axis weeks={rows} labels={["0", "7"]} />
      {rows.map((w, i) => (
        <g key={w.start} transform={`translate(${x(i, rows.length)} ${y(w.nights / 7)})`}>
          <rect fill="var(--action)" x="-10" width="20" height={w.nights / 7 * 115} rx="3" />
          <text textAnchor="middle" y="-7">{w.nights}</text>
        </g>
      ))}
    </svg>
  );
}

export function ReviewPlot({ weeks }: { weeks: Weeks }) {
  const text = useText();
  const rows = weeks.slice(-6);
  if (!rows.some((w) => w.passRate !== null)) return null;
  return (
    <svg role="img" viewBox="0 0 340 176" aria-label={text("复习一次过", "Immediate recall", "Nhớ ngay") + " — " + rows.map((w) => w.start + " " + percentage(w.passRate)).join("，")}>
      <Axis weeks={rows} labels={["0%", "50%", "100%"]} />
      {rows.map((w, i) => {
        const rate = w.passRate;
        const previous = rows[i - 1]?.passRate;
        if (rate === null) return null;
        const cx = x(i, rows.length);
        return (
          <g key={w.start}>
            {previous != null && (
              <line x1={x(i - 1, rows.length)} y1={y(previous)} x2={cx} y2={y(rate)} stroke="var(--good)" strokeWidth="2.5" />
            )}
            <circle cx={cx} cy={y(rate)} r="4" fill="var(--good)" />
            <text textAnchor="middle" x={cx} y={y(rate) - 10}>{percentage(rate)}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="3" height="6" fill="var(--action)" />
      </pattern>
    </defs>
  );
}

export function GuessPlot({ months }: { months: Statistics["months"] }) {
  const text = useText();
  const hatch = useId();
  const rows = months.slice(-6);
  if (!rows.some((m) => m.ratios)) return null;
  return (
    <svg role="img" viewBox={`0 0 340 ${rows.length * 37 + 33}`}
      aria-label={text("每月几乎不用猜、偶尔、经常", "Hardly, sometimes, often", "Hầu như không, đôi lúc, thường xuyên") + " — " +
        rows.map(({ month, ratios: r, counts: c }) => month + " " + (r ? [r.rare, r.sometimes, r.often].map(percentage) : [c.rare, c.sometimes, c.often]).join(" / ")).join("，")}>
      <Hatch id={hatch} />
      <g>
        <rect y="7" width="14" height="12" fill="var(--action)" />
        <text x="19" y="18">几乎不用猜</text>
        <rect x="126" y="7" width="14" height="12" fill={`url(#${hatch})`} stroke="var(--action)" />
        <text x="145" y="18">偶尔要猜</text>
        <rect x="249" y="7" width="14" height="12" fill="none" stroke="currentColor" />
        <text x="268" y="18">经常要猜</text>
      </g>
      {rows.map(({ month, ratios, counts }, i) => (
        <g key={month} transform={`translate(0 ${37 * i + 35})`}>
          <text y="15">{month}</text>
          {ratios ? (
            <g>
              <rect x="62" width={ratios.rare * 126} height="19" fill="var(--action)" />
              <rect x={62 + ratios.rare * 126} width={ratios.sometimes * 126} height="19" fill={`url(#${hatch})`} />
              <rect x="62" width="126" height="19" stroke="currentColor" fill="none" />
              <text className="plot-rates" x="339" y="15" textAnchor="end">{[ratios.rare, ratios.sometimes, ratios.often].map(percentage).join(" / ")}</text>
            </g>
          ) : (
            <text x="62" y="15">{counts.rare} / {counts.sometimes} / {counts.often} 场</text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function TypesPlot({ kinds }: { kinds: Statistics["byKind"] }) {
  const text = useText();
  const hatch = useId();
  const highest = kinds[0]?.total;
  if (!highest) return null;
  return (
    <svg role="img" viewBox={`0 0 340 ${kinds.length * 32 + 32}`}
      aria-label={text("记下 / 真改了", "Noted / 30 days", "Đã ghi / 30 ngày") + " — " + kinds.map(({ kind, total, fixed }) => text(kindNames[kind].zh, kindNames[kind].en, kindNames[kind].vi) + " " + total + " / " + fixed).join("，")}>
      <Hatch id={hatch} />
      <rect x="64" y="9" width="19" height="8" fill="var(--action)" />
      <text x="88" y="18">记下</text>
      <rect x="159" y="9" width="19" height="8" fill={`url(#${hatch})`} stroke="var(--action)" />
      <text x="183" y="18">真改了</text>
      {kinds.map(({ kind, total, fixed }, i) => (
        <g key={kind} transform={`translate(0 ${32 * i + 31})`}>
          <text y="15">{kindNames[kind].zh}</text>
          <rect x="64" width={total * 187 / highest} height="9" fill="var(--action)" />
          {fixed > 0 && <rect x="64" y="12" width={fixed * 187 / highest} height="9" fill={`url(#${hatch})`} stroke="var(--action)" />}
          <text y="15" x="336" textAnchor="end">{total} / {fixed}</text>
        </g>
      ))}
    </svg>
  );
}
