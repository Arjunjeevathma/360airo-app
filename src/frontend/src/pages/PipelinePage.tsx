import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, ChevronRight, Plus, User } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Deal {
  id: string;
  company: string;
  contact: string;
  value: number;
  stage: string;
  probability: number;
  avatar: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PIPELINE_COLUMNS: {
  id: string;
  label: string;
  color: string;
  deals: Deal[];
}[] = [
  {
    id: "prospecting",
    label: "Prospecting",
    color: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    deals: [
      {
        id: "p1",
        company: "Vercel Inc.",
        contact: "Guillermo Rauch",
        value: 24000,
        stage: "Cold Outreach",
        probability: 15,
        avatar: "VR",
      },
      {
        id: "p2",
        company: "Stripe",
        contact: "Patrick Collison",
        value: 58000,
        stage: "Initial Contact",
        probability: 10,
        avatar: "PC",
      },
      {
        id: "p3",
        company: "Figma Corp.",
        contact: "Dylan Field",
        value: 18500,
        stage: "Research Phase",
        probability: 12,
        avatar: "DF",
      },
    ],
  },
  {
    id: "qualified",
    label: "Qualified",
    color: "bg-primary/20 text-primary border-primary/30",
    deals: [
      {
        id: "q1",
        company: "Linear App",
        contact: "Karri Saarinen",
        value: 36000,
        stage: "Needs Analysis",
        probability: 30,
        avatar: "KS",
      },
      {
        id: "q2",
        company: "Notion Labs",
        contact: "Ivan Zhao",
        value: 72000,
        stage: "Budget Confirmed",
        probability: 35,
        avatar: "IZ",
      },
    ],
  },
  {
    id: "demo",
    label: "Demo Booked",
    color: "bg-chart-3/20 text-chart-3 border-chart-3/30",
    deals: [
      {
        id: "d1",
        company: "Loom Inc.",
        contact: "Shahed Khan",
        value: 45000,
        stage: "Demo Scheduled",
        probability: 55,
        avatar: "SK",
      },
      {
        id: "d2",
        company: "Miro B.V.",
        contact: "Andrey Khusid",
        value: 92000,
        stage: "Solution Review",
        probability: 60,
        avatar: "AK",
      },
    ],
  },
  {
    id: "proposal",
    label: "Proposal",
    color: "bg-chart-5/20 text-chart-5 border-chart-5/30",
    deals: [
      {
        id: "pr1",
        company: "Webflow Inc.",
        contact: "Vlad Magdalin",
        value: 115000,
        stage: "Proposal Sent",
        probability: 70,
        avatar: "VM",
      },
      {
        id: "pr2",
        company: "Retool Inc.",
        contact: "David Hsu",
        value: 67000,
        stage: "Negotiation",
        probability: 75,
        avatar: "DH",
      },
    ],
  },
  {
    id: "closed",
    label: "Closed Won",
    color: "bg-accent/20 text-accent border-accent/30",
    deals: [
      {
        id: "cw1",
        company: "Supabase",
        contact: "Paul Copplestone",
        value: 148000,
        stage: "Contract Signed",
        probability: 100,
        avatar: "PS",
      },
      {
        id: "cw2",
        company: "PlanetScale",
        contact: "Sam Lambert",
        value: 89500,
        stage: "Onboarding",
        probability: 100,
        avatar: "SL",
      },
      {
        id: "cw3",
        company: "Railway App",
        contact: "Jake Cooper",
        value: 31000,
        stage: "Live",
        probability: 100,
        avatar: "JC",
      },
    ],
  },
];

// ─── Deal Card ────────────────────────────────────────────────────────────────
function DealCard({
  deal,
  colIdx,
  dealIdx,
}: { deal: Deal; colIdx: number; dealIdx: number }) {
  return (
    <div
      className="glass-card rounded-lg p-3.5 cursor-pointer hover:border-white/15 transition-smooth group"
      data-ocid={`pipeline.deal_card.${colIdx + 1}.${dealIdx + 1}`}
    >
      <div className="flex items-start justify-between mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="size-7 rounded-md bg-primary/20 flex items-center justify-center shrink-0">
            <span className="text-primary text-[9px] font-mono font-bold">
              {deal.avatar}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate leading-tight">
              {deal.company}
            </p>
            <p className="text-[10px] text-muted-foreground truncate">
              {deal.contact}
            </p>
          </div>
        </div>
        <ChevronRight className="size-3 text-muted-foreground/40 group-hover:text-muted-foreground shrink-0 transition-smooth mt-0.5" />
      </div>

      <div className="flex items-center justify-between mt-2">
        <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
          ${deal.value.toLocaleString()}
        </span>
        <span className="text-[10px] text-muted-foreground font-mono">
          {deal.probability}%
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <Building2 className="size-2.5 text-muted-foreground/50 shrink-0" />
        <span className="text-[10px] text-muted-foreground truncate">
          {deal.stage}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-2.5 h-0.5 rounded-full bg-muted/40 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${deal.probability}%` }}
        />
      </div>
    </div>
  );
}

// ─── Column total ─────────────────────────────────────────────────────────────
function columnTotal(deals: Deal[]) {
  return deals.reduce((s, d) => s + d.value, 0);
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PipelinePage() {
  const totalPipelineValue = PIPELINE_COLUMNS.flatMap((c) => c.deals).reduce(
    (s, d) => s + d.value,
    0,
  );

  return (
    <div className="flex flex-col gap-5" data-ocid="pipeline.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Leads
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Pipeline
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Total value:{" "}
            <span className="font-mono text-foreground font-semibold">
              ${totalPipelineValue.toLocaleString()}
            </span>
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          data-ocid="pipeline.add_deal_button"
        >
          <Plus className="size-3.5" />
          Add Deal
        </Button>
      </div>

      {/* Kanban Board */}
      <div
        className="flex gap-3 overflow-x-auto pb-2"
        data-ocid="pipeline.board"
      >
        {PIPELINE_COLUMNS.map((col, colIdx) => (
          <div
            key={col.id}
            className="glass-card rounded-xl flex flex-col shrink-0 w-[240px]"
            data-ocid={`pipeline.column.${colIdx + 1}`}
          >
            {/* Column Header */}
            <div className="px-3.5 pt-3.5 pb-3 border-b border-white/8 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-semibold text-foreground truncate">
                  {col.label}
                </span>
                <span
                  className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${col.color}`}
                >
                  {col.deals.length}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="size-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
                  data-ocid={`pipeline.add_deal_column_button.${colIdx + 1}`}
                  aria-label={`Add deal to ${col.label}`}
                >
                  <Plus className="size-3" />
                </button>
              </div>
            </div>

            {/* Column value */}
            <div className="px-3.5 py-2 border-b border-white/5">
              <span className="font-mono text-[10px] text-muted-foreground">
                ${columnTotal(col.deals).toLocaleString()}
              </span>
            </div>

            {/* Deals */}
            <div className="flex flex-col gap-2 p-2.5 flex-1">
              {col.deals.map((deal, dealIdx) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  colIdx={colIdx}
                  dealIdx={dealIdx}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Summary strip */}
      <div
        className="glass-card rounded-xl p-4 flex items-center gap-6 flex-wrap"
        data-ocid="pipeline.summary_strip"
      >
        {PIPELINE_COLUMNS.map((col) => (
          <div key={col.id} className="flex flex-col gap-0.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
              {col.label}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-sm font-semibold text-foreground">
                ${columnTotal(col.deals).toLocaleString()}
              </span>
              <Badge
                variant="outline"
                className={`text-[9px] px-1 py-0 border ${col.color}`}
              >
                {col.deals.length}
              </Badge>
            </div>
          </div>
        ))}
        <div className="ml-auto flex flex-col gap-0.5">
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
            Total Pipeline
          </span>
          <span className="font-mono text-sm font-bold text-primary">
            ${totalPipelineValue.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
