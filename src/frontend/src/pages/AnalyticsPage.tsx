import { useDashboardStats, useEngagementTrend } from "@/hooks/useAnalytics";
import { useCampaigns } from "@/hooks/useCampaigns";
import type { Campaign } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarCheck2,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Mail,
  MessageSquare,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";

// ─── Date Range ──────────────────────────────────────────────────────────────
type DateRange = "7d" | "30d" | "90d";

// ─── KPI Card ─────────────────────────────────────────────────────────────────
function KpiCard({
  label,
  value,
  trend,
  trendPositive,
  icon: Icon,
  accentClass,
  ocid,
}: {
  label: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  ocid: string;
}) {
  return (
    <div
      className={`glass-card rounded-xl p-5 border-l-2 ${accentClass} flex flex-col gap-3`}
      data-ocid={ocid}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
          {label}
        </span>
        <Icon className="size-3.5 text-muted-foreground" />
      </div>
      <p className="text-2xl font-display font-semibold text-foreground leading-none">
        {value}
      </p>
      <div className="flex items-center gap-1.5">
        {trendPositive ? (
          <TrendingUp className="size-3 text-accent" />
        ) : (
          <TrendingDown className="size-3 text-destructive" />
        )}
        <span
          className={`text-xs font-medium ${trendPositive ? "text-accent" : "text-destructive"}`}
        >
          {trend}
        </span>
        <span className="text-xs text-muted-foreground">vs prev period</span>
      </div>
    </div>
  );
}

// ─── Chart Placeholder Card ───────────────────────────────────────────────────
function ChartPlaceholder({
  title,
  subtitle,
  type,
  ocid,
}: {
  title: string;
  subtitle: string;
  type: "line" | "bar" | "funnel";
  ocid: string;
}) {
  return (
    <div
      className="glass-card rounded-xl p-5 flex flex-col gap-4"
      data-ocid={ocid}
    >
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      {/* Subtle grid background placeholder */}
      <div
        className="flex-1 rounded-lg overflow-hidden relative"
        style={{
          minHeight: 140,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          backgroundColor: "oklch(var(--muted) / 0.08)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {type === "line" && <LineChartSVG />}
        {type === "bar" && <BarChartSVG />}
        {type === "funnel" && <FunnelChartSVG />}
      </div>
    </div>
  );
}

function LineChartSVG() {
  return (
    <svg
      viewBox="0 0 300 120"
      className="absolute inset-0 w-full h-full p-4"
      role="img"
      aria-label="Line chart placeholder"
    >
      <title>Line chart placeholder</title>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="oklch(0.65 0.15 250)"
            stopOpacity="0.3"
          />
          <stop
            offset="100%"
            stopColor="oklch(0.65 0.15 250)"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
      <path
        d="M0,90 C30,80 50,60 80,55 C110,50 130,40 160,35 C190,30 210,45 240,38 C270,31 285,25 300,22"
        fill="none"
        stroke="oklch(0.65 0.15 250)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0,90 C30,80 50,60 80,55 C110,50 130,40 160,35 C190,30 210,45 240,38 C270,31 285,25 300,22 L300,120 L0,120 Z"
        fill="url(#lg1)"
      />
      <path
        d="M0,100 C30,96 50,88 80,85 C110,82 130,75 160,72 C190,69 210,74 240,70 C270,66 285,64 300,62"
        fill="none"
        stroke="oklch(0.62 0.18 150)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

function BarChartSVG() {
  const bars = [40, 65, 52, 78, 60, 88, 72];
  const gap = 300 / bars.length;
  const BAR_KEYS = ["b40", "b65", "b52", "b78", "b60", "b88", "b72"];
  return (
    <svg
      viewBox="0 0 300 120"
      className="absolute inset-0 w-full h-full p-4"
      role="img"
      aria-label="Bar chart placeholder"
    >
      <title>Bar chart placeholder</title>
      {bars.map((h, i) => (
        <rect
          key={BAR_KEYS[i]}
          x={i * gap + gap * 0.2}
          y={120 - h}
          width={gap * 0.6}
          height={h}
          rx="3"
          fill="oklch(0.65 0.15 250)"
          fillOpacity={0.3 + i * 0.08}
        />
      ))}
    </svg>
  );
}

function FunnelChartSVG() {
  const stages = [
    { label: "Sent", w: 280, color: "oklch(0.65 0.15 250)" },
    { label: "Opened", w: 200, color: "oklch(0.62 0.18 150)" },
    { label: "Clicked", w: 130, color: "oklch(0.72 0.14 280)" },
    { label: "Replied", w: 80, color: "oklch(0.68 0.16 320)" },
  ];
  return (
    <svg
      viewBox="0 0 300 120"
      className="absolute inset-0 w-full h-full p-3"
      role="img"
      aria-label="Funnel chart placeholder"
    >
      <title>Funnel chart placeholder</title>
      {stages.map((s, i) => (
        <rect
          key={s.label}
          x={(300 - s.w) / 2}
          y={i * 28 + 4}
          width={s.w}
          height={20}
          rx="3"
          fill={s.color}
          fillOpacity="0.25"
        />
      ))}
    </svg>
  );
}

// ─── SVG Line Chart ───────────────────────────────────────────────────────────
const CHART_W = 600;
const CHART_H = 160;
const PAD = { top: 12, right: 16, bottom: 28, left: 40 };

function LineChart({
  data,
}: { data: { date: string; openCount: number; replyCount: number }[] }) {
  if (!data.length) return null;

  const innerW = CHART_W - PAD.left - PAD.right;
  const innerH = CHART_H - PAD.top - PAD.bottom;
  const maxVal = Math.max(...data.map((d) => d.openCount), 1);
  const xStep = data.length > 1 ? innerW / (data.length - 1) : innerW;

  function toX(i: number) {
    return PAD.left + i * xStep;
  }
  function toY(val: number) {
    return PAD.top + innerH - (val / maxVal) * innerH;
  }

  function buildPath(getter: (d: (typeof data)[0]) => number) {
    return data
      .map(
        (d, i) =>
          `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(getter(d)).toFixed(1)}`,
      )
      .join(" ");
  }

  function buildArea(getter: (d: (typeof data)[0]) => number) {
    const line = buildPath(getter);
    const last = data.length - 1;
    return `${line} L ${toX(last).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} L ${PAD.left.toFixed(1)} ${(PAD.top + innerH).toFixed(1)} Z`;
  }

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * maxVal));

  return (
    <svg
      viewBox={`0 0 ${CHART_W} ${CHART_H}`}
      className="w-full"
      style={{ height: "160px" }}
      aria-label="Engagement trend chart"
      role="img"
    >
      {yTicks.map((tick) => (
        <line
          key={tick}
          x1={PAD.left}
          x2={CHART_W - PAD.right}
          y1={toY(tick)}
          y2={toY(tick)}
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeWidth="1"
          className="text-foreground"
        />
      ))}
      {yTicks.map((tick) => (
        <text
          key={tick}
          x={PAD.left - 6}
          y={toY(tick)}
          textAnchor="end"
          dominantBaseline="middle"
          fontSize="9"
          className="fill-current text-muted-foreground"
        >
          {tick}
        </text>
      ))}
      <path
        d={buildArea((d) => d.openCount)}
        fill="oklch(var(--primary))"
        fillOpacity="0.07"
        stroke="none"
      />
      <path
        d={buildArea((d) => d.replyCount)}
        fill="oklch(var(--accent))"
        fillOpacity="0.07"
        stroke="none"
      />
      <path
        d={buildPath((d) => d.openCount)}
        fill="none"
        stroke="oklch(var(--primary))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={buildPath((d) => d.replyCount)}
        fill="none"
        stroke="oklch(var(--accent))"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((d, i) => (
        <circle
          key={`o-${d.date}`}
          cx={toX(i)}
          cy={toY(d.openCount)}
          r="3"
          fill="oklch(var(--primary))"
          stroke="oklch(var(--card))"
          strokeWidth="1.5"
        >
          <title>{`${d.date}: ${d.openCount} opens`}</title>
        </circle>
      ))}
      {data.map((d, i) => (
        <circle
          key={`r-${d.date}`}
          cx={toX(i)}
          cy={toY(d.replyCount)}
          r="3"
          fill="oklch(var(--accent))"
          stroke="oklch(var(--card))"
          strokeWidth="1.5"
        >
          <title>{`${d.date}: ${d.replyCount} replies`}</title>
        </circle>
      ))}
      {data.map((d, i) => (
        <text
          key={`x-${d.date}`}
          x={toX(i)}
          y={CHART_H - 4}
          textAnchor="middle"
          fontSize="9"
          className="fill-current text-muted-foreground"
        >
          {d.date}
        </text>
      ))}
    </svg>
  );
}

// ─── Sort helpers ─────────────────────────────────────────────────────────────
type SortKey =
  | "name"
  | "channelType"
  | "sendCount"
  | "openCount"
  | "replyCount"
  | "openRate"
  | "replyRate";
type SortDir = "asc" | "desc";

function openRate(c: Campaign) {
  return c.sendCount > 0 ? (c.openCount / c.sendCount) * 100 : 0;
}
function replyRate(c: Campaign) {
  return c.sendCount > 0 ? (c.replyCount / c.sendCount) * 100 : 0;
}

const CHANNEL_BADGE: Record<string, string> = {
  Email: "bg-primary/15 text-primary border-primary/20",
  LinkedIn: "bg-accent/15 text-accent border-accent/20",
  SMS: "bg-chart-4/15 text-chart-4 border-chart-4/20",
  "Cold Call": "bg-chart-3/15 text-chart-3 border-chart-3/20",
};

const DATE_RANGES: { key: DateRange; label: string }[] = [
  { key: "7d", label: "7D" },
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" },
];

// ─── Main page ─────────────────────────────────────────────────────────────────
export function AnalyticsPage() {
  const navigate = useNavigate();
  const { data: stats } = useDashboardStats();
  const { data: trend } = useEngagementTrend();
  const { data: campaigns } = useCampaigns();

  const [dateRange, setDateRange] = useState<DateRange>("7d");
  const [sortKey, setSortKey] = useState<SortKey>("sendCount");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const chartData = useMemo(() => {
    const raw = (trend ?? []).slice(-7);
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return raw.map((d, i) => ({
      date: dayNames[(new Date().getDay() - (6 - i) + 7) % 7],
      openCount: d.openCount,
      replyCount: d.replyCount,
    }));
  }, [trend]);

  const totalOpens = chartData.reduce((s, d) => s + d.openCount, 0);
  const totalReplies = chartData.reduce((s, d) => s + d.replyCount, 0);

  const calcOpenRate = stats
    ? ((stats.totalOpened / Math.max(stats.totalSent, 1)) * 100).toFixed(1)
    : "—";
  const calcReplyRate = stats
    ? ((stats.totalReplied / Math.max(stats.totalSent, 1)) * 100).toFixed(1)
    : "—";

  const sortedCampaigns = useMemo(() => {
    if (!campaigns) return [];
    return [...campaigns].sort((a, b) => {
      if (sortKey === "name")
        return sortDir === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      if (sortKey === "channelType")
        return sortDir === "asc"
          ? a.channelType.localeCompare(b.channelType)
          : b.channelType.localeCompare(a.channelType);
      let av = 0;
      let bv = 0;
      if (sortKey === "openRate") {
        av = openRate(a);
        bv = openRate(b);
      } else if (sortKey === "replyRate") {
        av = replyRate(a);
        bv = replyRate(b);
      } else {
        av = a[sortKey] as number;
        bv = b[sortKey] as number;
      }
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [campaigns, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col)
      return <ChevronsUpDown className="size-3 text-muted-foreground/50" />;
    return sortDir === "asc" ? (
      <ChevronUp className="size-3 text-primary" />
    ) : (
      <ChevronDown className="size-3 text-primary" />
    );
  }

  return (
    <div className="flex flex-col gap-6" data-ocid="analytics.page">
      {/* Page header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Workflow
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Performance Overview
          </p>
        </div>

        {/* Date range tabs */}
        <div
          className="glass-card rounded-lg p-1 flex gap-1"
          data-ocid="analytics.date_range_toggle"
        >
          {DATE_RANGES.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setDateRange(key)}
              data-ocid={`analytics.date_range.${key}`}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-smooth ${
                dateRange === key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="analytics.kpi_cards"
      >
        <KpiCard
          ocid="analytics.kpi.open_rate"
          label="Open Rate"
          value={`${calcOpenRate}%`}
          trend="+2.4%"
          trendPositive
          icon={Mail}
          accentClass="border-l-primary"
        />
        <KpiCard
          ocid="analytics.kpi.reply_rate"
          label="Reply Rate"
          value={`${calcReplyRate}%`}
          trend="-0.3%"
          trendPositive={false}
          icon={MessageSquare}
          accentClass="border-l-accent"
        />
        <KpiCard
          ocid="analytics.kpi.meeting_bookings"
          label="Meeting Bookings"
          value={stats?.meetingBookings.toLocaleString() ?? "—"}
          trend="+12"
          trendPositive
          icon={CalendarCheck2}
          accentClass="border-l-chart-4"
        />
        <KpiCard
          ocid="analytics.kpi.deliverability"
          label="Deliverability"
          value={`${stats?.deliverabilityPercent.toFixed(1) ?? "—"}%`}
          trend="+1.2%"
          trendPositive
          icon={ShieldCheck}
          accentClass="border-l-chart-3"
        />
      </div>

      {/* Chart placeholders row */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        data-ocid="analytics.chart_row"
      >
        <ChartPlaceholder
          title="Email Engagement"
          subtitle="Opens & clicks over time"
          type="line"
          ocid="analytics.chart.line"
        />
        <ChartPlaceholder
          title="Campaign Volume"
          subtitle="Emails sent per campaign"
          type="bar"
          ocid="analytics.chart.bar"
        />
        <ChartPlaceholder
          title="Conversion Funnel"
          subtitle="Sent → Replied pipeline"
          type="funnel"
          ocid="analytics.chart.funnel"
        />
      </div>

      {/* Engagement trend chart */}
      <div
        className="glass-card rounded-xl p-6"
        data-ocid="analytics.trend_chart"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Engagement Trend
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Daily opens &amp; replies — last 7 days
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-6 rounded-full bg-primary" />
              Opens
              <span className="font-semibold text-foreground tabular-nums font-mono">
                {totalOpens.toLocaleString()}
              </span>
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-6 rounded-full bg-accent" />
              Replies
              <span className="font-semibold text-foreground tabular-nums font-mono">
                {totalReplies.toLocaleString()}
              </span>
            </span>
          </div>
        </div>
        <LineChart data={chartData} />
      </div>

      {/* Campaign performance table */}
      <div
        className="glass-card rounded-xl overflow-hidden"
        data-ocid="analytics.campaign_table"
      >
        <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Campaign Performance
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {sortedCampaigns.length} campaigns — click row to view details
            </p>
          </div>
          <ArrowUpRight className="size-3.5 text-muted-foreground" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-muted/10">
                {(
                  [
                    { key: "name", label: "Campaign Name", align: "left" },
                    { key: "channelType", label: "Channel", align: "left" },
                    { key: "sendCount", label: "Sent", align: "right" },
                    { key: "openCount", label: "Opens", align: "right" },
                    { key: "replyCount", label: "Replies", align: "right" },
                    { key: "openRate", label: "Open Rate", align: "right" },
                    { key: "replyRate", label: "Reply Rate", align: "right" },
                  ] as { key: SortKey; label: string; align: string }[]
                ).map(({ key, label, align }) => (
                  <th
                    key={key}
                    className={`px-4 py-3 text-[10px] font-medium text-muted-foreground uppercase tracking-widest ${align === "right" ? "text-right" : "text-left"} whitespace-nowrap`}
                    data-ocid={`analytics.sort.${key}`}
                  >
                    <button
                      type="button"
                      className={`inline-flex items-center gap-1 cursor-pointer select-none hover:text-foreground transition-colors w-full ${align === "right" ? "justify-end" : "justify-start"}`}
                      onClick={() => toggleSort(key)}
                    >
                      {label}
                      <SortIcon col={key} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedCampaigns.map((c, idx) => (
                <tr
                  key={c.id}
                  className="border-b border-white/5 last:border-0 hover:bg-muted/10 cursor-pointer transition-smooth"
                  onClick={() =>
                    navigate({ to: "/campaigns/$id", params: { id: c.id } })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      navigate({ to: "/campaigns/$id", params: { id: c.id } });
                  }}
                  tabIndex={0}
                  data-ocid={`analytics.campaign_table.item.${idx + 1}`}
                >
                  <td className="px-4 py-3">
                    <span className="font-medium text-foreground truncate max-w-[200px] block">
                      {c.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${CHANNEL_BADGE[c.channelType] ?? "bg-muted text-muted-foreground border-border"}`}
                    >
                      {c.channelType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-muted-foreground font-mono text-xs">
                    {c.sendCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-foreground font-medium font-mono text-xs">
                    {c.openCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-foreground font-medium font-mono text-xs">
                    {c.replyCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`tabular-nums font-semibold text-xs font-mono ${openRate(c) >= 20 ? "text-primary" : openRate(c) >= 10 ? "text-chart-4" : "text-muted-foreground"}`}
                    >
                      {c.sendCount > 0 ? `${openRate(c).toFixed(1)}%` : "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`tabular-nums font-semibold text-xs font-mono ${replyRate(c) >= 5 ? "text-accent" : replyRate(c) >= 2 ? "text-chart-4" : "text-muted-foreground"}`}
                    >
                      {c.sendCount > 0 ? `${replyRate(c).toFixed(1)}%` : "—"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
