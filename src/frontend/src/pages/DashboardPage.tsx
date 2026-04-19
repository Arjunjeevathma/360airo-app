import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AI_STRATEGY_SUGGESTIONS,
  DASHBOARD_METRICS,
  generateHeatmapData,
  useDashboard,
} from "@/hooks/useDashboard";
import type { AiStrategySuggestion, HeatmapCell, SparklineData } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  ExternalLink,
  Linkedin,
  Mail,
  MessageSquare,
  Sparkles,
  Zap,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOUR_LABELS = ["12am", "3am", "6am", "9am", "12pm", "3pm", "6pm", "9pm"];

// ─── Sparkline SVG ────────────────────────────────────────────────────────────

function Sparkline({
  points,
  positive,
  width = 80,
  height = 32,
}: {
  points: { date: string; value: number }[];
  positive: boolean;
  width?: number;
  height?: number;
}) {
  if (!points.length) return null;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pad = 2;
  const w = width - pad * 2;
  const h = height - pad * 2;
  const coords = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * w;
    const y = pad + h - ((v - min) / range) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const color = positive ? "oklch(0.62 0.18 150)" : "oklch(0.65 0.19 25)";
  const fillId = `fill-${positive ? "pos" : "neg"}-${Math.random().toString(36).slice(2, 7)}`;
  const lastX = Number.parseFloat(coords[coords.length - 1].split(",")[0]);
  const firstX = Number.parseFloat(coords[0].split(",")[0]);
  const areaPoints = `${firstX},${pad + h} ${coords.join(" ")} ${lastX},${pad + h}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${fillId})`} />
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sparkline-path"
      />
    </svg>
  );
}

// ─── Metric Card ──────────────────────────────────────────────────────────────

function MetricCard({
  metric,
  index,
}: { metric: SparklineData; index: number }) {
  return (
    <div
      className="metric-card flex flex-col gap-2 min-w-0"
      data-ocid={`dashboard.metric.${index}`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium truncate">
          {metric.label}
        </span>
        <span
          className={`text-[10px] font-mono font-medium shrink-0 px-1.5 py-0.5 rounded ${
            metric.deltaPositive
              ? "bg-accent/15 text-accent"
              : "bg-destructive/15 text-destructive"
          }`}
        >
          {metric.delta}
        </span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <span className="text-2xl font-mono font-semibold text-foreground tabular-nums leading-none">
          {metric.value}
        </span>
        <Sparkline points={metric.points} positive={metric.deltaPositive} />
      </div>
    </div>
  );
}

// ─── Activity Heatmap ─────────────────────────────────────────────────────────

function ActivityHeatmap({ cells }: { cells: HeatmapCell[] }) {
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    value: string;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  function getCellColor(intensity: number): string {
    if (intensity < 0.05) return "rgba(255,255,255,0.04)";
    if (intensity < 0.2)
      return `oklch(0.65 0.15 250 / ${(intensity * 1.5).toFixed(2)})`;
    if (intensity < 0.5)
      return `oklch(0.65 0.15 250 / ${(0.3 + intensity * 0.7).toFixed(2)})`;
    return `oklch(${(0.55 + intensity * 0.15).toFixed(2)} ${(0.15 + intensity * 0.08).toFixed(2)} 150)`;
  }

  function getActivityLabel(intensity: number): string {
    if (intensity < 0.05) return "No activity";
    if (intensity < 0.2) return "Low activity";
    if (intensity < 0.4) return "Moderate";
    if (intensity < 0.7) return "High activity";
    return "Peak activity";
  }

  const cellsByDay: HeatmapCell[][] = DAYS.map((_, d) =>
    cells.filter((c) => c.day === d),
  );

  return (
    <div ref={containerRef} className="relative select-none">
      {/* Hour labels */}
      <div className="flex mb-1 ml-8">
        {HOUR_LABELS.map((label, i) => (
          <div
            key={label}
            className="text-[9px] text-muted-foreground/60 font-mono"
            style={{
              width: `${((24 / HOUR_LABELS.length) * 100) / 24}%`,
              marginLeft: i === 0 ? 0 : undefined,
              flex: 3,
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Grid */}
      {cellsByDay.map((dayCells, dayIdx) => (
        <div key={DAYS[dayIdx]} className="flex items-center gap-px mb-px">
          <span className="text-[9px] font-mono text-muted-foreground/60 w-8 shrink-0 text-right pr-1.5">
            {DAYS[dayIdx]}
          </span>
          <div className="flex gap-px flex-1">
            {dayCells.map((cell) => (
              <div
                key={`${cell.day}-${cell.hour}`}
                className="heatmap-cell cursor-default"
                style={{
                  flex: 1,
                  height: 10,
                  backgroundColor: getCellColor(cell.intensity),
                }}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const containerRect =
                    containerRef.current?.getBoundingClientRect();
                  setTooltip({
                    x: rect.left - (containerRect?.left ?? 0) + rect.width / 2,
                    y: rect.top - (containerRect?.top ?? 0) - 4,
                    value: `${DAYS[cell.day]} ${cell.hour}:00 — ${getActivityLabel(cell.intensity)} (${Math.round(cell.intensity * 100)}%)`,
                  });
                }}
                onMouseLeave={() => setTooltip(null)}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute z-10 pointer-events-none glass-card px-2 py-1 text-[10px] font-mono text-foreground/90 rounded whitespace-nowrap -translate-x-1/2 -translate-y-full"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.value}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 justify-end">
        <span className="text-[9px] text-muted-foreground/50 font-mono">
          Less
        </span>
        {[0, 0.2, 0.4, 0.65, 0.9].map((v) => (
          <div
            key={v}
            className="heatmap-cell"
            style={{
              width: 10,
              height: 10,
              backgroundColor: getCellColor(v),
            }}
          />
        ))}
        <span className="text-[9px] text-muted-foreground/50 font-mono">
          More
        </span>
      </div>
    </div>
  );
}

// ─── AI Strategy Panel ────────────────────────────────────────────────────────

function ChannelChip({ channel }: { channel: string }) {
  if (channel === "LinkedIn")
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/20">
        <Linkedin className="size-2.5" />
        LinkedIn
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-primary/15 text-primary border border-primary/20">
      <Mail className="size-2.5" />
      Email
    </span>
  );
}

function StrategyItem({
  item,
  index,
}: {
  item: AiStrategySuggestion;
  index: number;
}) {
  return (
    <div
      className="glass-border rounded p-3 flex flex-col gap-2 hover:border-primary/30 transition-smooth"
      data-ocid={`dashboard.ai_strategy.item.${index}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-foreground leading-snug">
              {item.title}
            </span>
            <ChannelChip channel={item.channel} />
          </div>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          <span
            className="text-sm font-mono font-bold tabular-nums"
            style={{
              color:
                item.score >= 85
                  ? "oklch(0.62 0.18 150)"
                  : "oklch(0.72 0.15 80)",
            }}
          >
            {item.score}
          </span>
          <span className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wider">
            score
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono text-muted-foreground">
          ~
          <span className="text-accent font-semibold">
            {item.estimatedReplies}
          </span>{" "}
          est. replies
        </span>
        <Button
          size="sm"
          variant="ghost"
          className="h-6 px-2 text-[10px] text-primary hover:text-primary hover:bg-primary/10 font-medium"
          data-ocid={`dashboard.ai_strategy.start_button.${index}`}
        >
          Start Campaign
          <ArrowRight className="size-3 ml-1" />
        </Button>
      </div>
    </div>
  );
}

function GhostStatePanel() {
  return (
    <div
      className="flex-1 rounded border border-dashed flex flex-col items-center justify-center gap-4 py-8 px-4 text-center"
      style={{ borderColor: "rgba(99,102,241,0.35)" }}
      data-ocid="dashboard.ai_strategy.ghost_state"
    >
      <div
        className="size-12 rounded-full flex items-center justify-center"
        style={{ background: "oklch(0.65 0.15 250 / 0.12)" }}
      >
        <Bot className="size-6 text-primary" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">
          Suggested Strategy
        </p>
        <p className="text-xs text-muted-foreground mt-1 max-w-[200px] leading-relaxed">
          Launch your first campaign to unlock AI-driven insights and
          personalized recommendations.
        </p>
      </div>
      <div className="flex flex-col gap-2 w-full max-w-[200px]">
        <Button
          size="sm"
          className="w-full h-8 text-xs font-medium"
          data-ocid="dashboard.ai_strategy.ghost_start_button"
        >
          <Zap className="size-3 mr-1" />
          Start Campaign
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="w-full h-8 text-xs text-muted-foreground hover:text-foreground"
          data-ocid="dashboard.ai_strategy.ghost_learn_button"
        >
          <ExternalLink className="size-3 mr-1" />
          Learn More
        </Button>
      </div>
    </div>
  );
}

function AiStrategyPanel({
  suggestions,
}: {
  suggestions: AiStrategySuggestion[];
}) {
  const hasSuggestions = suggestions.length > 0;

  return (
    <div
      className="glass-card rounded-lg p-4 flex flex-col gap-4 h-full"
      data-ocid="dashboard.ai_strategy_panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="size-6 rounded flex items-center justify-center"
            style={{ background: "oklch(0.65 0.15 250 / 0.15)" }}
          >
            <Sparkles className="size-3.5 text-primary" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">
            AI Strategy Recommendations
          </h2>
        </div>
        <Badge
          variant="outline"
          className="text-[9px] h-4 px-1.5 border-primary/30 text-primary font-mono"
        >
          {hasSuggestions ? `${suggestions.length} active` : "Ghost state"}
        </Badge>
      </div>

      {/* Content */}
      {hasSuggestions ? (
        <div className="flex flex-col gap-2 flex-1">
          {suggestions.map((item, i) => (
            <StrategyItem key={item.title} item={item} index={i + 1} />
          ))}
        </div>
      ) : (
        <GhostStatePanel />
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { summary } = useDashboard();
  const heatmapCells = useMemo(() => generateHeatmapData(), []);
  const metrics = DASHBOARD_METRICS;
  const aiSuggestions = AI_STRATEGY_SUGGESTIONS;

  return (
    <div className="flex flex-col gap-6 pb-8" data-ocid="dashboard.page">
      {/* ── Welcome Header ─────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            Welcome back, Alex.{" "}
            <Link
              to="/inbox"
              className="text-primary hover:underline"
              data-ocid="dashboard.header.inbox_link"
            >
              You have{" "}
              <span className="font-mono font-bold">
                {summary.highIntentReplies}
              </span>{" "}
              high-intent replies waiting in the Inbox.
            </Link>
          </h1>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <Button
          asChild
          size="sm"
          className="shrink-0"
          data-ocid="dashboard.header.new_campaign_button"
        >
          <Link to="/campaigns">
            <Zap className="size-3.5 mr-1" />
            New Campaign
          </Link>
        </Button>
      </div>

      {/* ── Two-column layout ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left: 2/3 */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          {/* Metric Strip */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-2">
              Performance
            </p>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
              data-ocid="dashboard.metrics_strip"
            >
              {metrics.map((metric, i) => (
                <MetricCard key={metric.label} metric={metric} index={i + 1} />
              ))}
            </div>
          </div>

          {/* Activity Heatmap */}
          <div
            className="glass-card rounded-lg p-4"
            data-ocid="dashboard.heatmap_section"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-0.5">
                  Activity
                </p>
                <h2 className="text-sm font-semibold text-foreground">
                  Best Outreach Windows
                </h2>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground/60">
                <span className="flex items-center gap-1">
                  <span
                    className="size-2 rounded-sm"
                    style={{
                      background: "oklch(0.62 0.18 150)",
                    }}
                  />
                  Peak
                </span>
                <span className="flex items-center gap-1">
                  <span
                    className="size-2 rounded-sm"
                    style={{
                      background: "oklch(0.65 0.15 250 / 0.5)",
                    }}
                  />
                  Active
                </span>
              </div>
            </div>
            <ActivityHeatmap cells={heatmapCells} />
          </div>

          {/* Recent Campaigns quick table */}
          <div
            className="glass-card rounded-lg overflow-hidden"
            data-ocid="dashboard.recent_campaigns"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium">
                  Workflow
                </p>
                <h2 className="text-sm font-semibold text-foreground">
                  Active Campaigns
                </h2>
              </div>
              <Link
                to="/campaigns"
                className="text-xs text-primary hover:underline flex items-center gap-1"
                data-ocid="dashboard.view_all_campaigns_link"
              >
                View all
                <ArrowRight className="size-3" />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Campaign
                    </th>
                    <th className="text-left px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Sent
                    </th>
                    <th className="text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Opens
                    </th>
                    <th className="text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                      Replies
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_CAMPAIGNS.map((row, idx) => (
                    <tr
                      key={row.name}
                      className="border-b border-border/50 hover:bg-muted/10 transition-colors"
                      data-ocid={`dashboard.campaign_row.${idx + 1}`}
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="size-1.5 rounded-full pulse-live shrink-0"
                            style={{
                              backgroundColor:
                                row.status === "Running"
                                  ? "oklch(0.62 0.18 150)"
                                  : "oklch(0.52 0.01 270)",
                            }}
                          />
                          <Link
                            to="/campaigns"
                            className="font-medium text-foreground hover:text-primary transition-colors truncate max-w-[140px] block"
                            data-ocid={`dashboard.campaign_link.${idx + 1}`}
                          >
                            {row.name}
                          </Link>
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-block text-[10px] font-medium px-1.5 py-0.5 rounded ${
                            row.status === "Running"
                              ? "bg-accent/15 text-accent"
                              : row.status === "Paused"
                                ? "bg-muted text-muted-foreground"
                                : "bg-primary/15 text-primary"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums">
                        {row.sent.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums">
                        {row.opens.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums">
                        {row.replies.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: 1/3 AI Strategy Panel */}
        <div className="xl:col-span-1">
          <AiStrategyPanel suggestions={aiSuggestions} />
        </div>
      </div>

      {/* ── Inbox quick-access strip ───────────────────────────────── */}
      <div
        className="glass-card rounded-lg p-4"
        data-ocid="dashboard.inbox_strip"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-0.5">
              Inbox
            </p>
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
              High-Intent Replies
              <Badge className="bg-primary/90 text-primary-foreground text-[9px] h-4 px-1.5 rounded-full font-mono">
                {summary.highIntentReplies}
              </Badge>
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            data-ocid="dashboard.open_inbox_button"
          >
            <Link to="/inbox">
              <MessageSquare className="size-3 mr-1" />
              Open Inbox
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SAMPLE_INBOX.map((msg, idx) => (
            <Link
              key={msg.name}
              to="/inbox"
              className="glass-border rounded p-3 hover:border-primary/30 transition-smooth block"
              data-ocid={`dashboard.inbox_preview.item.${idx + 1}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-foreground truncate">
                  {msg.name}
                </span>
                <span className={`${msg.sentimentClass} ml-2 shrink-0`}>
                  {msg.sentiment}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                {msg.preview}
              </p>
              <p className="text-[10px] font-mono text-muted-foreground/50 mt-1.5">
                {msg.time}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Static sample data ───────────────────────────────────────────────────────

const SAMPLE_CAMPAIGNS = [
  {
    name: "SaaS Outbound Q2",
    status: "Running",
    sent: 8420,
    opens: 5490,
    replies: 621,
  },
  {
    name: "Enterprise LinkedIn Warm",
    status: "Running",
    sent: 2140,
    opens: 1820,
    replies: 287,
  },
  {
    name: "Cold Email Series B",
    status: "Running",
    sent: 5310,
    opens: 3870,
    replies: 412,
  },
  {
    name: "Re-engagement Drip",
    status: "Paused",
    sent: 1890,
    opens: 810,
    replies: 94,
  },
  {
    name: "Friday Power Sequence",
    status: "Draft",
    sent: 0,
    opens: 0,
    replies: 0,
  },
];

const SAMPLE_INBOX = [
  {
    name: "Marcus Chen",
    preview:
      "Hey, your timing is perfect — we've been evaluating outreach tools. Can we hop on a 20-min call this week?",
    sentiment: "Positive",
    sentimentClass: "sentiment-positive",
    time: "2h ago",
  },
  {
    name: "Priya Nair",
    preview:
      "Interesting — I'd want to see how this compares to what we're currently running. What's the differentiation?",
    sentiment: "Curious",
    sentimentClass: "sentiment-curious",
    time: "4h ago",
  },
  {
    name: "David Kowalski",
    preview:
      "Not the right fit for us right now. We're locked in with a vendor through Q3. Reach out in fall.",
    sentiment: "Negative",
    sentimentClass: "sentiment-negative",
    time: "6h ago",
  },
];
