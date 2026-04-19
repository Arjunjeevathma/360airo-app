import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCampaign } from "@/hooks/useCampaigns";
import type { CampaignStatus, ChannelType } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Circle,
  Linkedin,
  Mail,
  MessageSquare,
  MousePointer,
  Pause,
  Phone,
  Play,
  Reply,
  Send,
} from "lucide-react";
import { useState } from "react";

// ─── Status config ─────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  CampaignStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  Running: {
    label: "Running",
    dotClass: "bg-[oklch(0.62_0.18_150)] pulse-live",
    badgeClass:
      "bg-[oklch(0.25_0.08_150/0.3)] text-[oklch(0.72_0.18_150)] border-[oklch(0.62_0.18_150/0.3)]",
  },
  Paused: {
    label: "Paused",
    dotClass: "bg-[oklch(0.75_0.18_80)]",
    badgeClass:
      "bg-[oklch(0.25_0.08_80/0.3)] text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80/0.3)]",
  },
  Completed: {
    label: "Completed",
    dotClass: "bg-muted-foreground/40",
    badgeClass: "bg-muted/40 text-muted-foreground border-border",
  },
  Draft: {
    label: "Draft",
    dotClass: "bg-muted-foreground/25",
    badgeClass: "bg-muted/20 text-muted-foreground/60 border-border",
  },
};

// ─── Mock activity data ────────────────────────────────────────────────────────

interface ActivityRow {
  id: string;
  contact: string;
  company: string;
  action: string;
  detail: string;
  time: string;
  type: "sent" | "opened" | "replied" | "clicked" | "booked";
}

const MOCK_ACTIVITY: ActivityRow[] = [
  {
    id: "a1",
    contact: "Sarah Chen",
    company: "Vercel",
    action: "Replied",
    detail: "Interested in a demo next week",
    time: "2m ago",
    type: "replied",
  },
  {
    id: "a2",
    contact: "Marcus Rivera",
    company: "Stripe",
    action: "Clicked",
    detail: "Opened pricing page link",
    time: "14m ago",
    type: "clicked",
  },
  {
    id: "a3",
    contact: "Priya Nair",
    company: "Linear",
    action: "Opened",
    detail: "Opened email sequence step 2",
    time: "32m ago",
    type: "opened",
  },
  {
    id: "a4",
    contact: "Tom Hagger",
    company: "Notion",
    action: "Sent",
    detail: "Initial outreach delivered",
    time: "1h ago",
    type: "sent",
  },
  {
    id: "a5",
    contact: "Elena Vasquez",
    company: "Figma",
    action: "Booked",
    detail: "Scheduled discovery call",
    time: "2h ago",
    type: "booked",
  },
  {
    id: "a6",
    contact: "James Park",
    company: "Retool",
    action: "Replied",
    detail: "Asked about enterprise pricing",
    time: "3h ago",
    type: "replied",
  },
];

const ACTIVITY_ICON: Record<ActivityRow["type"], React.ReactNode> = {
  sent: <Send className="size-3 text-muted-foreground" />,
  opened: <Mail className="size-3 text-primary" />,
  replied: <Reply className="size-3 text-[oklch(0.62_0.18_150)]" />,
  clicked: <MousePointer className="size-3 text-[oklch(0.75_0.18_80)]" />,
  booked: <CheckCircle2 className="size-3 text-primary" />,
};

const ACTIVITY_BADGE: Record<
  ActivityRow["type"],
  { label: string; className: string }
> = {
  sent: {
    label: "Sent",
    className: "text-muted-foreground border-border bg-transparent",
  },
  opened: {
    label: "Opened",
    className: "text-primary border-primary/30 bg-primary/10",
  },
  replied: {
    label: "Replied",
    className:
      "text-[oklch(0.72_0.18_150)] border-[oklch(0.62_0.18_150/0.3)] bg-[oklch(0.25_0.08_150/0.25)]",
  },
  clicked: {
    label: "Clicked",
    className:
      "text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80/0.3)] bg-[oklch(0.25_0.08_80/0.25)]",
  },
  booked: {
    label: "Booked",
    className: "text-primary border-primary/30 bg-primary/10",
  },
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function ChannelIcon({
  channel,
  className = "size-3.5",
}: {
  channel: ChannelType;
  className?: string;
}) {
  if (channel === "Email") return <Mail className={className} />;
  if (channel === "LinkedIn") return <Linkedin className={className} />;
  if (channel === "SMS") return <MessageSquare className={className} />;
  if (channel === "Cold Call") return <Phone className={className} />;
  return null;
}

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  variant = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  variant?: "default" | "accent";
}) {
  return (
    <div
      className={`glass-card rounded-xl p-4 flex flex-col gap-3 border-l-2 ${variant === "accent" ? "border-l-[oklch(0.62_0.18_150)]" : "border-l-primary"}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <div className="size-7 rounded-lg bg-white/5 flex items-center justify-center">
          <Icon className="size-3.5 text-muted-foreground" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-mono font-bold text-foreground tabular-nums">
          {value}
        </p>
        {sub && (
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div
      className="flex flex-col gap-5"
      data-ocid="campaign_detail.loading_state"
    >
      <div className="flex flex-col gap-2">
        <div className="skeleton-loader rounded h-3 w-32" />
        <div className="skeleton-loader rounded-lg h-8 w-64" />
        <div className="skeleton-loader rounded h-3 w-40" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {["m1", "m2", "m3", "m4"].map((k) => (
          <div key={k} className="skeleton-loader rounded-xl h-28" />
        ))}
      </div>
      <div className="skeleton-loader rounded-xl h-64" />
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function CampaignDetailPage() {
  const { id } = useParams({ from: "/app/campaigns/$id" });
  const campaign = useCampaign(id);
  const [localStatus, setLocalStatus] = useState<CampaignStatus | null>(null);

  const effectiveStatus = localStatus ?? campaign?.status ?? "Draft";

  if (campaign === undefined) return <DetailSkeleton />;

  if (!campaign) {
    return (
      <div
        className="flex flex-col items-center justify-center py-32 gap-4"
        data-ocid="campaign_detail.not_found"
      >
        <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center">
          <Mail className="size-6 text-muted-foreground/50" />
        </div>
        <div className="text-center">
          <p className="font-medium text-foreground">Campaign not found</p>
          <p className="text-sm text-muted-foreground mt-1">
            This campaign may have been deleted or the link is invalid.
          </p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link to="/campaigns" data-ocid="campaign_detail.back_button">
            <ArrowLeft className="size-3.5" />
            Back to Campaigns
          </Link>
        </Button>
      </div>
    );
  }

  const openRate =
    campaign.sendCount > 0
      ? `${((campaign.openCount / campaign.sendCount) * 100).toFixed(1)}%`
      : "—";
  const replyRate =
    campaign.sendCount > 0
      ? `${((campaign.replyCount / campaign.sendCount) * 100).toFixed(1)}%`
      : "—";
  const clickRate =
    campaign.sendCount > 0
      ? `${((campaign.clickCount / campaign.sendCount) * 100).toFixed(1)}%`
      : "—";
  const bookingRate =
    campaign.sendCount > 0
      ? `${((campaign.bookingCount / campaign.sendCount) * 100).toFixed(2)}% rate`
      : null;

  const statusCfg = STATUS_CONFIG[effectiveStatus];
  const canToggle =
    effectiveStatus === "Running" || effectiveStatus === "Paused";

  function toggleStatus() {
    if (!campaign) return;
    const next: CampaignStatus =
      effectiveStatus === "Running" ? "Paused" : "Running";
    setLocalStatus(next);
  }

  return (
    <div className="flex flex-col gap-5" data-ocid="campaign_detail.page">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
        aria-label="Breadcrumb"
        data-ocid="campaign_detail.breadcrumb"
      >
        <Link
          to="/campaigns"
          className="hover:text-foreground transition-colors"
          data-ocid="campaign_detail.breadcrumb_campaigns_link"
        >
          Campaigns
        </Link>
        <ChevronRight className="size-3 opacity-50" />
        <span className="text-foreground font-medium truncate max-w-[200px]">
          {campaign.name}
        </span>
      </nav>

      {/* Campaign header */}
      <div className="glass-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl font-display font-bold text-foreground tracking-tight">
              {campaign.name}
            </h1>
            <Badge
              variant="outline"
              className={`flex items-center gap-1.5 text-xs ${statusCfg.badgeClass}`}
              data-ocid="campaign_detail.status_badge"
            >
              <span className={`size-1.5 rounded-full ${statusCfg.dotClass}`} />
              {statusCfg.label}
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
            <span className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded">
              <ChannelIcon channel={campaign.channelType} />
              {campaign.channelType}
            </span>
            <Separator orientation="vertical" className="h-3 bg-white/10" />
            <span className="flex items-center gap-1.5 font-mono">
              <CalendarDays className="size-3 opacity-60" />
              {new Date(campaign.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {bookingRate && (
              <>
                <Separator orientation="vertical" className="h-3 bg-white/10" />
                <span className="font-mono text-[oklch(0.72_0.18_150)]">
                  {campaign.bookingCount} meeting
                  {campaign.bookingCount !== 1 ? "s" : ""} booked
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs border-white/10"
            onClick={() => window.history.back()}
            data-ocid="campaign_detail.back_campaigns_button"
          >
            <ArrowLeft className="size-3.5" />
            Back
          </Button>
          {canToggle && (
            <Button
              size="sm"
              className="h-8 text-xs"
              variant={effectiveStatus === "Running" ? "outline" : "default"}
              onClick={toggleStatus}
              data-ocid="campaign_detail.pause_resume_button"
            >
              {effectiveStatus === "Running" ? (
                <>
                  <Pause className="size-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="size-3.5" />
                  Resume
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        data-ocid="campaign_detail.metrics"
      >
        <StatCard
          label="Total Sent"
          value={campaign.sendCount.toLocaleString()}
          sub="Recipients reached"
          icon={Send}
        />
        <StatCard
          label="Open Rate"
          value={openRate}
          sub={`${campaign.openCount.toLocaleString()} opens`}
          icon={Mail}
        />
        <StatCard
          label="Reply Rate"
          value={replyRate}
          sub={`${campaign.replyCount.toLocaleString()} replies`}
          icon={BarChart3}
          variant="accent"
        />
        <StatCard
          label="CTR"
          value={clickRate}
          sub={`${campaign.clickCount.toLocaleString()} clicks`}
          icon={MousePointer}
          variant="accent"
        />
      </div>

      {/* Recent activity table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-white/8 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Recent Activity
          </h2>
          <span className="text-xs text-muted-foreground font-mono">
            Last 24 hours
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="text-left px-5 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  Contact
                </th>
                <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  Company
                </th>
                <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  Event
                </th>
                <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  Detail
                </th>
                <th className="text-right px-5 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ACTIVITY.map((row, idx) => {
                const badge = ACTIVITY_BADGE[row.type];
                return (
                  <tr
                    key={row.id}
                    className="border-b border-white/5 hover:bg-white/[0.03] transition-colors"
                    data-ocid={`campaign_detail.activity.item.${idx + 1}`}
                  >
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="size-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                          <span className="text-[9px] font-semibold text-primary">
                            {row.contact
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-foreground whitespace-nowrap">
                          {row.contact}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-muted-foreground">
                        {row.company}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <Badge
                        variant="outline"
                        className={`flex items-center gap-1.5 w-fit text-[10px] py-0.5 ${badge.className}`}
                      >
                        {ACTIVITY_ICON[row.type]}
                        {badge.label}
                      </Badge>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-muted-foreground max-w-[200px] truncate block">
                        {row.detail}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-right">
                      <span className="font-mono text-[10px] text-muted-foreground tabular-nums whitespace-nowrap">
                        {row.time}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Showing {MOCK_ACTIVITY.length} recent events
          </span>
          <button
            type="button"
            className="text-xs text-primary hover:text-primary/80 transition-colors font-medium"
            data-ocid="campaign_detail.view_all_activity_button"
          >
            View all activity →
          </button>
        </div>
      </div>

      {/* Booking summary */}
      {campaign.bookingCount > 0 && (
        <div
          className="glass-card rounded-xl p-5 flex items-center justify-between border-l-2 border-l-primary"
          data-ocid="campaign_detail.bookings_card"
        >
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Circle className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                Meeting Bookings
              </p>
              <p className="text-3xl font-mono font-bold text-foreground tabular-nums">
                {campaign.bookingCount}
              </p>
            </div>
          </div>
          {bookingRate && (
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Conversion</p>
              <p className="text-lg font-mono font-semibold text-foreground mt-0.5 tabular-nums">
                {bookingRate}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
