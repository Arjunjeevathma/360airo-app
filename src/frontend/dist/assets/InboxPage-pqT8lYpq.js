import { c as createLucideIcon, j as jsxRuntimeExports, m as cn, I as useRouterState, J as useConversations, K as useMarkAsRead, N as useNavigate, r as reactExports, O as Skeleton, Q as Inbox, T as useSendReply, B as Button, U as User } from "./index-6k8koTuY.js";
import { B as Badge } from "./badge-s7i8Pflb.js";
import { I as Input } from "./input-Ds_qlvbV.js";
import { A as ArrowLeft, S as Send } from "./send-CKUq6F9r.js";
import { L as Linkedin } from "./linkedin-BtwvnRuE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
];
const AtSign = createLucideIcon("at-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const CHANNEL_STYLES = {
  Email: {
    badge: "bg-primary/10 text-primary border-primary/20",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(AtSign, { className: "size-3" })
  },
  LinkedIn: {
    badge: "bg-blue-500/10 text-blue-400 border-blue-400/20",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "size-3" })
  },
  WhatsApp: {
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-400/20",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-3" })
  }
};
const SENTIMENT_STYLES = {
  Positive: "sentiment-positive",
  Negative: "sentiment-negative",
  Curious: "sentiment-curious"
};
const FILTER_TABS = ["All", "Email", "LinkedIn", "WhatsApp"];
function formatRelative(ts) {
  const diff = Date.now() - ts;
  if (diff < 6e4) return "just now";
  if (diff < 36e5) return `${Math.round(diff / 6e4)}m ago`;
  if (diff < 864e5) return `${Math.round(diff / 36e5)}h ago`;
  return `${Math.round(diff / 864e5)}d ago`;
}
function InboxPage() {
  const routerState = useRouterState();
  const parts = routerState.location.pathname.split("/");
  const paramId = parts[1] === "inbox" && parts[2] ? parts[2] : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(InboxLayout, { selectedId: paramId });
}
function InboxLayout({ selectedId: paramId }) {
  var _a;
  const { data: conversations, isLoading } = useConversations();
  const markAsRead = useMarkAsRead();
  const navigate = useNavigate();
  const [search, setSearch] = reactExports.useState("");
  const [channelFilter, setChannelFilter] = reactExports.useState("All");
  const [mobileView, setMobileView] = reactExports.useState("list");
  const filtered = (conversations ?? []).filter((c) => {
    const matchesSearch = c.contactName.toLowerCase().includes(search.toLowerCase()) || c.messagePreview.toLowerCase().includes(search.toLowerCase());
    const matchesChannel = channelFilter === "All" || c.channel === channelFilter;
    return matchesSearch && matchesChannel;
  });
  const unreadCount = (conversations ?? []).filter((c) => !c.isRead).length;
  const selectedId = paramId ?? ((_a = filtered[0]) == null ? void 0 : _a.id);
  const selectedConversation = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;
  function handleSelect(conv) {
    navigate({ to: "/inbox/$id", params: { id: conv.id } });
    if (!conv.isRead) markAsRead.mutate(conv.id);
    setMobileView("thread");
  }
  function handleBack() {
    setMobileView("list");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", "data-ocid": "inbox.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Inbox" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: unreadCount > 0 ? `${unreadCount} unread conversation${unreadCount !== 1 ? "s" : ""}` : "All caught up" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-xl overflow-hidden flex",
        style: { height: "calc(100vh - 200px)", minHeight: "480px" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "w-[300px] shrink-0 flex flex-col",
                "border-r border-white/[0.06]",
                "max-md:w-full max-md:border-r-0",
                mobileView === "thread" ? "max-md:hidden" : "max-md:flex"
              ),
              "data-ocid": "inbox.list",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-b border-white/[0.06]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      className: "absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Search" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 2,
                            d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "Search conversations…",
                      value: search,
                      onChange: (e) => setSearch(e.target.value),
                      className: "pl-8 h-8 text-xs bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/30",
                      "data-ocid": "inbox.search_input"
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex border-b border-white/[0.06] overflow-x-auto scrollbar-none shrink-0",
                    role: "tablist",
                    children: FILTER_TABS.map((tab) => {
                      const count = tab === "All" ? (conversations ?? []).filter((c) => !c.isRead).length : (conversations ?? []).filter(
                        (c) => c.channel === tab && !c.isRead
                      ).length;
                      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": channelFilter === tab,
                          onClick: () => setChannelFilter(tab),
                          "data-ocid": `inbox.filter.${tab.toLowerCase()}`,
                          className: cn(
                            "relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors shrink-0",
                            channelFilter === tab ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                          ),
                          children: [
                            tab,
                            count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold leading-none font-mono", children: count }),
                            channelFilter === tab && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" })
                          ]
                        },
                        tab
                      );
                    })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: isLoading ? Array.from({ length: 5 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-white/[0.04]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 mb-2 rounded" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full rounded" })
                ] }, k)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-16 gap-3",
                    "data-ocid": "inbox.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-full bg-white/[0.04] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "size-5 text-muted-foreground/50" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No conversations" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: search || channelFilter !== "All" ? "Try adjusting your filters" : "Replies will appear here" })
                      ] })
                    ]
                  }
                ) : filtered.map((conv, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ConversationItem,
                  {
                    conversation: conv,
                    index: idx + 1,
                    isSelected: conv.id === (selectedConversation == null ? void 0 : selectedConversation.id),
                    onClick: () => handleSelect(conv)
                  },
                  conv.id
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "flex-1 flex flex-col min-w-0",
                "max-md:w-full",
                mobileView === "list" ? "max-md:hidden" : "max-md:flex"
              ),
              children: selectedConversation ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                ThreadPanel,
                {
                  conversation: selectedConversation,
                  onBack: handleBack
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex-1 flex flex-col items-center justify-center gap-3 text-center px-8",
                  "data-ocid": "inbox.no_selection",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-full bg-white/[0.04] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-6 text-muted-foreground/30" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Select a conversation to view the thread" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Choose from the list on the left" })
                    ] })
                  ]
                }
              )
            }
          )
        ]
      }
    )
  ] });
}
function ConversationItem({
  conversation: conv,
  index,
  isSelected,
  onClick
}) {
  const channelStyle = CHANNEL_STYLES[conv.channel];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `inbox.item.${index}`,
      className: cn(
        "w-full text-left px-4 py-3 border-b border-white/[0.04] transition-colors duration-150 relative",
        isSelected ? "bg-primary/[0.08] border-l-2 border-l-primary" : "hover:bg-white/[0.03]",
        !conv.isRead && !isSelected && "bg-white/[0.02]"
      ),
      children: [
        !conv.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-1.5 top-1/2 -translate-y-1/2 size-1.5 rounded-full bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex flex-col gap-1.5", !conv.isRead && "pl-1"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-sm truncate min-w-0",
                  conv.isRead ? "font-medium text-foreground/80" : "font-semibold text-foreground"
                ),
                children: conv.contactName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground shrink-0 font-mono tabular-nums", children: formatRelative(conv.timestamp) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: cn(
                  "inline-flex items-center gap-0.5 text-[10px] py-0 px-1.5 shrink-0 h-4",
                  channelStyle.badge
                ),
                children: [
                  channelStyle.icon,
                  conv.channel
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-xs truncate min-w-0",
                  conv.isRead ? "text-muted-foreground" : "text-foreground/70 font-medium"
                ),
                children: conv.messagePreview
              }
            )
          ] }),
          conv.sentiment && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: SENTIMENT_STYLES[conv.sentiment], children: conv.sentiment }) })
        ] })
      ]
    }
  );
}
function ThreadPanel({
  conversation: conv,
  onBack
}) {
  const sendReply = useSendReply();
  const [reply, setReply] = reactExports.useState("");
  const messagesEndRef = reactExports.useRef(null);
  const textareaRef = reactExports.useRef(null);
  const channelStyle = CHANNEL_STYLES[conv.channel];
  const MAX_CHARS = 1e3;
  const scrollKey = `${conv.id}:${conv.thread.length}`;
  const prevScrollKeyRef = reactExports.useRef("");
  reactExports.useEffect(() => {
    var _a;
    const changed = prevScrollKeyRef.current !== scrollKey;
    prevScrollKeyRef.current = scrollKey;
    (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({
      behavior: changed ? "smooth" : "instant"
    });
  });
  function handleSend() {
    var _a;
    const content = reply.trim();
    if (!content || sendReply.isPending || content.length > MAX_CHARS) return;
    sendReply.mutate({ conversationId: conv.id, content });
    setReply("");
    (_a = textareaRef.current) == null ? void 0 : _a.focus();
  }
  function handleKeyDown(e) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
  }
  const charCount = reply.length;
  const isOverLimit = charCount > MAX_CHARS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-white/[0.06] flex items-center gap-3 shrink-0 bg-white/[0.02]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: onBack,
          className: "md:hidden size-8 shrink-0",
          "aria-label": "Back to conversations",
          "data-ocid": "inbox.back_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "size-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: conv.contactName }),
          conv.sentiment && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: SENTIMENT_STYLES[conv.sentiment], children: conv.sentiment })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: cn(
                "inline-flex items-center gap-0.5 text-[10px] py-0 px-1.5 h-4",
                channelStyle.badge
              ),
              children: [
                channelStyle.icon,
                conv.channel
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground font-mono", children: [
            conv.thread.length,
            " message",
            conv.thread.length !== 1 ? "s" : ""
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3",
        "data-ocid": "inbox.thread",
        children: [
          conv.thread.map((msg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(MessageBubble, { message: msg, index: idx + 1 }, msg.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "px-4 py-3 border-t border-white/[0.06] bg-white/[0.01] shrink-0",
        "data-ocid": "inbox.reply_area",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              ref: textareaRef,
              value: reply,
              onChange: (e) => setReply(e.target.value),
              onKeyDown: handleKeyDown,
              placeholder: `Reply via ${conv.channel}… (⌘↵ to send)`,
              className: cn(
                "text-sm resize-none min-h-[72px] max-h-40 bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/30",
                isOverLimit && "border-destructive/50 focus-visible:ring-destructive/30"
              ),
              rows: 3,
              "data-ocid": "inbox.reply_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "⌘↵" }),
              " to send"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: cn(
                    "text-[10px] font-mono tabular-nums",
                    isOverLimit ? "text-destructive" : charCount > MAX_CHARS * 0.8 ? "text-amber-400" : "text-muted-foreground"
                  ),
                  children: [
                    charCount,
                    "/",
                    MAX_CHARS
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  disabled: !reply.trim() || sendReply.isPending || isOverLimit,
                  onClick: handleSend,
                  "data-ocid": "inbox.send_button",
                  className: "gap-1.5 bg-primary hover:bg-primary/90",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "size-3.5" }),
                    sendReply.isPending ? "Sending…" : "Send Reply"
                  ]
                }
              )
            ] })
          ] })
        ] })
      }
    )
  ] });
}
function MessageBubble({
  message: msg,
  index
}) {
  const isAgent = msg.sender === "agent";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("flex gap-2", isAgent ? "justify-end" : "justify-start"),
      "data-ocid": `inbox.message.${index}`,
      children: [
        !isAgent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-6 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0 mt-1 ring-1 ring-white/[0.08]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-3 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "max-w-sm rounded-2xl px-4 py-2.5 text-sm flex flex-col gap-1",
              isAgent ? "bg-primary text-primary-foreground rounded-br-sm" : "glass-card text-foreground rounded-bl-sm"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed", children: msg.content }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-[10px] self-end font-mono tabular-nums",
                    isAgent ? "text-primary-foreground/55" : "text-muted-foreground"
                  ),
                  children: formatRelative(msg.timestamp)
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  InboxPage
};
