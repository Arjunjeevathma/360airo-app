import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCampaigns } from "@/hooks/useCampaigns";
import type { Campaign, CampaignStatus, ChannelType } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Workflow,
} from "lucide-react";
import { useState } from "react";

// ─── Status config ─────────────────────────────────────────────────────────────

interface StatusConfig {
  label: string;
  dotClass: string;
  badgeClass: string;
}

const STATUS_CONFIG: Record<CampaignStatus, StatusConfig> = {
  Running: {
    label: "Running",
    dotClass: "bg-[oklch(0.62_0.18_150)] pulse-live",
    badgeClass: "text-[oklch(0.72_0.18_150)] border-[oklch(0.62_0.18_150/0.3)]",
  },
  Paused: {
    label: "Paused",
    dotClass: "bg-[oklch(0.75_0.18_80)]",
    badgeClass: "text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80/0.3)]",
  },
  Completed: {
    label: "Completed",
    dotClass: "bg-muted-foreground/40",
    badgeClass: "text-muted-foreground border-border",
  },
  Draft: {
    label: "Draft",
    dotClass: "bg-muted-foreground/25",
    badgeClass: "text-muted-foreground/60 border-border",
  },
};

const FILTER_OPTIONS: { label: string; value: CampaignStatus | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Running", value: "Running" },
  { label: "Paused", value: "Paused" },
  { label: "Draft", value: "Draft" },
  { label: "Completed", value: "Completed" },
];

const CHANNEL_TYPES: ChannelType[] = ["Email", "LinkedIn", "SMS", "Cold Call"];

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

function StatusCell({ status }: { status: CampaignStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <td className="px-4 py-2">
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span className={`size-1.5 rounded-full shrink-0 ${cfg.dotClass}`} />
        <span className={`text-xs font-medium ${cfg.badgeClass.split(" ")[0]}`}>
          {cfg.label}
        </span>
      </span>
    </td>
  );
}

function OpenRateCell({
  openCount,
  sendCount,
}: {
  openCount: number;
  sendCount: number;
}) {
  if (sendCount === 0) {
    return (
      <td className="px-4 py-2 text-right">
        <span className="font-mono text-xs text-muted-foreground/50">—</span>
      </td>
    );
  }
  const pct = (openCount / sendCount) * 100;
  const display = `${pct.toFixed(1)}%`;
  const isGood = pct >= 30;
  const barColor = isGood ? "bg-[oklch(0.62_0.18_150)]" : "bg-primary";

  return (
    <td className="px-4 py-2 text-right min-w-[80px]">
      <span className="font-mono text-xs tabular-nums text-foreground/80">
        {display}
      </span>
      <div className="mt-1 h-[2px] bg-white/5 rounded-full overflow-hidden w-full">
        <div
          className={`h-full rounded-full ${barColor} transition-smooth`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
    </td>
  );
}

function MonoCell({ value }: { value: string }) {
  return (
    <td className="px-4 py-2 text-right font-mono text-xs tabular-nums text-foreground/80 whitespace-nowrap">
      {value}
    </td>
  );
}

function SkeletonRow({ index }: { index: number }) {
  return (
    <tr
      className="border-b border-white/5"
      data-ocid={`campaigns.item.${index}`}
    >
      {(
        [
          ["status", 80],
          ["name", 180],
          ["channel", 100],
          ["sent", 60],
          ["open", 80],
          ["reply", 60],
          ["ctr", 60],
        ] as [string, number][]
      ).map(([col, w]) => (
        <td key={col} className="px-4 py-3">
          <div
            className="skeleton-loader rounded"
            style={{ height: "12px", width: `${w}px` }}
          />
        </td>
      ))}
      <td className="px-4 py-3 w-20" />
    </tr>
  );
}

function CampaignRow({
  campaign,
  index,
}: {
  campaign: Campaign;
  index: number;
}) {
  const replyRate =
    campaign.sendCount > 0
      ? `${((campaign.replyCount / campaign.sendCount) * 100).toFixed(1)}%`
      : "—";
  const ctr =
    campaign.sendCount > 0
      ? `${((campaign.clickCount / campaign.sendCount) * 100).toFixed(1)}%`
      : "—";

  return (
    <tr
      className="border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer group"
      data-ocid={`campaigns.item.${index}`}
    >
      {/* Status */}
      <StatusCell status={campaign.status} />

      {/* Name */}
      <td className="px-4 py-2 min-w-0">
        <Link
          to="/campaigns/$id"
          params={{ id: campaign.id }}
          className="font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate block max-w-[240px]"
          data-ocid={`campaigns.link.${index}`}
        >
          {campaign.name}
        </Link>
      </td>

      {/* Channel */}
      <td className="px-4 py-2">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
          <ChannelIcon channel={campaign.channelType} />
          <span className="hidden sm:inline">{campaign.channelType}</span>
        </span>
      </td>

      {/* Sent */}
      <MonoCell value={campaign.sendCount.toLocaleString()} />

      {/* Open Rate + bar */}
      <OpenRateCell
        openCount={campaign.openCount}
        sendCount={campaign.sendCount}
      />

      {/* Reply Rate */}
      <MonoCell value={replyRate} />

      {/* CTR */}
      <MonoCell value={ctr} />

      {/* Actions */}
      <td className="px-4 py-2 text-right w-20">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="opacity-0 group-hover:opacity-100 transition-opacity text-xs h-6 px-2"
          data-ocid={`campaigns.detail_button.${index}`}
        >
          <Link to="/campaigns/$id" params={{ id: campaign.id }}>
            View →
          </Link>
        </Button>
      </td>
    </tr>
  );
}

// ─── New Campaign Modal ────────────────────────────────────────────────────────

function NewCampaignModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<ChannelType | "">("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onClose();
    setName("");
    setChannel("");
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-md glass-card border-0"
        data-ocid="campaigns.new_campaign_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            New Campaign
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="campaign-name" className="text-xs font-medium">
              Campaign Name
            </Label>
            <Input
              id="campaign-name"
              placeholder="e.g. Q4 Outreach — SaaS Founders"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-9 text-sm"
              data-ocid="campaigns.new_campaign_name_input"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="channel-type" className="text-xs font-medium">
              Channel
            </Label>
            <Select
              value={channel}
              onValueChange={(v) => setChannel(v as ChannelType)}
              required
            >
              <SelectTrigger
                id="channel-type"
                className="h-9 text-sm"
                data-ocid="campaigns.new_campaign_channel_select"
              >
                <SelectValue placeholder="Select a channel…" />
              </SelectTrigger>
              <SelectContent>
                {CHANNEL_TYPES.map((ch) => (
                  <SelectItem key={ch} value={ch}>
                    <span className="flex items-center gap-2">
                      <ChannelIcon channel={ch} />
                      {ch}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              data-ocid="campaigns.new_campaign_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={!name || !channel}
              data-ocid="campaigns.new_campaign_submit_button"
            >
              Create Campaign
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function CampaignsPage() {
  const { data: campaigns, isLoading } = useCampaigns();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "All">(
    "All",
  );
  const [modalOpen, setModalOpen] = useState(false);

  const all = campaigns ?? [];

  const filtered = all.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function getCount(value: CampaignStatus | "All") {
    if (value === "All") return all.length;
    return all.filter((c) => c.status === value).length;
  }

  return (
    <>
      <div className="flex flex-col gap-5" data-ocid="campaigns.page">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-display font-semibold text-foreground tracking-tight">
              Campaigns
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5 font-mono">
              {all.length} total
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-8 text-xs gap-1.5 border-white/10 hover:border-primary/40 hover:text-primary"
              data-ocid="campaigns.go_to_builder_button"
            >
              <Link to="/campaigns/builder">
                <Workflow className="size-3.5" />
                Builder
              </Link>
            </Button>
            <Button
              size="sm"
              onClick={() => setModalOpen(true)}
              className="h-8 text-xs gap-1.5 bg-primary hover:bg-primary/90"
              data-ocid="campaigns.new_campaign_button"
            >
              <Plus className="size-3.5" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* Search + filter bar */}
        <div className="glass-card rounded-xl px-4 py-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 min-w-0 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search campaigns…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-7 h-7 text-xs bg-white/5 border-white/8 focus-visible:border-primary/40"
              data-ocid="campaigns.search_input"
            />
          </div>
          <div
            className="flex items-center gap-0.5"
            data-ocid="campaigns.filter"
          >
            {FILTER_OPTIONS.map((f) => {
              const count = getCount(f.value);
              const isActive = statusFilter === f.value;
              return (
                <button
                  type="button"
                  key={f.value}
                  onClick={() => setStatusFilter(f.value)}
                  data-ocid="campaigns.filter.tab"
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {f.label}
                  <span className="font-mono text-[10px] tabular-nums opacity-60">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div
          className="glass-card rounded-xl overflow-hidden"
          data-ocid="campaigns.list"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/8 bg-white/[0.02]">
                  <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                    Status
                  </th>
                  <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    Campaign
                  </th>
                  <th className="text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    Channel
                  </th>
                  <th className="text-right px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    Sent
                  </th>
                  <th className="text-right px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    Open Rate
                  </th>
                  <th className="text-right px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    Reply Rate
                  </th>
                  <th className="text-right px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                    CTR
                  </th>
                  <th className="px-4 py-2.5 w-20" />
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
                    <SkeletonRow key={i} index={i} />
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-16 text-center">
                      <div
                        className="flex flex-col items-center gap-3"
                        data-ocid="campaigns.empty_state"
                      >
                        <div className="size-10 rounded-full bg-white/5 flex items-center justify-center">
                          <Mail className="size-4 text-muted-foreground/50" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {search ? "No campaigns found" : "No campaigns yet"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {search
                              ? "Try a different search term or filter"
                              : "Create your first campaign to start reaching prospects"}
                          </p>
                        </div>
                        {!search && (
                          <Button
                            size="sm"
                            onClick={() => setModalOpen(true)}
                            data-ocid="campaigns.create_first_button"
                          >
                            <Plus className="size-3.5" />
                            Create Campaign
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((campaign, idx) => (
                    <CampaignRow
                      key={campaign.id}
                      campaign={campaign}
                      index={idx + 1}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <NewCampaignModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
