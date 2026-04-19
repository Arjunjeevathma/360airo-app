import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, n as Primitive, m as cn, E as useParams, M as Mail, B as Button, L as Link, G as ChevronRight, H as ChartColumn } from "./index-6k8koTuY.js";
import { B as Badge } from "./badge-s7i8Pflb.js";
import { a as useCampaign } from "./useCampaigns-CVaJDh_c.js";
import { A as ArrowLeft, S as Send } from "./send-CKUq6F9r.js";
import { C as Circle } from "./circle-Cknv8u6Q.js";
import { L as Linkedin } from "./linkedin-BtwvnRuE.js";
import { M as MessageSquare } from "./message-square-CzgMU1pV.js";
import { P as Phone } from "./phone-BH9CkYPF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12.586 12.586 19 19", key: "ea5xo7" }],
  [
    "path",
    {
      d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",
      key: "277e5u"
    }
  ]
];
const MousePointer = createLucideIcon("mouse-pointer", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
];
const Pause = createLucideIcon("pause", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 18v-2a4 4 0 0 0-4-4H4", key: "5vmcpk" }],
  ["path", { d: "m9 17-5-5 5-5", key: "nvlc11" }]
];
const Reply = createLucideIcon("reply", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const STATUS_CONFIG = {
  Running: {
    label: "Running",
    dotClass: "bg-[oklch(0.62_0.18_150)] pulse-live",
    badgeClass: "bg-[oklch(0.25_0.08_150/0.3)] text-[oklch(0.72_0.18_150)] border-[oklch(0.62_0.18_150/0.3)]"
  },
  Paused: {
    label: "Paused",
    dotClass: "bg-[oklch(0.75_0.18_80)]",
    badgeClass: "bg-[oklch(0.25_0.08_80/0.3)] text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80/0.3)]"
  },
  Completed: {
    label: "Completed",
    dotClass: "bg-muted-foreground/40",
    badgeClass: "bg-muted/40 text-muted-foreground border-border"
  },
  Draft: {
    label: "Draft",
    dotClass: "bg-muted-foreground/25",
    badgeClass: "bg-muted/20 text-muted-foreground/60 border-border"
  }
};
const MOCK_ACTIVITY = [
  {
    id: "a1",
    contact: "Sarah Chen",
    company: "Vercel",
    action: "Replied",
    detail: "Interested in a demo next week",
    time: "2m ago",
    type: "replied"
  },
  {
    id: "a2",
    contact: "Marcus Rivera",
    company: "Stripe",
    action: "Clicked",
    detail: "Opened pricing page link",
    time: "14m ago",
    type: "clicked"
  },
  {
    id: "a3",
    contact: "Priya Nair",
    company: "Linear",
    action: "Opened",
    detail: "Opened email sequence step 2",
    time: "32m ago",
    type: "opened"
  },
  {
    id: "a4",
    contact: "Tom Hagger",
    company: "Notion",
    action: "Sent",
    detail: "Initial outreach delivered",
    time: "1h ago",
    type: "sent"
  },
  {
    id: "a5",
    contact: "Elena Vasquez",
    company: "Figma",
    action: "Booked",
    detail: "Scheduled discovery call",
    time: "2h ago",
    type: "booked"
  },
  {
    id: "a6",
    contact: "James Park",
    company: "Retool",
    action: "Replied",
    detail: "Asked about enterprise pricing",
    time: "3h ago",
    type: "replied"
  }
];
const ACTIVITY_ICON = {
  sent: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3 text-muted-foreground" }),
  opened: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-3 text-primary" }),
  replied: /* @__PURE__ */ jsxRuntimeExports.jsx(Reply, { className: "size-3 text-[oklch(0.62_0.18_150)]" }),
  clicked: /* @__PURE__ */ jsxRuntimeExports.jsx(MousePointer, { className: "size-3 text-[oklch(0.75_0.18_80)]" }),
  booked: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3 text-primary" })
};
const ACTIVITY_BADGE = {
  sent: {
    label: "Sent",
    className: "text-muted-foreground border-border bg-transparent"
  },
  opened: {
    label: "Opened",
    className: "text-primary border-primary/30 bg-primary/10"
  },
  replied: {
    label: "Replied",
    className: "text-[oklch(0.72_0.18_150)] border-[oklch(0.62_0.18_150/0.3)] bg-[oklch(0.25_0.08_150/0.25)]"
  },
  clicked: {
    label: "Clicked",
    className: "text-[oklch(0.75_0.18_80)] border-[oklch(0.75_0.18_80/0.3)] bg-[oklch(0.25_0.08_80/0.25)]"
  },
  booked: {
    label: "Booked",
    className: "text-primary border-primary/30 bg-primary/10"
  }
};
function ChannelIcon({
  channel,
  className = "size-3.5"
}) {
  if (channel === "Email") return /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className });
  if (channel === "LinkedIn") return /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className });
  if (channel === "SMS") return /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className });
  if (channel === "Cold Call") return /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className });
  return null;
}
function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  variant = "default"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `glass-card rounded-xl p-4 flex flex-col gap-3 border-l-2 ${variant === "accent" ? "border-l-[oklch(0.62_0.18_150)]" : "border-l-primary"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-7 rounded-lg bg-white/5 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-3.5 text-muted-foreground" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-mono font-bold text-foreground tabular-nums", children: value }),
          sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 font-mono", children: sub })
        ] })
      ]
    }
  );
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-5",
      "data-ocid": "campaign_detail.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader rounded h-3 w-32" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader rounded-lg h-8 w-64" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader rounded h-3 w-40" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: ["m1", "m2", "m3", "m4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader rounded-xl h-28" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-loader rounded-xl h-64" })
      ]
    }
  );
}
function CampaignDetailPage() {
  const { id } = useParams({ from: "/app/campaigns/$id" });
  const campaign = useCampaign(id);
  const [localStatus, setLocalStatus] = reactExports.useState(null);
  const effectiveStatus = localStatus ?? (campaign == null ? void 0 : campaign.status) ?? "Draft";
  if (campaign === void 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!campaign) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-32 gap-4",
        "data-ocid": "campaign_detail.not_found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-14 rounded-2xl bg-white/5 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-6 text-muted-foreground/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Campaign not found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "This campaign may have been deleted or the link is invalid." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/campaigns", "data-ocid": "campaign_detail.back_button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-3.5" }),
            "Back to Campaigns"
          ] }) })
        ]
      }
    );
  }
  const openRate = campaign.sendCount > 0 ? `${(campaign.openCount / campaign.sendCount * 100).toFixed(1)}%` : "—";
  const replyRate = campaign.sendCount > 0 ? `${(campaign.replyCount / campaign.sendCount * 100).toFixed(1)}%` : "—";
  const clickRate = campaign.sendCount > 0 ? `${(campaign.clickCount / campaign.sendCount * 100).toFixed(1)}%` : "—";
  const bookingRate = campaign.sendCount > 0 ? `${(campaign.bookingCount / campaign.sendCount * 100).toFixed(2)}% rate` : null;
  const statusCfg = STATUS_CONFIG[effectiveStatus];
  const canToggle = effectiveStatus === "Running" || effectiveStatus === "Paused";
  function toggleStatus() {
    if (!campaign) return;
    const next = effectiveStatus === "Running" ? "Paused" : "Running";
    setLocalStatus(next);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", "data-ocid": "campaign_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-1.5 text-xs text-muted-foreground",
        "aria-label": "Breadcrumb",
        "data-ocid": "campaign_detail.breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/campaigns",
              className: "hover:text-foreground transition-colors",
              "data-ocid": "campaign_detail.breadcrumb_campaigns_link",
              children: "Campaigns"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-3 opacity-50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[200px]", children: campaign.name })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground tracking-tight", children: campaign.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: `flex items-center gap-1.5 text-xs ${statusCfg.badgeClass}`,
              "data-ocid": "campaign_detail.status_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `size-1.5 rounded-full ${statusCfg.dotClass}` }),
                statusCfg.label
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelIcon, { channel: campaign.channelType }),
            campaign.channelType
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-3 bg-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-mono", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "size-3 opacity-60" }),
            new Date(campaign.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric"
            })
          ] }),
          bookingRate && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-3 bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[oklch(0.72_0.18_150)]", children: [
              campaign.bookingCount,
              " meeting",
              campaign.bookingCount !== 1 ? "s" : "",
              " booked"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-8 text-xs border-white/10",
            onClick: () => window.history.back(),
            "data-ocid": "campaign_detail.back_campaigns_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-3.5" }),
              "Back"
            ]
          }
        ),
        canToggle && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            className: "h-8 text-xs",
            variant: effectiveStatus === "Running" ? "outline" : "default",
            onClick: toggleStatus,
            "data-ocid": "campaign_detail.pause_resume_button",
            children: effectiveStatus === "Running" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "size-3.5" }),
              "Pause"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "size-3.5" }),
              "Resume"
            ] })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 md:grid-cols-4 gap-3",
        "data-ocid": "campaign_detail.metrics",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Sent",
              value: campaign.sendCount.toLocaleString(),
              sub: "Recipients reached",
              icon: Send
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Open Rate",
              value: openRate,
              sub: `${campaign.openCount.toLocaleString()} opens`,
              icon: Mail
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Reply Rate",
              value: replyRate,
              sub: `${campaign.replyCount.toLocaleString()} replies`,
              icon: ChartColumn,
              variant: "accent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "CTR",
              value: clickRate,
              sub: `${campaign.clickCount.toLocaleString()} clicks`,
              icon: MousePointer,
              variant: "accent"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3.5 border-b border-white/8 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Recent Activity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "Last 24 hours" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-white/5 bg-white/[0.02]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest", children: "Contact" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest", children: "Company" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest", children: "Event" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest", children: "Detail" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest", children: "Time" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: MOCK_ACTIVITY.map((row, idx) => {
          const badge = ACTIVITY_BADGE[row.type];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-white/5 hover:bg-white/[0.03] transition-colors",
              "data-ocid": `campaign_detail.activity.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-semibold text-primary", children: row.contact.split(" ").map((n) => n[0]).join("") }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground whitespace-nowrap", children: row.contact })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: row.company }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: `flex items-center gap-1.5 w-fit text-[10px] py-0.5 ${badge.className}`,
                    children: [
                      ACTIVITY_ICON[row.type],
                      badge.label
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground max-w-[200px] truncate block", children: row.detail }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground tabular-nums whitespace-nowrap", children: row.time }) })
              ]
            },
            row.id
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-3 border-t border-white/5 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          MOCK_ACTIVITY.length,
          " recent events"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "text-xs text-primary hover:text-primary/80 transition-colors font-medium",
            "data-ocid": "campaign_detail.view_all_activity_button",
            children: "View all activity →"
          }
        )
      ] })
    ] }),
    campaign.bookingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-5 flex items-center justify-between border-l-2 border-l-primary",
        "data-ocid": "campaign_detail.bookings_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "size-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1", children: "Meeting Bookings" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-mono font-bold text-foreground tabular-nums", children: campaign.bookingCount })
            ] })
          ] }),
          bookingRate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Conversion" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-mono font-semibold text-foreground mt-0.5 tabular-nums", children: bookingRate })
          ] })
        ]
      }
    )
  ] });
}
export {
  CampaignDetailPage
};
