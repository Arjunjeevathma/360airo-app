import { c as createLucideIcon, V as useBackend, W as useQuery, N as useNavigate, r as reactExports, j as jsxRuntimeExports, M as Mail, y as ChevronDown } from "./index-6k8koTuY.js";
import { u as useCampaigns } from "./useCampaigns-CVaJDh_c.js";
import { M as MessageSquare } from "./message-square-CzgMU1pV.js";
import { T as TrendingUp } from "./trending-up-BwYR_zNE.js";
import { C as ChevronUp } from "./chevron-up-D5z5Kxq8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "bce9hv" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
];
const CalendarCheck2 = createLucideIcon("calendar-check-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
  ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
];
const ChevronsUpDown = createLucideIcon("chevrons-up-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
const MOCK_STATS = {
  totalSent: 89210,
  totalOpened: 12450,
  totalReplied: 2340,
  meetingBookings: 187,
  deliverabilityPercent: 98.2
};
const MOCK_ENGAGEMENT = [
  { date: "Apr 1", openCount: 62, replyCount: 18 },
  { date: "Apr 3", openCount: 88, replyCount: 24 },
  { date: "Apr 5", openCount: 74, replyCount: 21 },
  { date: "Apr 7", openCount: 110, replyCount: 33 },
  { date: "Apr 9", openCount: 95, replyCount: 29 },
  { date: "Apr 11", openCount: 118, replyCount: 42 },
  { date: "Apr 13", openCount: 82, replyCount: 27 },
  { date: "Apr 15", openCount: 105, replyCount: 38 },
  { date: "Apr 17", openCount: 124, replyCount: 45 },
  { date: "Apr 19", openCount: 98, replyCount: 36 }
];
function useDashboardStats() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_STATS;
      return MOCK_STATS;
    },
    enabled: true,
    initialData: MOCK_STATS
  });
}
function useEngagementTrend() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["engagement-trend"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_ENGAGEMENT;
      return MOCK_ENGAGEMENT;
    },
    enabled: true,
    initialData: MOCK_ENGAGEMENT
  });
}
function KpiCard({
  label,
  value,
  trend,
  trendPositive,
  icon: Icon,
  accentClass,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `glass-card rounded-xl p-5 border-l-2 ${accentClass} flex flex-col gap-3`,
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5 text-muted-foreground" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-semibold text-foreground leading-none", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          trendPositive ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "size-3 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "size-3 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-medium ${trendPositive ? "text-accent" : "text-destructive"}`,
              children: trend
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "vs prev period" })
        ] })
      ]
    }
  );
}
function ChartPlaceholder({
  title,
  subtitle,
  type,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-xl p-5 flex flex-col gap-4",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: subtitle })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 rounded-lg overflow-hidden relative",
            style: {
              minHeight: 140,
              backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              backgroundColor: "oklch(var(--muted) / 0.08)",
              border: "1px solid rgba(255,255,255,0.06)"
            },
            children: [
              type === "line" && /* @__PURE__ */ jsxRuntimeExports.jsx(LineChartSVG, {}),
              type === "bar" && /* @__PURE__ */ jsxRuntimeExports.jsx(BarChartSVG, {}),
              type === "funnel" && /* @__PURE__ */ jsxRuntimeExports.jsx(FunnelChartSVG, {})
            ]
          }
        )
      ]
    }
  );
}
function LineChartSVG() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 300 120",
      className: "absolute inset-0 w-full h-full p-4",
      role: "img",
      "aria-label": "Line chart placeholder",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Line chart placeholder" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "lg1", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "stop",
            {
              offset: "0%",
              stopColor: "oklch(0.65 0.15 250)",
              stopOpacity: "0.3"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "stop",
            {
              offset: "100%",
              stopColor: "oklch(0.65 0.15 250)",
              stopOpacity: "0"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0,90 C30,80 50,60 80,55 C110,50 130,40 160,35 C190,30 210,45 240,38 C270,31 285,25 300,22",
            fill: "none",
            stroke: "oklch(0.65 0.15 250)",
            strokeWidth: "2",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0,90 C30,80 50,60 80,55 C110,50 130,40 160,35 C190,30 210,45 240,38 C270,31 285,25 300,22 L300,120 L0,120 Z",
            fill: "url(#lg1)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M0,100 C30,96 50,88 80,85 C110,82 130,75 160,72 C190,69 210,74 240,70 C270,66 285,64 300,62",
            fill: "none",
            stroke: "oklch(0.62 0.18 150)",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeOpacity: "0.7"
          }
        )
      ]
    }
  );
}
function BarChartSVG() {
  const bars = [40, 65, 52, 78, 60, 88, 72];
  const gap = 300 / bars.length;
  const BAR_KEYS = ["b40", "b65", "b52", "b78", "b60", "b88", "b72"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 300 120",
      className: "absolute inset-0 w-full h-full p-4",
      role: "img",
      "aria-label": "Bar chart placeholder",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Bar chart placeholder" }),
        bars.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: i * gap + gap * 0.2,
            y: 120 - h,
            width: gap * 0.6,
            height: h,
            rx: "3",
            fill: "oklch(0.65 0.15 250)",
            fillOpacity: 0.3 + i * 0.08
          },
          BAR_KEYS[i]
        ))
      ]
    }
  );
}
function FunnelChartSVG() {
  const stages = [
    { label: "Sent", w: 280, color: "oklch(0.65 0.15 250)" },
    { label: "Opened", w: 200, color: "oklch(0.62 0.18 150)" },
    { label: "Clicked", w: 130, color: "oklch(0.72 0.14 280)" },
    { label: "Replied", w: 80, color: "oklch(0.68 0.16 320)" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 300 120",
      className: "absolute inset-0 w-full h-full p-3",
      role: "img",
      "aria-label": "Funnel chart placeholder",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Funnel chart placeholder" }),
        stages.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: (300 - s.w) / 2,
            y: i * 28 + 4,
            width: s.w,
            height: 20,
            rx: "3",
            fill: s.color,
            fillOpacity: "0.25"
          },
          s.label
        ))
      ]
    }
  );
}
const CHART_W = 600;
const CHART_H = 160;
const PAD = { top: 12, right: 16, bottom: 28, left: 40 };
function LineChart({
  data
}) {
  if (!data.length) return null;
  const innerW = CHART_W - PAD.left - PAD.right;
  const innerH = CHART_H - PAD.top - PAD.bottom;
  const maxVal = Math.max(...data.map((d) => d.openCount), 1);
  const xStep = data.length > 1 ? innerW / (data.length - 1) : innerW;
  function toX(i) {
    return PAD.left + i * xStep;
  }
  function toY(val) {
    return PAD.top + innerH - val / maxVal * innerH;
  }
  function buildPath(getter) {
    return data.map(
      (d, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(getter(d)).toFixed(1)}`
    ).join(" ");
  }
  function buildArea(getter) {
    const line = buildPath(getter);
    const last = data.length - 1;
    return `${line} L ${toX(last).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} L ${PAD.left.toFixed(1)} ${(PAD.top + innerH).toFixed(1)} Z`;
  }
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * maxVal));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: `0 0 ${CHART_W} ${CHART_H}`,
      className: "w-full",
      style: { height: "160px" },
      "aria-label": "Engagement trend chart",
      role: "img",
      children: [
        yTicks.map((tick) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "line",
          {
            x1: PAD.left,
            x2: CHART_W - PAD.right,
            y1: toY(tick),
            y2: toY(tick),
            stroke: "currentColor",
            strokeOpacity: "0.08",
            strokeWidth: "1",
            className: "text-foreground"
          },
          tick
        )),
        yTicks.map((tick) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: PAD.left - 6,
            y: toY(tick),
            textAnchor: "end",
            dominantBaseline: "middle",
            fontSize: "9",
            className: "fill-current text-muted-foreground",
            children: tick
          },
          tick
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: buildArea((d) => d.openCount),
            fill: "oklch(var(--primary))",
            fillOpacity: "0.07",
            stroke: "none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: buildArea((d) => d.replyCount),
            fill: "oklch(var(--accent))",
            fillOpacity: "0.07",
            stroke: "none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: buildPath((d) => d.openCount),
            fill: "none",
            stroke: "oklch(var(--primary))",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: buildPath((d) => d.replyCount),
            fill: "none",
            stroke: "oklch(var(--accent))",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        data.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: toX(i),
            cy: toY(d.openCount),
            r: "3",
            fill: "oklch(var(--primary))",
            stroke: "oklch(var(--card))",
            strokeWidth: "1.5",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: `${d.date}: ${d.openCount} opens` })
          },
          `o-${d.date}`
        )),
        data.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: toX(i),
            cy: toY(d.replyCount),
            r: "3",
            fill: "oklch(var(--accent))",
            stroke: "oklch(var(--card))",
            strokeWidth: "1.5",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: `${d.date}: ${d.replyCount} replies` })
          },
          `r-${d.date}`
        )),
        data.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: toX(i),
            y: CHART_H - 4,
            textAnchor: "middle",
            fontSize: "9",
            className: "fill-current text-muted-foreground",
            children: d.date
          },
          `x-${d.date}`
        ))
      ]
    }
  );
}
function openRate(c) {
  return c.sendCount > 0 ? c.openCount / c.sendCount * 100 : 0;
}
function replyRate(c) {
  return c.sendCount > 0 ? c.replyCount / c.sendCount * 100 : 0;
}
const CHANNEL_BADGE = {
  Email: "bg-primary/15 text-primary border-primary/20",
  LinkedIn: "bg-accent/15 text-accent border-accent/20",
  SMS: "bg-chart-4/15 text-chart-4 border-chart-4/20",
  "Cold Call": "bg-chart-3/15 text-chart-3 border-chart-3/20"
};
const DATE_RANGES = [
  { key: "7d", label: "7D" },
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" }
];
function AnalyticsPage() {
  const navigate = useNavigate();
  const { data: stats } = useDashboardStats();
  const { data: trend } = useEngagementTrend();
  const { data: campaigns } = useCampaigns();
  const [dateRange, setDateRange] = reactExports.useState("7d");
  const [sortKey, setSortKey] = reactExports.useState("sendCount");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const chartData = reactExports.useMemo(() => {
    const raw = (trend ?? []).slice(-7);
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return raw.map((d, i) => ({
      date: dayNames[((/* @__PURE__ */ new Date()).getDay() - (6 - i) + 7) % 7],
      openCount: d.openCount,
      replyCount: d.replyCount
    }));
  }, [trend]);
  const totalOpens = chartData.reduce((s, d) => s + d.openCount, 0);
  const totalReplies = chartData.reduce((s, d) => s + d.replyCount, 0);
  const calcOpenRate = stats ? (stats.totalOpened / Math.max(stats.totalSent, 1) * 100).toFixed(1) : "—";
  const calcReplyRate = stats ? (stats.totalReplied / Math.max(stats.totalSent, 1) * 100).toFixed(1) : "—";
  const sortedCampaigns = reactExports.useMemo(() => {
    if (!campaigns) return [];
    return [...campaigns].sort((a, b) => {
      if (sortKey === "name")
        return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      if (sortKey === "channelType")
        return sortDir === "asc" ? a.channelType.localeCompare(b.channelType) : b.channelType.localeCompare(a.channelType);
      let av = 0;
      let bv = 0;
      if (sortKey === "openRate") {
        av = openRate(a);
        bv = openRate(b);
      } else if (sortKey === "replyRate") {
        av = replyRate(a);
        bv = replyRate(b);
      } else {
        av = a[sortKey];
        bv = b[sortKey];
      }
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [campaigns, sortKey, sortDir]);
  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  }
  function SortIcon({ col }) {
    if (sortKey !== col)
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsUpDown, { className: "size-3 text-muted-foreground/50" });
    return sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "size-3 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "size-3 text-primary" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", "data-ocid": "analytics.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1", children: "Workflow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Analytics" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Performance Overview" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "glass-card rounded-lg p-1 flex gap-1",
          "data-ocid": "analytics.date_range_toggle",
          children: DATE_RANGES.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setDateRange(key),
              "data-ocid": `analytics.date_range.${key}`,
              className: `px-3.5 py-1.5 text-xs font-semibold rounded-md transition-smooth ${dateRange === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`,
              children: label
            },
            key
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "analytics.kpi_cards",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              ocid: "analytics.kpi.open_rate",
              label: "Open Rate",
              value: `${calcOpenRate}%`,
              trend: "+2.4%",
              trendPositive: true,
              icon: Mail,
              accentClass: "border-l-primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              ocid: "analytics.kpi.reply_rate",
              label: "Reply Rate",
              value: `${calcReplyRate}%`,
              trend: "-0.3%",
              trendPositive: false,
              icon: MessageSquare,
              accentClass: "border-l-accent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              ocid: "analytics.kpi.meeting_bookings",
              label: "Meeting Bookings",
              value: (stats == null ? void 0 : stats.meetingBookings.toLocaleString()) ?? "—",
              trend: "+12",
              trendPositive: true,
              icon: CalendarCheck2,
              accentClass: "border-l-chart-4"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              ocid: "analytics.kpi.deliverability",
              label: "Deliverability",
              value: `${(stats == null ? void 0 : stats.deliverabilityPercent.toFixed(1)) ?? "—"}%`,
              trend: "+1.2%",
              trendPositive: true,
              icon: ShieldCheck,
              accentClass: "border-l-chart-3"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
        "data-ocid": "analytics.chart_row",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartPlaceholder,
            {
              title: "Email Engagement",
              subtitle: "Opens & clicks over time",
              type: "line",
              ocid: "analytics.chart.line"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartPlaceholder,
            {
              title: "Campaign Volume",
              subtitle: "Emails sent per campaign",
              type: "bar",
              ocid: "analytics.chart.bar"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChartPlaceholder,
            {
              title: "Conversion Funnel",
              subtitle: "Sent → Replied pipeline",
              type: "funnel",
              ocid: "analytics.chart.funnel"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-6",
        "data-ocid": "analytics.trend_chart",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Engagement Trend" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Daily opens & replies — last 7 days" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-6 rounded-full bg-primary" }),
                "Opens",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground tabular-nums font-mono", children: totalOpens.toLocaleString() })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2 w-6 rounded-full bg-accent" }),
                "Replies",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground tabular-nums font-mono", children: totalReplies.toLocaleString() })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LineChart, { data: chartData })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl overflow-hidden",
        "data-ocid": "analytics.campaign_table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-white/8 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Campaign Performance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                sortedCampaigns.length,
                " campaigns — click row to view details"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "size-3.5 text-muted-foreground" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/8 bg-muted/10", children: [
              { key: "name", label: "Campaign Name", align: "left" },
              { key: "channelType", label: "Channel", align: "left" },
              { key: "sendCount", label: "Sent", align: "right" },
              { key: "openCount", label: "Opens", align: "right" },
              { key: "replyCount", label: "Replies", align: "right" },
              { key: "openRate", label: "Open Rate", align: "right" },
              { key: "replyRate", label: "Reply Rate", align: "right" }
            ].map(({ key, label, align }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: `px-4 py-3 text-[10px] font-medium text-muted-foreground uppercase tracking-widest ${align === "right" ? "text-right" : "text-left"} whitespace-nowrap`,
                "data-ocid": `analytics.sort.${key}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: `inline-flex items-center gap-1 cursor-pointer select-none hover:text-foreground transition-colors w-full ${align === "right" ? "justify-end" : "justify-start"}`,
                    onClick: () => toggleSort(key),
                    children: [
                      label,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: key })
                    ]
                  }
                )
              },
              key
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sortedCampaigns.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-white/5 last:border-0 hover:bg-muted/10 cursor-pointer transition-smooth",
                onClick: () => navigate({ to: "/campaigns/$id", params: { id: c.id } }),
                onKeyDown: (e) => {
                  if (e.key === "Enter" || e.key === " ")
                    navigate({ to: "/campaigns/$id", params: { id: c.id } });
                },
                tabIndex: 0,
                "data-ocid": `analytics.campaign_table.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[200px] block", children: c.name }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${CHANNEL_BADGE[c.channelType] ?? "bg-muted text-muted-foreground border-border"}`,
                      children: c.channelType
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right tabular-nums text-muted-foreground font-mono text-xs", children: c.sendCount.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right tabular-nums text-foreground font-medium font-mono text-xs", children: c.openCount.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right tabular-nums text-foreground font-medium font-mono text-xs", children: c.replyCount.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `tabular-nums font-semibold text-xs font-mono ${openRate(c) >= 20 ? "text-primary" : openRate(c) >= 10 ? "text-chart-4" : "text-muted-foreground"}`,
                      children: c.sendCount > 0 ? `${openRate(c).toFixed(1)}%` : "—"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `tabular-nums font-semibold text-xs font-mono ${replyRate(c) >= 5 ? "text-accent" : replyRate(c) >= 2 ? "text-chart-4" : "text-muted-foreground"}`,
                      children: c.sendCount > 0 ? `${replyRate(c).toFixed(1)}%` : "—"
                    }
                  ) })
                ]
              },
              c.id
            )) })
          ] }) })
        ]
      }
    )
  ] });
}
export {
  AnalyticsPage
};
