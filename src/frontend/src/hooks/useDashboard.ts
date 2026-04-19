import type {
  AiStrategySuggestion,
  ChannelType,
  HeatmapCell,
  MetricPoint,
  SparklineData,
} from "@/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateSparkline(
  base: number,
  variance: number,
  count = 7,
): MetricPoint[] {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (count - 1 - i));
    const value = Math.max(0, base + (Math.random() - 0.5) * variance * 2);
    return {
      date: d.toISOString().slice(0, 10),
      value: Math.round(value * 10) / 10,
    };
  });
}

function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}

function num(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${n}`;
}

// ─── Dashboard metrics ────────────────────────────────────────────────────────

export const DASHBOARD_METRICS: SparklineData[] = [
  {
    label: "Sent",
    value: "31,638",
    rawValue: 31638,
    delta: "+4.2%",
    deltaPositive: true,
    icon: "→",
    points: generateSparkline(30000, 4000),
  },
  {
    label: "Open Rate",
    value: pct(65.65),
    rawValue: 65.65,
    delta: "+1.8%",
    deltaPositive: true,
    icon: "◎",
    points: generateSparkline(64, 6),
  },
  {
    label: "Reply Rate",
    value: pct(25.0),
    rawValue: 25.0,
    delta: "-0.4%",
    deltaPositive: false,
    icon: "↩",
    points: generateSparkline(25, 4),
  },
  {
    label: "CTR",
    value: pct(5.7),
    rawValue: 5.7,
    delta: "+0.3%",
    deltaPositive: true,
    icon: "⤴",
    points: generateSparkline(5.5, 0.8),
  },
  {
    label: "Deliverability",
    value: pct(100),
    rawValue: 100,
    delta: "Stable",
    deltaPositive: true,
    icon: "✓",
    points: generateSparkline(98, 1.5),
  },
];

// ─── Heatmap data ─────────────────────────────────────────────────────────────
// 7 days × 24 hours, intensity peaks during business hours Tue-Thu

export function generateHeatmapData(): HeatmapCell[] {
  const cells: HeatmapCell[] = [];
  // 0=Mon … 6=Sun
  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      // Base intensity: business hours 8-18 weekdays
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

// ─── AI Strategy suggestions ──────────────────────────────────────────────────

export const AI_STRATEGY_SUGGESTIONS: AiStrategySuggestion[] = [
  {
    title: "Re-engage cold SaaS leads",
    description:
      "42 leads opened your last email but never replied. A 3-touch follow-up sequence with a case study angle could recover ~18 replies.",
    score: 91,
    channel: "Email" as ChannelType,
    estimatedReplies: 18,
  },
  {
    title: "LinkedIn warm intro to enterprise buyers",
    description:
      "Your highest-intent segment is VP-level at Series B companies. LinkedIn outreach converts 3× better than cold email for this group.",
    score: 87,
    channel: "LinkedIn" as ChannelType,
    estimatedReplies: 12,
  },
  {
    title: "Friday afternoon power sequence",
    description:
      "Heatmap data shows Friday 3–5 PM has 40% higher reply rates for your contacts. Schedule next send for that window.",
    score: 82,
    channel: "Email" as ChannelType,
    estimatedReplies: 9,
  },
];

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useDashboard() {
  const metrics = DASHBOARD_METRICS;
  const heatmap = generateHeatmapData();
  const aiStrategies = AI_STRATEGY_SUGGESTIONS;

  function getMetricDisplay(label: string): string {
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
      replyRate: pct(25.0),
      ctr: pct(5.7),
      deliverability: pct(100),
      highIntentReplies: 3,
    },
  };
}
