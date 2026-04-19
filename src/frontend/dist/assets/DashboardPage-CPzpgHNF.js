import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, Z as Zap, S as Sparkles, M as Mail } from "./index-6k8koTuY.js";
import { B as Badge } from "./badge-s7i8Pflb.js";
import { M as MessageSquare } from "./message-square-CzgMU1pV.js";
import { E as ExternalLink } from "./external-link-BojpKVHO.js";
import { L as Linkedin } from "./linkedin-BtwvnRuE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode);
function generateSparkline(base, variance, count = 7) {
  const today = /* @__PURE__ */ new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (count - 1 - i));
    const value = Math.max(0, base + (Math.random() - 0.5) * variance * 2);
    return {
      date: d.toISOString().slice(0, 10),
      value: Math.round(value * 10) / 10
    };
  });
}
function pct(n) {
  return `${n.toFixed(1)}%`;
}
function num(n) {
  return `${(n / 1e3).toFixed(1)}K`;
}
const DASHBOARD_METRICS = [
  {
    label: "Sent",
    value: "31,638",
    rawValue: 31638,
    delta: "+4.2%",
    deltaPositive: true,
    icon: "→",
    points: generateSparkline(3e4, 4e3)
  },
  {
    label: "Open Rate",
    value: pct(65.65),
    rawValue: 65.65,
    delta: "+1.8%",
    deltaPositive: true,
    icon: "◎",
    points: generateSparkline(64, 6)
  },
  {
    label: "Reply Rate",
    value: pct(25),
    rawValue: 25,
    delta: "-0.4%",
    deltaPositive: false,
    icon: "↩",
    points: generateSparkline(25, 4)
  },
  {
    label: "CTR",
    value: pct(5.7),
    rawValue: 5.7,
    delta: "+0.3%",
    deltaPositive: true,
    icon: "⤴",
    points: generateSparkline(5.5, 0.8)
  },
  {
    label: "Deliverability",
    value: pct(100),
    rawValue: 100,
    delta: "Stable",
    deltaPositive: true,
    icon: "✓",
    points: generateSparkline(98, 1.5)
  }
];
function generateHeatmapData() {
  const cells = [];
  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      const isBusinessHour = hour >= 8 && hour <= 18;
      const isWeekday = day >= 0 && day <= 4;
      const isMidWeek = day >= 1 && day <= 3;
      const isPeakHour = hour >= 9 && hour <= 11;
      let intensity = 0;
      if (isBusinessHour && isWeekday) {
        intensity = 0.2 + Math.random() * 0.3;
        if (isMidWeek) intensity += 0.15;
        if (isPeakHour) intensity += 0.2;
        intensity = Math.min(1, intensity);
      } else if (isWeekday && (hour === 7 || hour === 19)) {
        intensity = 0.05 + Math.random() * 0.1;
      } else {
        intensity = Math.random() * 0.06;
      }
      cells.push({ hour, day, intensity: Math.round(intensity * 100) / 100 });
    }
  }
  return cells;
}
const AI_STRATEGY_SUGGESTIONS = [
  {
    title: "Re-engage cold SaaS leads",
    description: "42 leads opened your last email but never replied. A 3-touch follow-up sequence with a case study angle could recover ~18 replies.",
    score: 91,
    channel: "Email",
    estimatedReplies: 18
  },
  {
    title: "LinkedIn warm intro to enterprise buyers",
    description: "Your highest-intent segment is VP-level at Series B companies. LinkedIn outreach converts 3× better than cold email for this group.",
    score: 87,
    channel: "LinkedIn",
    estimatedReplies: 12
  },
  {
    title: "Friday afternoon power sequence",
    description: "Heatmap data shows Friday 3–5 PM has 40% higher reply rates for your contacts. Schedule next send for that window.",
    score: 82,
    channel: "Email",
    estimatedReplies: 9
  }
];
function useDashboard() {
  const metrics = DASHBOARD_METRICS;
  const heatmap = generateHeatmapData();
  const aiStrategies = AI_STRATEGY_SUGGESTIONS;
  function getMetricDisplay(label) {
    const found = metrics.find((m) => m.label === label);
    return found ? found.value : "—";
  }
  return {
    metrics,
    heatmap,
    aiStrategies,
    getMetricDisplay,
    // Summary stats
    summary: {
      sent: num(31638),
      openRate: pct(65.65),
      replyRate: pct(25),
      ctr: pct(5.7),
      deliverability: pct(100),
      highIntentReplies: 3
    }
  };
}
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOUR_LABELS = ["12am", "3am", "6am", "9am", "12pm", "3pm", "6pm", "9pm"];
function Sparkline({
  points,
  positive,
  width = 80,
  height = 32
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
    const x = pad + i / (values.length - 1) * w;
    const y = pad + h - (v - min) / range * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const color = positive ? "oklch(0.62 0.18 150)" : "oklch(0.65 0.19 25)";
  const fillId = `fill-${positive ? "pos" : "neg"}-${Math.random().toString(36).slice(2, 7)}`;
  const lastX = Number.parseFloat(coords[coords.length - 1].split(",")[0]);
  const firstX = Number.parseFloat(coords[0].split(",")[0]);
  const areaPoints = `${firstX},${pad + h} ${coords.join(" ")} ${lastX},${pad + h}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-hidden": "true",
      className: "shrink-0",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: fillId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: color, stopOpacity: "0.25" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: color, stopOpacity: "0" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: areaPoints, fill: `url(#${fillId})` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polyline",
          {
            points: coords.join(" "),
            fill: "none",
            stroke: color,
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            className: "sparkline-path"
          }
        )
      ]
    }
  );
}
function MetricCard({
  metric,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "metric-card flex flex-col gap-2 min-w-0",
      "data-ocid": `dashboard.metric.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground font-medium truncate", children: metric.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[10px] font-mono font-medium shrink-0 px-1.5 py-0.5 rounded ${metric.deltaPositive ? "bg-accent/15 text-accent" : "bg-destructive/15 text-destructive"}`,
              children: metric.delta
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-mono font-semibold text-foreground tabular-nums leading-none", children: metric.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkline, { points: metric.points, positive: metric.deltaPositive })
        ] })
      ]
    }
  );
}
function ActivityHeatmap({ cells }) {
  const [tooltip, setTooltip] = reactExports.useState(null);
  const containerRef = reactExports.useRef(null);
  function getCellColor(intensity) {
    if (intensity < 0.05) return "rgba(255,255,255,0.04)";
    if (intensity < 0.2)
      return `oklch(0.65 0.15 250 / ${(intensity * 1.5).toFixed(2)})`;
    if (intensity < 0.5)
      return `oklch(0.65 0.15 250 / ${(0.3 + intensity * 0.7).toFixed(2)})`;
    return `oklch(${(0.55 + intensity * 0.15).toFixed(2)} ${(0.15 + intensity * 0.08).toFixed(2)} 150)`;
  }
  function getActivityLabel(intensity) {
    if (intensity < 0.05) return "No activity";
    if (intensity < 0.2) return "Low activity";
    if (intensity < 0.4) return "Moderate";
    if (intensity < 0.7) return "High activity";
    return "Peak activity";
  }
  const cellsByDay = DAYS.map(
    (_, d) => cells.filter((c) => c.day === d)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: containerRef, className: "relative select-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex mb-1 ml-8", children: HOUR_LABELS.map((label, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-[9px] text-muted-foreground/60 font-mono",
        style: {
          width: `${24 / HOUR_LABELS.length * 100 / 24}%`,
          marginLeft: i === 0 ? 0 : void 0,
          flex: 3
        },
        children: label
      },
      label
    )) }),
    cellsByDay.map((dayCells, dayIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-px mb-px", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-muted-foreground/60 w-8 shrink-0 text-right pr-1.5", children: DAYS[dayIdx] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-px flex-1", children: dayCells.map((cell) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "heatmap-cell cursor-default",
          style: {
            flex: 1,
            height: 10,
            backgroundColor: getCellColor(cell.intensity)
          },
          onMouseEnter: (e) => {
            var _a;
            const rect = e.currentTarget.getBoundingClientRect();
            const containerRect = (_a = containerRef.current) == null ? void 0 : _a.getBoundingClientRect();
            setTooltip({
              x: rect.left - ((containerRect == null ? void 0 : containerRect.left) ?? 0) + rect.width / 2,
              y: rect.top - ((containerRect == null ? void 0 : containerRect.top) ?? 0) - 4,
              value: `${DAYS[cell.day]} ${cell.hour}:00 — ${getActivityLabel(cell.intensity)} (${Math.round(cell.intensity * 100)}%)`
            });
          },
          onMouseLeave: () => setTooltip(null)
        },
        `${cell.day}-${cell.hour}`
      )) })
    ] }, DAYS[dayIdx])),
    tooltip && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute z-10 pointer-events-none glass-card px-2 py-1 text-[10px] font-mono text-foreground/90 rounded whitespace-nowrap -translate-x-1/2 -translate-y-full",
        style: { left: tooltip.x, top: tooltip.y },
        children: tooltip.value
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 justify-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground/50 font-mono", children: "Less" }),
      [0, 0.2, 0.4, 0.65, 0.9].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "heatmap-cell",
          style: {
            width: 10,
            height: 10,
            backgroundColor: getCellColor(v)
          }
        },
        v
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground/50 font-mono", children: "More" })
    ] })
  ] });
}
function ChannelChip({ channel }) {
  if (channel === "LinkedIn")
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "size-2.5" }),
      "LinkedIn"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-primary/15 text-primary border border-primary/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-2.5" }),
    "Email"
  ] });
}
function StrategyItem({
  item,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-border rounded p-3 flex flex-col gap-2 hover:border-primary/30 transition-smooth",
      "data-ocid": `dashboard.ai_strategy.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground leading-snug", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelChip, { channel: item.channel })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2", children: item.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 flex flex-col items-end gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-sm font-mono font-bold tabular-nums",
                style: {
                  color: item.score >= 85 ? "oklch(0.62 0.18 150)" : "oklch(0.72 0.15 80)"
                },
                children: item.score
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-mono text-muted-foreground/60 uppercase tracking-wider", children: "score" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-mono text-muted-foreground", children: [
            "~",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: item.estimatedReplies }),
            " ",
            "est. replies"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-6 px-2 text-[10px] text-primary hover:text-primary hover:bg-primary/10 font-medium",
              "data-ocid": `dashboard.ai_strategy.start_button.${index}`,
              children: [
                "Start Campaign",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-3 ml-1" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function GhostStatePanel() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex-1 rounded border border-dashed flex flex-col items-center justify-center gap-4 py-8 px-4 text-center",
      style: { borderColor: "rgba(99,102,241,0.35)" },
      "data-ocid": "dashboard.ai_strategy.ghost_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "size-12 rounded-full flex items-center justify-center",
            style: { background: "oklch(0.65 0.15 250 / 0.12)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { className: "size-6 text-primary" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Suggested Strategy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-[200px] leading-relaxed", children: "Launch your first campaign to unlock AI-driven insights and personalized recommendations." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 w-full max-w-[200px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "w-full h-8 text-xs font-medium",
              "data-ocid": "dashboard.ai_strategy.ghost_start_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "size-3 mr-1" }),
                "Start Campaign"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "w-full h-8 text-xs text-muted-foreground hover:text-foreground",
              "data-ocid": "dashboard.ai_strategy.ghost_learn_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-3 mr-1" }),
                "Learn More"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function AiStrategyPanel({
  suggestions
}) {
  const hasSuggestions = suggestions.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-lg p-4 flex flex-col gap-4 h-full",
      "data-ocid": "dashboard.ai_strategy_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "size-6 rounded flex items-center justify-center",
                style: { background: "oklch(0.65 0.15 250 / 0.15)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3.5 text-primary" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "AI Strategy Recommendations" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-[9px] h-4 px-1.5 border-primary/30 text-primary font-mono",
              children: hasSuggestions ? `${suggestions.length} active` : "Ghost state"
            }
          )
        ] }),
        hasSuggestions ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 flex-1", children: suggestions.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StrategyItem, { item, index: i + 1 }, item.title)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(GhostStatePanel, {})
      ]
    }
  );
}
function DashboardPage() {
  const { summary } = useDashboard();
  const heatmapCells = reactExports.useMemo(() => generateHeatmapData(), []);
  const metrics = DASHBOARD_METRICS;
  const aiSuggestions = AI_STRATEGY_SUGGESTIONS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 pb-8", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-semibold text-foreground", children: [
          "Welcome back, Alex.",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/inbox",
              className: "text-primary hover:underline",
              "data-ocid": "dashboard.header.inbox_link",
              children: [
                "You have",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold", children: summary.highIntentReplies }),
                " ",
                "high-intent replies waiting in the Inbox."
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 font-mono", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          size: "sm",
          className: "shrink-0",
          "data-ocid": "dashboard.header.new_campaign_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/campaigns", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "size-3.5 mr-1" }),
            "New Campaign"
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "xl:col-span-2 flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-2", children: "Performance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2",
              "data-ocid": "dashboard.metrics_strip",
              children: metrics.map((metric, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, { metric, index: i + 1 }, metric.label))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-lg p-4",
            "data-ocid": "dashboard.heatmap_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-0.5", children: "Activity" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Best Outreach Windows" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[10px] font-mono text-muted-foreground/60", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "size-2 rounded-sm",
                        style: {
                          background: "oklch(0.62 0.18 150)"
                        }
                      }
                    ),
                    "Peak"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "size-2 rounded-sm",
                        style: {
                          background: "oklch(0.65 0.15 250 / 0.5)"
                        }
                      }
                    ),
                    "Active"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityHeatmap, { cells: heatmapCells })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-lg overflow-hidden",
            "data-ocid": "dashboard.recent_campaigns",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium", children: "Workflow" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Active Campaigns" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/campaigns",
                    className: "text-xs text-primary hover:underline flex items-center gap-1",
                    "data-ocid": "dashboard.view_all_campaigns_link",
                    children: [
                      "View all",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-3" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider", children: "Campaign" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider", children: "Sent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider", children: "Opens" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider", children: "Replies" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SAMPLE_CAMPAIGNS.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border/50 hover:bg-muted/10 transition-colors",
                    "data-ocid": `dashboard.campaign_row.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "size-1.5 rounded-full pulse-live shrink-0",
                            style: {
                              backgroundColor: row.status === "Running" ? "oklch(0.62 0.18 150)" : "oklch(0.52 0.01 270)"
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/campaigns",
                            className: "font-medium text-foreground hover:text-primary transition-colors truncate max-w-[140px] block",
                            "data-ocid": `dashboard.campaign_link.${idx + 1}`,
                            children: row.name
                          }
                        )
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `inline-block text-[10px] font-medium px-1.5 py-0.5 rounded ${row.status === "Running" ? "bg-accent/15 text-accent" : row.status === "Paused" ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"}`,
                          children: row.status
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums", children: row.sent.toLocaleString() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums", children: row.opens.toLocaleString() }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right font-mono text-muted-foreground tabular-nums", children: row.replies.toLocaleString() })
                    ]
                  },
                  row.name
                )) })
              ] }) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "xl:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AiStrategyPanel, { suggestions: aiSuggestions }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-lg p-4",
        "data-ocid": "dashboard.inbox_strip",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground/60 font-medium mb-0.5", children: "Inbox" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground flex items-center gap-2", children: [
                "High-Intent Replies",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/90 text-primary-foreground text-[9px] h-4 px-1.5 rounded-full font-mono", children: summary.highIntentReplies })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                size: "sm",
                className: "h-7 text-xs",
                "data-ocid": "dashboard.open_inbox_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/inbox", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "size-3 mr-1" }),
                  "Open Inbox"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2", children: SAMPLE_INBOX.map((msg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/inbox",
              className: "glass-border rounded p-3 hover:border-primary/30 transition-smooth block",
              "data-ocid": `dashboard.inbox_preview.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground truncate", children: msg.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${msg.sentimentClass} ml-2 shrink-0`, children: msg.sentiment })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-relaxed line-clamp-2", children: msg.preview }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground/50 mt-1.5", children: msg.time })
              ]
            },
            msg.name
          )) })
        ]
      }
    )
  ] });
}
const SAMPLE_CAMPAIGNS = [
  {
    name: "SaaS Outbound Q2",
    status: "Running",
    sent: 8420,
    opens: 5490,
    replies: 621
  },
  {
    name: "Enterprise LinkedIn Warm",
    status: "Running",
    sent: 2140,
    opens: 1820,
    replies: 287
  },
  {
    name: "Cold Email Series B",
    status: "Running",
    sent: 5310,
    opens: 3870,
    replies: 412
  },
  {
    name: "Re-engagement Drip",
    status: "Paused",
    sent: 1890,
    opens: 810,
    replies: 94
  },
  {
    name: "Friday Power Sequence",
    status: "Draft",
    sent: 0,
    opens: 0,
    replies: 0
  }
];
const SAMPLE_INBOX = [
  {
    name: "Marcus Chen",
    preview: "Hey, your timing is perfect — we've been evaluating outreach tools. Can we hop on a 20-min call this week?",
    sentiment: "Positive",
    sentimentClass: "sentiment-positive",
    time: "2h ago"
  },
  {
    name: "Priya Nair",
    preview: "Interesting — I'd want to see how this compares to what we're currently running. What's the differentiation?",
    sentiment: "Curious",
    sentimentClass: "sentiment-curious",
    time: "4h ago"
  },
  {
    name: "David Kowalski",
    preview: "Not the right fit for us right now. We're locked in with a vendor through Q3. Reach out in fall.",
    sentiment: "Negative",
    sentimentClass: "sentiment-negative",
    time: "6h ago"
  }
];
export {
  DashboardPage
};
