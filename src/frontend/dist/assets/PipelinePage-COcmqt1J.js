import { j as jsxRuntimeExports, B as Button, G as ChevronRight, _ as Building2 } from "./index-6k8koTuY.js";
import { B as Badge } from "./badge-s7i8Pflb.js";
import { P as Plus } from "./plus-3M_XSGgj.js";
const PIPELINE_COLUMNS = [
  {
    id: "prospecting",
    label: "Prospecting",
    color: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    deals: [
      {
        id: "p1",
        company: "Vercel Inc.",
        contact: "Guillermo Rauch",
        value: 24e3,
        stage: "Cold Outreach",
        probability: 15,
        avatar: "VR"
      },
      {
        id: "p2",
        company: "Stripe",
        contact: "Patrick Collison",
        value: 58e3,
        stage: "Initial Contact",
        probability: 10,
        avatar: "PC"
      },
      {
        id: "p3",
        company: "Figma Corp.",
        contact: "Dylan Field",
        value: 18500,
        stage: "Research Phase",
        probability: 12,
        avatar: "DF"
      }
    ]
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
        value: 36e3,
        stage: "Needs Analysis",
        probability: 30,
        avatar: "KS"
      },
      {
        id: "q2",
        company: "Notion Labs",
        contact: "Ivan Zhao",
        value: 72e3,
        stage: "Budget Confirmed",
        probability: 35,
        avatar: "IZ"
      }
    ]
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
        value: 45e3,
        stage: "Demo Scheduled",
        probability: 55,
        avatar: "SK"
      },
      {
        id: "d2",
        company: "Miro B.V.",
        contact: "Andrey Khusid",
        value: 92e3,
        stage: "Solution Review",
        probability: 60,
        avatar: "AK"
      }
    ]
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
        value: 115e3,
        stage: "Proposal Sent",
        probability: 70,
        avatar: "VM"
      },
      {
        id: "pr2",
        company: "Retool Inc.",
        contact: "David Hsu",
        value: 67e3,
        stage: "Negotiation",
        probability: 75,
        avatar: "DH"
      }
    ]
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
        value: 148e3,
        stage: "Contract Signed",
        probability: 100,
        avatar: "PS"
      },
      {
        id: "cw2",
        company: "PlanetScale",
        contact: "Sam Lambert",
        value: 89500,
        stage: "Onboarding",
        probability: 100,
        avatar: "SL"
      },
      {
        id: "cw3",
        company: "Railway App",
        contact: "Jake Cooper",
        value: 31e3,
        stage: "Live",
        probability: 100,
        avatar: "JC"
      }
    ]
  }
];
function DealCard({
  deal,
  colIdx,
  dealIdx
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-lg p-3.5 cursor-pointer hover:border-white/15 transition-smooth group",
      "data-ocid": `pipeline.deal_card.${colIdx + 1}.${dealIdx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-7 rounded-md bg-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-[9px] font-mono font-bold", children: deal.avatar }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate leading-tight", children: deal.company }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground truncate", children: deal.contact })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-3 text-muted-foreground/40 group-hover:text-muted-foreground shrink-0 transition-smooth mt-0.5" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs font-semibold text-foreground tabular-nums", children: [
            "$",
            deal.value.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-mono", children: [
            deal.probability,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "size-2.5 text-muted-foreground/50 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground truncate", children: deal.stage })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5 h-0.5 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full bg-primary transition-all duration-500",
            style: { width: `${deal.probability}%` }
          }
        ) })
      ]
    }
  );
}
function columnTotal(deals) {
  return deals.reduce((s, d) => s + d.value, 0);
}
function PipelinePage() {
  const totalPipelineValue = PIPELINE_COLUMNS.flatMap((c) => c.deals).reduce(
    (s, d) => s + d.value,
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", "data-ocid": "pipeline.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1", children: "Leads" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Pipeline" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          "Total value:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground font-semibold", children: [
            "$",
            totalPipelineValue.toLocaleString()
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          "data-ocid": "pipeline.add_deal_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
            "Add Deal"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-3 overflow-x-auto pb-2",
        "data-ocid": "pipeline.board",
        children: PIPELINE_COLUMNS.map((col, colIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-xl flex flex-col shrink-0 w-[240px]",
            "data-ocid": `pipeline.column.${colIdx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3.5 pt-3.5 pb-3 border-b border-white/8 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground truncate", children: col.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${col.color}`,
                      children: col.deals.length
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "size-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth",
                    "data-ocid": `pipeline.add_deal_column_button.${colIdx + 1}`,
                    "aria-label": `Add deal to ${col.label}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3" })
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3.5 py-2 border-b border-white/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground", children: [
                "$",
                columnTotal(col.deals).toLocaleString()
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 p-2.5 flex-1", children: col.deals.map((deal, dealIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                DealCard,
                {
                  deal,
                  colIdx,
                  dealIdx
                },
                deal.id
              )) })
            ]
          },
          col.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-4 flex items-center gap-6 flex-wrap",
        "data-ocid": "pipeline.summary_strip",
        children: [
          PIPELINE_COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-widest", children: col.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold text-foreground", children: [
                "$",
                columnTotal(col.deals).toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: `text-[9px] px-1 py-0 border ${col.color}`,
                  children: col.deals.length
                }
              )
            ] })
          ] }, col.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-widest", children: "Total Pipeline" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-bold text-primary", children: [
              "$",
              totalPipelineValue.toLocaleString()
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  PipelinePage as default
};
