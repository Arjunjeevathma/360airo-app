import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button } from "./index-6k8koTuY.js";
import { P as Plus } from "./plus-3M_XSGgj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
];
const Ellipsis = createLucideIcon("ellipsis", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const MOCK_ACCOUNTS = [
  {
    id: "a1",
    email: "outreach@360airo.com",
    provider: "Gmail",
    status: "Active",
    dailyLimit: 500,
    sentToday: 342,
    warmupStatus: "Complete",
    warmupProgress: 100
  },
  {
    id: "a2",
    email: "sales@360airo.com",
    provider: "Outlook",
    status: "Active",
    dailyLimit: 300,
    sentToday: 128,
    warmupStatus: "Active",
    warmupProgress: 72
  },
  {
    id: "a3",
    email: "noreply@360airo.io",
    provider: "SMTP",
    status: "Inactive",
    dailyLimit: 200,
    sentToday: 0,
    warmupStatus: "Paused",
    warmupProgress: 35
  }
];
function ProviderIcon({ provider }) {
  if (provider === "Gmail") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", className: "size-4", role: "img", "aria-label": "Gmail", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Gmail" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
          fill: "#EA4335"
        }
      )
    ] });
  }
  if (provider === "Outlook") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: "0 0 24 24",
        className: "size-4",
        role: "img",
        "aria-label": "Outlook",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Outlook" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: "M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88z",
              fill: "#0078D4"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 24 24", className: "size-4", role: "img", "aria-label": "SMTP", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "SMTP" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
        fill: "currentColor",
        className: "text-muted-foreground"
      }
    )
  ] });
}
function StatusDot({ status }) {
  const cfg = {
    Active: { bg: "bg-accent", label: "Active" },
    Inactive: { bg: "bg-muted-foreground/40", label: "Inactive" },
    Error: { bg: "bg-destructive", label: "Error" }
  };
  const { bg, label } = cfg[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `size-1.5 rounded-full ${bg} ${status === "Active" ? "pulse-live" : ""}`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `text-xs ${status === "Active" ? "text-accent" : status === "Error" ? "text-destructive" : "text-muted-foreground"}`,
        children: label
      }
    )
  ] });
}
function WarmupBadge({ status }) {
  const cfg = {
    Active: "bg-primary/10 text-primary border-primary/20",
    Paused: "bg-muted/30 text-muted-foreground border-white/8",
    Complete: "bg-accent/10 text-accent border-accent/20"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `text-[10px] font-medium px-2 py-0.5 rounded-full border uppercase tracking-wide ${cfg[status]}`,
      children: status
    }
  );
}
function EmailAccountsPage() {
  const [_accounts] = reactExports.useState(MOCK_ACCOUNTS);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", "data-ocid": "email_accounts.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1", children: "Infrastructure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Email Accounts" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: _accounts.filter((a) => a.status === "Active").length }),
          " ",
          "active accounts connected"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          "data-ocid": "email_accounts.connect_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "size-3.5" }),
            "Connect Account"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-3 gap-3",
        "data-ocid": "email_accounts.summary_strip",
        children: [
          {
            label: "Total Daily Capacity",
            value: _accounts.reduce((s, a) => s + a.dailyLimit, 0).toLocaleString(),
            sub: "emails / day"
          },
          {
            label: "Sent Today",
            value: _accounts.reduce((s, a) => s + a.sentToday, 0).toLocaleString(),
            sub: "across all accounts"
          },
          {
            label: "Warmup Active",
            value: String(
              _accounts.filter((a) => a.warmupStatus === "Active").length
            ),
            sub: "accounts warming"
          }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest mb-1", children: stat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-2xl font-bold text-foreground", children: stat.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: stat.sub })
        ] }, stat.label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl overflow-hidden",
        "data-ocid": "email_accounts.table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-white/8 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Connected Accounts" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "text-muted-foreground hover:text-foreground transition-smooth",
                "aria-label": "Refresh accounts",
                "data-ocid": "email_accounts.refresh_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "size-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-white/8 bg-muted/10", children: [
              "Email Address",
              "Provider",
              "Status",
              "Daily Limit",
              "Sent Today",
              "Warmup",
              "Actions"
            ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-5 py-3 text-left text-[10px] font-medium text-muted-foreground uppercase tracking-widest whitespace-nowrap",
                children: col
              },
              col
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: _accounts.map((account, idx) => {
              const usagePct = Math.round(
                account.sentToday / account.dailyLimit * 100
              );
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-white/5 last:border-0 hover:bg-muted/10 transition-smooth",
                  "data-ocid": `email_accounts.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground font-medium", children: account.email }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderIcon, { provider: account.provider }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: account.provider })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { status: account.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: account.dailyLimit.toLocaleString() }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-[100px]", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: account.sentToday.toLocaleString() }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono text-[10px]", children: [
                          usagePct,
                          "%"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `h-full rounded-full transition-all ${usagePct > 80 ? "bg-destructive" : usagePct > 60 ? "bg-chart-4" : "bg-primary"}`,
                          style: { width: `${usagePct}%` }
                        }
                      ) })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WarmupBadge, { status: account.warmupStatus }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "text-xs text-primary hover:text-primary/80 transition-smooth px-2 py-1 rounded hover:bg-primary/10",
                          "data-ocid": `email_accounts.edit_button.${idx + 1}`,
                          children: "Edit"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "text-xs text-destructive hover:text-destructive/80 transition-smooth px-2 py-1 rounded hover:bg-destructive/10",
                          "data-ocid": `email_accounts.delete_button.${idx + 1}`,
                          children: "Disconnect"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "text-muted-foreground hover:text-foreground transition-smooth p-1 rounded hover:bg-muted/30",
                          "aria-label": "More options",
                          "data-ocid": `email_accounts.more_button.${idx + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Ellipsis, { className: "size-3.5" })
                        }
                      )
                    ] }) })
                  ]
                },
                account.id
              );
            }) })
          ] }) })
        ]
      }
    )
  ] });
}
export {
  EmailAccountsPage as default
};
