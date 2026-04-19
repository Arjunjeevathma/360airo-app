import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { FlameKindling, Info, TrendingUp } from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface WarmupAccount {
  id: string;
  email: string;
  provider: "Gmail" | "Outlook" | "SMTP";
  warmupEnabled: boolean;
  progressPct: number;
  dailyInteractions: number;
  targetInteractions: number;
  reputationScore: number;
  daysActive: number;
  trend: "up" | "down" | "flat";
  history: number[];
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const INITIAL_ACCOUNTS: WarmupAccount[] = [
  {
    id: "w1",
    email: "outreach@360airo.com",
    provider: "Gmail",
    warmupEnabled: true,
    progressPct: 100,
    dailyInteractions: 58,
    targetInteractions: 60,
    reputationScore: 97,
    daysActive: 45,
    trend: "up",
    history: [82, 85, 88, 90, 91, 94, 97],
  },
  {
    id: "w2",
    email: "sales@360airo.com",
    provider: "Outlook",
    warmupEnabled: true,
    progressPct: 72,
    dailyInteractions: 34,
    targetInteractions: 60,
    reputationScore: 78,
    daysActive: 22,
    trend: "up",
    history: [60, 62, 65, 68, 71, 74, 78],
  },
  {
    id: "w3",
    email: "noreply@360airo.io",
    provider: "SMTP",
    warmupEnabled: false,
    progressPct: 35,
    dailyInteractions: 0,
    targetInteractions: 40,
    reputationScore: 54,
    daysActive: 8,
    trend: "flat",
    history: [50, 51, 52, 53, 53, 54, 54],
  },
];

// ─── Reputation color ─────────────────────────────────────────────────────────
function reputationColor(score: number) {
  if (score >= 80) return "text-accent";
  if (score >= 60) return "text-chart-4";
  return "text-destructive";
}

// ─── Mini sparkline ───────────────────────────────────────────────────────────
function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data, min + 1);
  const w = 72;
  const h = 24;
  const step = w / (data.length - 1);

  const pts = data
    .map((v, i) => {
      const x = i * step;
      const y = h - ((v - min) / (max - min)) * h * 0.8 - h * 0.1;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="Reputation trend"
    >
      <title>Reputation trend</title>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Warmup Card ──────────────────────────────────────────────────────────────
function WarmupCard({
  account,
  idx,
  onToggle,
}: { account: WarmupAccount; idx: number; onToggle: (id: string) => void }) {
  const repColor = reputationColor(account.reputationScore);
  const sparkColor =
    account.trend === "up"
      ? "oklch(0.62 0.18 150)"
      : account.trend === "down"
        ? "oklch(0.65 0.19 25)"
        : "oklch(0.52 0.01 270)";

  return (
    <div
      className="glass-card rounded-xl p-5 flex flex-col gap-5"
      data-ocid={`warmup.account_card.${idx + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 border border-white/8">
            <FlameKindling
              className={`size-4 ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`}
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground truncate font-mono">
              {account.email}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {account.provider} · {account.daysActive} days active
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] text-muted-foreground">
            {account.warmupEnabled ? "On" : "Off"}
          </span>
          <Switch
            checked={account.warmupEnabled}
            onCheckedChange={() => onToggle(account.id)}
            data-ocid={`warmup.toggle.${idx + 1}`}
            aria-label={`Toggle warmup for ${account.email}`}
          />
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
            Warmup Progress
          </span>
          <span className="font-mono text-xs font-bold text-primary">
            {account.progressPct}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-muted/30 overflow-hidden border border-white/5">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${account.progressPct}%`,
              background:
                "linear-gradient(90deg, oklch(0.65 0.15 250), oklch(0.62 0.18 150))",
            }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-3">
        {/* Daily interactions */}
        <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8">
          <span className="text-[9px] text-muted-foreground uppercase tracking-widest">
            Daily
          </span>
          <span className="font-mono text-base font-bold text-foreground leading-none">
            {account.dailyInteractions}
            <span className="text-[10px] text-muted-foreground font-normal">
              /{account.targetInteractions}
            </span>
          </span>
          <span className="text-[9px] text-muted-foreground">interactions</span>
        </div>

        {/* Reputation score */}
        <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8">
          <span className="text-[9px] text-muted-foreground uppercase tracking-widest">
            Reputation
          </span>
          <span
            className={`font-mono text-base font-bold leading-none ${repColor}`}
          >
            {account.reputationScore}
          </span>
          <span className="text-[9px] text-muted-foreground">/ 100 score</span>
        </div>

        {/* Trend sparkline */}
        <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8">
          <span className="text-[9px] text-muted-foreground uppercase tracking-widest flex items-center gap-1">
            Trend
            <TrendingUp
              className={`size-2.5 ${account.trend === "up" ? "text-accent" : "text-muted-foreground"}`}
            />
          </span>
          <MiniSparkline data={account.history} color={sparkColor} />
        </div>
      </div>

      {/* Status bar */}
      <div
        className={`flex items-center gap-2 p-2.5 rounded-lg border ${account.warmupEnabled ? "bg-primary/5 border-primary/15" : "bg-muted/15 border-white/8"}`}
      >
        <Info
          className={`size-3 shrink-0 ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`}
        />
        <span
          className={`text-[10px] ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`}
        >
          {account.warmupEnabled
            ? `Sending ${account.dailyInteractions} warmup emails per day — reputation building`
            : "Warmup paused — reputation may decline over time"}
        </span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WarmupPage() {
  const [accounts, setAccounts] = useState<WarmupAccount[]>(INITIAL_ACCOUNTS);

  function toggleWarmup(id: string) {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, warmupEnabled: !a.warmupEnabled } : a,
      ),
    );
  }

  const avgReputation = Math.round(
    accounts.reduce((s, a) => s + a.reputationScore, 0) / accounts.length,
  );
  const activeCount = accounts.filter((a) => a.warmupEnabled).length;

  return (
    <div className="flex flex-col gap-6" data-ocid="warmup.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Infrastructure
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Email Warmup
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="font-mono text-foreground">{activeCount}</span> of{" "}
            <span className="font-mono text-foreground">{accounts.length}</span>{" "}
            accounts warming
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          data-ocid="warmup.start_all_button"
        >
          <FlameKindling className="size-3.5" />
          Start All Warmups
        </Button>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-3 gap-3" data-ocid="warmup.overview_stats">
        {[
          {
            label: "Avg. Reputation",
            value: `${avgReputation}/100`,
            color: reputationColor(avgReputation),
          },
          {
            label: "Active Warmups",
            value: String(activeCount),
            color: "text-primary",
          },
          {
            label: "Total Daily Interactions",
            value: accounts
              .filter((a) => a.warmupEnabled)
              .reduce((s, a) => s + a.dailyInteractions, 0)
              .toString(),
            color: "text-foreground",
          },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
              {stat.label}
            </p>
            <p className={`font-mono text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Account cards */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        data-ocid="warmup.accounts_list"
      >
        {accounts.map((account, idx) => (
          <WarmupCard
            key={account.id}
            account={account}
            idx={idx}
            onToggle={toggleWarmup}
          />
        ))}
      </div>

      {/* Tips panel */}
      <div
        className="glass-card rounded-xl p-5 border-l-2 border-l-primary"
        data-ocid="warmup.tips_panel"
      >
        <p className="text-xs font-semibold text-foreground mb-3">
          Warmup Best Practices
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              tip: "Start slow",
              detail:
                "Begin with 10–20 emails/day and ramp up over 4–6 weeks for best results.",
            },
            {
              tip: "Maintain consistency",
              detail:
                "Send warmup emails every day, even on weekends, to build a reliable sending pattern.",
            },
            {
              tip: "Monitor reputation",
              detail:
                "Keep your reputation score above 80 before launching high-volume campaigns.",
            },
          ].map((item) => (
            <div key={item.tip} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-primary">
                {item.tip}
              </span>
              <span className="text-[11px] text-muted-foreground leading-relaxed">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
