import { r as reactExports, j as jsxRuntimeExports, B as Button, S as Sparkles, z as Search, _ as Building2, a0 as Users, Z as Zap } from "./index-6k8koTuY.js";
import { B as Badge } from "./badge-s7i8Pflb.js";
import { I as Input } from "./input-Ds_qlvbV.js";
import { E as ExternalLink } from "./external-link-BojpKVHO.js";
const MOCK_RESULTS = [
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
    avatarColor: "bg-primary/20 text-primary"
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
    avatarColor: "bg-chart-4/20 text-chart-4"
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
    avatarColor: "bg-accent/20 text-accent"
  }
];
function StatChip({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted/20 border border-white/8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3 text-muted-foreground shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
      label,
      ":"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium text-foreground", children: value })
  ] });
}
function EnrichCard({ result, idx }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-xl p-5 flex flex-col gap-4",
      "data-ocid": `enrichment.result_card.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `size-10 rounded-xl flex items-center justify-center shrink-0 ${result.avatarColor} border border-white/8`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold", children: result.avatarLetters })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: result.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-muted-foreground hover:text-primary transition-smooth",
                    "aria-label": `Visit ${result.domain}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "size-3" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-mono", children: result.domain })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-sm font-bold ${result.score >= 90 ? "text-accent" : result.score >= 80 ? "text-primary" : "text-chart-4"}`,
                children: result.score
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground uppercase tracking-wide", children: "fit score" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { icon: Building2, label: "Industry", value: result.industry }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { icon: Users, label: "Employees", value: result.employees }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { icon: Zap, label: "HQ", value: result.hq })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] text-muted-foreground uppercase tracking-widest mb-2", children: "Tech Stack" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: result.techStack.map((tech) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-[10px] px-2 py-0.5 border-white/10 bg-muted/20 text-muted-foreground font-mono",
              children: tech
            },
            tech
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1 border-t border-white/8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs h-7 flex-1",
              "data-ocid": `enrichment.enrich_button.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3" }),
                "Enrich Leads"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "text-xs h-7 border-white/10",
              "data-ocid": `enrichment.view_button.${idx + 1}`,
              children: "View Profile"
            }
          )
        ] })
      ]
    }
  );
}
function EnrichmentPage() {
  const [query, setQuery] = reactExports.useState("");
  const [searching, setSearching] = reactExports.useState(false);
  const [results, setResults] = reactExports.useState(MOCK_RESULTS);
  function handleSearch(e) {
    e.preventDefault();
    setSearching(true);
    setTimeout(() => {
      setResults(MOCK_RESULTS);
      setSearching(false);
    }, 800);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", "data-ocid": "enrichment.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1", children: "Leads" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Lead Enrichment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Discover firmographic and technographic data" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          "data-ocid": "enrichment.enrich_all_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3.5" }),
            "Enrich All Leads"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-5",
        "data-ocid": "enrichment.search_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-3", children: "Company Lookup" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSearch, className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Find company data — e.g. 'Stripe', 'notion.so', 'Figma Inc.'",
                  className: "pl-10 bg-muted/20 border-white/8 focus-visible:ring-primary/50 text-sm",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  "data-ocid": "enrichment.search_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                disabled: searching,
                className: "gap-1.5 shrink-0",
                "data-ocid": "enrichment.search_button",
                children: [
                  searching ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "size-3.5" }),
                  searching ? "Searching…" : "Search"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mt-3", children: ["Fintech", "DevTools", "SaaS", "E-commerce", "Healthcare"].map(
            (tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setQuery(tag),
                className: "text-[10px] px-2.5 py-1 rounded-full border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5 transition-smooth",
                "data-ocid": `enrichment.quick_tag.${tag.toLowerCase()}`,
                children: tag
              },
              tag
            )
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "enrichment.stats_row", children: [
      { label: "Companies in DB", value: "2.4M+", color: "text-primary" },
      { label: "Enriched This Week", value: "1,284", color: "text-accent" },
      { label: "Avg. Fit Score", value: "74/100", color: "text-chart-4" }
    ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-mono text-2xl font-bold ${stat.color}`, children: stat.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-1 uppercase tracking-widest", children: stat.label })
        ]
      },
      stat.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest mb-3", children: "Enrichment Results" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
          "data-ocid": "enrichment.results_list",
          children: results.map((result, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(EnrichCard, { result, idx }, result.id))
        }
      )
    ] })
  ] });
}
export {
  EnrichmentPage as default
};
