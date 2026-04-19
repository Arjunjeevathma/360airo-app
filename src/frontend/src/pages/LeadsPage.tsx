import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, Plus, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  lastActivity: string;
  status: "Active" | "Contacted" | "Qualified" | "Lost";
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_LEADS: Lead[] = [
  {
    id: "l1",
    name: "Sarah Chen",
    company: "Rippling",
    email: "s.chen@rippling.com",
    source: "LinkedIn",
    score: 94,
    lastActivity: "2h ago",
    status: "Qualified",
  },
  {
    id: "l2",
    name: "Marcus Webb",
    company: "Brex Inc.",
    email: "m.webb@brex.com",
    source: "Website",
    score: 87,
    lastActivity: "5h ago",
    status: "Active",
  },
  {
    id: "l3",
    name: "Priya Nair",
    company: "Lattice HQ",
    email: "p.nair@lattice.com",
    source: "Referral",
    score: 78,
    lastActivity: "1d ago",
    status: "Contacted",
  },
  {
    id: "l4",
    name: "James Okafor",
    company: "Gusto Payroll",
    email: "j.okafor@gusto.com",
    source: "Cold Email",
    score: 65,
    lastActivity: "2d ago",
    status: "Active",
  },
  {
    id: "l5",
    name: "Elena Vasquez",
    company: "Deel Global",
    email: "e.vasquez@deel.com",
    source: "LinkedIn",
    score: 91,
    lastActivity: "3h ago",
    status: "Qualified",
  },
  {
    id: "l6",
    name: "Tom Huang",
    company: "Ramp Finance",
    email: "t.huang@ramp.com",
    source: "Website",
    score: 43,
    lastActivity: "4d ago",
    status: "Lost",
  },
  {
    id: "l7",
    name: "Aria Patel",
    company: "Clerk Dev",
    email: "a.patel@clerk.dev",
    source: "Event",
    score: 72,
    lastActivity: "1d ago",
    status: "Contacted",
  },
  {
    id: "l8",
    name: "Noah Bernstein",
    company: "Airplane.dev",
    email: "n.b@airplane.dev",
    source: "Outbound",
    score: 58,
    lastActivity: "3d ago",
    status: "Active",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function ScoreBadge({ score }: { score: number }) {
  const cls =
    score >= 80
      ? "text-accent border-accent/30 bg-accent/10"
      : score >= 60
        ? "text-chart-4 border-chart-4/30 bg-chart-4/10"
        : "text-muted-foreground border-border bg-muted/30";
  return (
    <span
      className={`font-mono text-xs font-semibold px-1.5 py-0.5 rounded border ${cls}`}
    >
      {score}
    </span>
  );
}

function StatusBadge({ status }: { status: Lead["status"] }) {
  const cls: Record<Lead["status"], string> = {
    Active: "bg-primary/10 text-primary border-primary/20",
    Contacted: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    Qualified: "bg-accent/10 text-accent border-accent/20",
    Lost: "bg-destructive/10 text-destructive border-destructive/20",
  };
  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border uppercase tracking-wide ${cls[status]}`}
    >
      {status}
    </span>
  );
}

const SKELETON_COLS = [32, 140, 110, 160, 60, 40, 70, 70] as const;

function SkeletonRow({ idx }: { idx: number }) {
  return (
    <tr
      className="border-b border-white/5"
      data-ocid={`leads.skeleton_row.${idx}`}
    >
      {SKELETON_COLS.map((w) => (
        <td key={w} className="px-4 py-3">
          <Skeleton className="h-3.5 rounded" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LeadsPage() {
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === MOCK_LEADS.length) setSelected(new Set());
    else setSelected(new Set(MOCK_LEADS.map((l) => l.id)));
  }

  const filtered = MOCK_LEADS.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-5" data-ocid="leads.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Leads
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Email Lists
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="font-mono text-foreground">
              {MOCK_LEADS.length}
            </span>{" "}
            leads in database
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs"
            data-ocid="leads.import_csv_button"
          >
            <Download className="size-3.5" />
            Import CSV
          </Button>
          <Button
            size="sm"
            className="gap-1.5 text-xs"
            data-ocid="leads.add_lead_button"
          >
            <Plus className="size-3.5" />
            Add Lead
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-white/8 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search leads…"
              className="pl-8 h-8 text-xs bg-muted/20 border-white/8 focus-visible:ring-primary/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="leads.search_input"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs h-8"
            data-ocid="leads.filter_button"
          >
            <SlidersHorizontal className="size-3.5" />
            Filters
          </Button>
          <button
            type="button"
            onClick={() => setLoading((l) => !l)}
            className="text-xs text-muted-foreground hover:text-foreground transition-smooth px-2 py-1 rounded bg-muted/20 border border-white/8"
            data-ocid="leads.skeleton_toggle"
          >
            {loading ? "Show Data" : "Show Skeleton"}
          </button>
          {selected.size > 0 && (
            <Badge
              variant="outline"
              className="text-primary border-primary/30 bg-primary/10 text-xs font-mono"
            >
              {selected.size} selected
            </Badge>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/8 bg-muted/10">
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={
                      selected.size === MOCK_LEADS.length &&
                      MOCK_LEADS.length > 0
                    }
                    onCheckedChange={toggleAll}
                    data-ocid="leads.select_all_checkbox"
                    aria-label="Select all leads"
                  />
                </th>
                {[
                  "Name",
                  "Company",
                  "Email",
                  "Source",
                  "Score",
                  "Last Activity",
                  "Status",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-left text-[10px] font-medium text-muted-foreground uppercase tracking-widest whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? ([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => (
                    <SkeletonRow key={n} idx={n} />
                  ))
                : filtered.map((lead, idx) => (
                    <tr
                      key={lead.id}
                      className="border-b border-white/5 last:border-0 hover:bg-muted/10 transition-smooth cursor-pointer"
                      data-ocid={`leads.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3">
                        <Checkbox
                          checked={selected.has(lead.id)}
                          onCheckedChange={() => toggleSelect(lead.id)}
                          data-ocid={`leads.checkbox.${idx + 1}`}
                          aria-label={`Select ${lead.name}`}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                            <span className="text-primary text-[9px] font-bold font-mono">
                              {lead.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <span className="font-medium text-foreground whitespace-nowrap">
                            {lead.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {lead.company}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground font-mono text-[10px]">
                        {lead.email}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded bg-muted/30 border border-white/8 text-muted-foreground text-[10px]">
                          {lead.source}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <ScoreBadge score={lead.score} />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground font-mono">
                        {lead.lastActivity}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={lead.status} />
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-white/8 flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground font-mono">
            Showing {filtered.length} of {MOCK_LEADS.length} leads
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="text-[10px] text-muted-foreground hover:text-foreground px-2 py-1 rounded transition-smooth"
              data-ocid="leads.pagination_prev"
            >
              ← Prev
            </button>
            <span className="text-[10px] font-mono text-foreground px-2 py-1 rounded bg-primary/10 border border-primary/20">
              1
            </span>
            <button
              type="button"
              className="text-[10px] text-muted-foreground hover:text-foreground px-2 py-1 rounded transition-smooth"
              data-ocid="leads.pagination_next"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
