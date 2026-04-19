import { c as createLucideIcon, r as reactExports, f as useComposedRefs, u as useControllableState, j as jsxRuntimeExports, b as Primitive, d as composeEventHandlers, $ as useSize, g as createContextScope, m as cn, B as Button } from "./index-6k8koTuY.js";
import { u as usePrevious } from "./index-BJoFdwsw.js";
import { T as TrendingUp } from "./trending-up-BwYR_zNE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z",
      key: "1ir223"
    }
  ],
  ["path", { d: "m5 22 14-4", key: "1brv4h" }],
  ["path", { d: "m5 18 14 4", key: "lgyyje" }]
];
const FlameKindling = createLucideIcon("flame-kindling", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const INITIAL_ACCOUNTS = [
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
    history: [82, 85, 88, 90, 91, 94, 97]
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
    history: [60, 62, 65, 68, 71, 74, 78]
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
    history: [50, 51, 52, 53, 53, 54, 54]
  }
];
function reputationColor(score) {
  if (score >= 80) return "text-accent";
  if (score >= 60) return "text-chart-4";
  return "text-destructive";
}
function MiniSparkline({ data, color }) {
  const min = Math.min(...data);
  const max = Math.max(...data, min + 1);
  const w = 72;
  const h = 24;
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => {
    const x = i * step;
    const y = h - (v - min) / (max - min) * h * 0.8 - h * 0.1;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: w,
      height: h,
      viewBox: `0 0 ${w} ${h}`,
      role: "img",
      "aria-label": "Reputation trend",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Reputation trend" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polyline",
          {
            points: pts,
            fill: "none",
            stroke: color,
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        )
      ]
    }
  );
}
function WarmupCard({
  account,
  idx,
  onToggle
}) {
  const repColor = reputationColor(account.reputationScore);
  const sparkColor = account.trend === "up" ? "oklch(0.62 0.18 150)" : account.trend === "down" ? "oklch(0.65 0.19 25)" : "oklch(0.52 0.01 270)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card rounded-xl p-5 flex flex-col gap-5",
      "data-ocid": `warmup.account_card.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 border border-white/8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              FlameKindling,
              {
                className: `size-4 ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate font-mono", children: account.email }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
                account.provider,
                " · ",
                account.daysActive,
                " days active"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: account.warmupEnabled ? "On" : "Off" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: account.warmupEnabled,
                onCheckedChange: () => onToggle(account.id),
                "data-ocid": `warmup.toggle.${idx + 1}`,
                "aria-label": `Toggle warmup for ${account.email}`
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-widest", children: "Warmup Progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs font-bold text-primary", children: [
              account.progressPct,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full bg-muted/30 overflow-hidden border border-white/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full transition-all duration-700",
              style: {
                width: `${account.progressPct}%`,
                background: "linear-gradient(90deg, oklch(0.65 0.15 250), oklch(0.62 0.18 150))"
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground uppercase tracking-widest", children: "Daily" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-base font-bold text-foreground leading-none", children: [
              account.dailyInteractions,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-normal", children: [
                "/",
                account.targetInteractions
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground", children: "interactions" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground uppercase tracking-widest", children: "Reputation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-base font-bold leading-none ${repColor}`,
                children: account.reputationScore
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground", children: "/ 100 score" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 p-3 rounded-lg bg-muted/15 border border-white/8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] text-muted-foreground uppercase tracking-widest flex items-center gap-1", children: [
              "Trend",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TrendingUp,
                {
                  className: `size-2.5 ${account.trend === "up" ? "text-accent" : "text-muted-foreground"}`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(MiniSparkline, { data: account.history, color: sparkColor })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center gap-2 p-2.5 rounded-lg border ${account.warmupEnabled ? "bg-primary/5 border-primary/15" : "bg-muted/15 border-white/8"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Info,
                {
                  className: `size-3 shrink-0 ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] ${account.warmupEnabled ? "text-primary" : "text-muted-foreground"}`,
                  children: account.warmupEnabled ? `Sending ${account.dailyInteractions} warmup emails per day — reputation building` : "Warmup paused — reputation may decline over time"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function WarmupPage() {
  const [accounts, setAccounts] = reactExports.useState(INITIAL_ACCOUNTS);
  function toggleWarmup(id) {
    setAccounts(
      (prev) => prev.map(
        (a) => a.id === id ? { ...a, warmupEnabled: !a.warmupEnabled } : a
      )
    );
  }
  const avgReputation = Math.round(
    accounts.reduce((s, a) => s + a.reputationScore, 0) / accounts.length
  );
  const activeCount = accounts.filter((a) => a.warmupEnabled).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", "data-ocid": "warmup.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1", children: "Infrastructure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Email Warmup" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: activeCount }),
          " of",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: accounts.length }),
          " ",
          "accounts warming"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          "data-ocid": "warmup.start_all_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FlameKindling, { className: "size-3.5" }),
            "Start All Warmups"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "warmup.overview_stats", children: [
      {
        label: "Avg. Reputation",
        value: `${avgReputation}/100`,
        color: reputationColor(avgReputation)
      },
      {
        label: "Active Warmups",
        value: String(activeCount),
        color: "text-primary"
      },
      {
        label: "Total Daily Interactions",
        value: accounts.filter((a) => a.warmupEnabled).reduce((s, a) => s + a.dailyInteractions, 0).toString(),
        color: "text-foreground"
      }
    ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest mb-1", children: stat.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-mono text-2xl font-bold ${stat.color}`, children: stat.value })
    ] }, stat.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "warmup.accounts_list",
        children: accounts.map((account, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          WarmupCard,
          {
            account,
            idx,
            onToggle: toggleWarmup
          },
          account.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl p-5 border-l-2 border-l-primary",
        "data-ocid": "warmup.tips_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-3", children: "Warmup Best Practices" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
            {
              tip: "Start slow",
              detail: "Begin with 10–20 emails/day and ramp up over 4–6 weeks for best results."
            },
            {
              tip: "Maintain consistency",
              detail: "Send warmup emails every day, even on weekends, to build a reliable sending pattern."
            },
            {
              tip: "Monitor reputation",
              detail: "Keep your reputation score above 80 before launching high-volume campaigns."
            }
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-primary", children: item.tip }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground leading-relaxed", children: item.detail })
          ] }, item.tip)) })
        ]
      }
    )
  ] });
}
export {
  WarmupPage as default
};
