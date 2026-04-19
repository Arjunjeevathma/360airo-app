import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Building2,
  ExternalLink,
  Search,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface EnrichResult {
  id: string;
  name: string;
  domain: string;
  industry: string;
  employees: string;
  hq: string;
  techStack: string[];
  score: number;
  avatarLetters: string;
  avatarColor: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_RESULTS: EnrichResult[] = [
  {
    id: "e1",
    name: "Vercel Inc.",
    domain: "vercel.com",
    industry: "Cloud Infrastructure",
    employees: "500–1,000",
    hq: "San Francisco, CA",
    techStack: ["Next.js", "React", "Postgres", "Redis", "Terraform"],
    score: 96,
    avatarLetters: "VC",
    avatarColor: "bg-primary/20 text-primary",
  },
  {
    id: "e2",
    name: "Linear App",
    domain: "linear.app",
    industry: "Developer Tools",
    employees: "50–200",
    hq: "San Francisco, CA",
    techStack: ["TypeScript", "GraphQL", "Electron", "Postgres", "AWS"],
    score: 89,
    avatarLetters: "LA",
    avatarColor: "bg-chart-4/20 text-chart-4",
  },
  {
    id: "e3",
    name: "Retool Inc.",
    domain: "retool.com",
    industry: "Low-Code Platform",
    employees: "200–500",
    hq: "San Francisco, CA",
    techStack: ["React", "Node.js", "Postgres", "Docker", "GCP"],
    score: 82,
    avatarLetters: "RT",
    avatarColor: "bg-accent/20 text-accent",
  },
];

// ─── Stat chip ────────────────────────────────────────────────────────────────
function StatChip({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted/20 border border-white/8">
      <Icon className="size-3 text-muted-foreground shrink-0" />
      <span className="text-[10px] text-muted-foreground">{label}:</span>
      <span className="text-[10px] font-medium text-foreground">{value}</span>
    </div>
  );
}

// ─── Result Card ──────────────────────────────────────────────────────────────
function EnrichCard({ result, idx }: { result: EnrichResult; idx: number }) {
  return (
    <div
      className="glass-card rounded-xl p-5 flex flex-col gap-4"
      data-ocid={`enrichment.result_card.${idx + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${result.avatarColor} border border-white/8`}
          >
            <span className="font-mono text-xs font-bold">
              {result.avatarLetters}
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                {result.name}
              </h3>
              <button
                type="button"
                className="text-muted-foreground hover:text-primary transition-smooth"
                aria-label={`Visit ${result.domain}`}
              >
                <ExternalLink className="size-3" />
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">
              {result.domain}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span
            className={`font-mono text-sm font-bold ${result.score >= 90 ? "text-accent" : result.score >= 80 ? "text-primary" : "text-chart-4"}`}
          >
            {result.score}
          </span>
          <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
            fit score
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-2">
        <StatChip icon={Building2} label="Industry" value={result.industry} />
        <StatChip icon={Users} label="Employees" value={result.employees} />
        <StatChip icon={Zap} label="HQ" value={result.hq} />
      </div>

      {/* Tech stack */}
      <div>
        <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-2">
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-1.5">
          {result.techStack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="text-[10px] px-2 py-0.5 border-white/10 bg-muted/20 text-muted-foreground font-mono"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-white/8">
        <Button
          size="sm"
          className="gap-1.5 text-xs h-7 flex-1"
          data-ocid={`enrichment.enrich_button.${idx + 1}`}
        >
          <Sparkles className="size-3" />
          Enrich Leads
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="text-xs h-7 border-white/10"
          data-ocid={`enrichment.view_button.${idx + 1}`}
        >
          View Profile
        </Button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EnrichmentPage() {
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<EnrichResult[]>(MOCK_RESULTS);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearching(true);
    setTimeout(() => {
      setResults(MOCK_RESULTS);
      setSearching(false);
    }, 800);
  }

  return (
    <div className="flex flex-col gap-6" data-ocid="enrichment.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Leads
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Lead Enrichment
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Discover firmographic and technographic data
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          data-ocid="enrichment.enrich_all_button"
        >
          <Sparkles className="size-3.5" />
          Enrich All Leads
        </Button>
      </div>

      {/* Search bar */}
      <div
        className="glass-card rounded-xl p-5"
        data-ocid="enrichment.search_panel"
      >
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
          Company Lookup
        </p>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Find company data — e.g. 'Stripe', 'notion.so', 'Figma Inc.'"
              className="pl-10 bg-muted/20 border-white/8 focus-visible:ring-primary/50 text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-ocid="enrichment.search_input"
            />
          </div>
          <Button
            type="submit"
            disabled={searching}
            className="gap-1.5 shrink-0"
            data-ocid="enrichment.search_button"
          >
            {searching ? (
              <span className="size-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
            ) : (
              <Search className="size-3.5" />
            )}
            {searching ? "Searching…" : "Search"}
          </Button>
        </form>

        {/* Quick tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {["Fintech", "DevTools", "SaaS", "E-commerce", "Healthcare"].map(
            (tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="text-[10px] px-2.5 py-1 rounded-full border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5 transition-smooth"
                data-ocid={`enrichment.quick_tag.${tag.toLowerCase()}`}
              >
                {tag}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3" data-ocid="enrichment.stats_row">
        {[
          { label: "Companies in DB", value: "2.4M+", color: "text-primary" },
          { label: "Enriched This Week", value: "1,284", color: "text-accent" },
          { label: "Avg. Fit Score", value: "74/100", color: "text-chart-4" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-card rounded-xl p-4 text-center"
          >
            <p className={`font-mono text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Results */}
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
          Enrichment Results
        </p>
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="enrichment.results_list"
        >
          {results.map((result, idx) => (
            <EnrichCard key={result.id} result={result} idx={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
