import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useConversations,
  useMarkAsRead,
  useSendReply,
} from "@/hooks/useInbox";
import { cn } from "@/lib/utils";
import type {
  Conversation,
  InboxChannel,
  Message,
  SentimentType,
} from "@/types";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  AtSign,
  Inbox,
  Linkedin,
  MessageCircle,
  Send,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
type ChannelFilter = "All" | InboxChannel;

// ─── Constants ───────────────────────────────────────────────────────────────
const CHANNEL_STYLES: Record<
  InboxChannel,
  { badge: string; icon: React.ReactNode }
> = {
  Email: {
    badge: "bg-primary/10 text-primary border-primary/20",
    icon: <AtSign className="size-3" />,
  },
  LinkedIn: {
    badge: "bg-blue-500/10 text-blue-400 border-blue-400/20",
    icon: <Linkedin className="size-3" />,
  },
  WhatsApp: {
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-400/20",
    icon: <MessageCircle className="size-3" />,
  },
};

const SENTIMENT_STYLES: Record<SentimentType, string> = {
  Positive: "sentiment-positive",
  Negative: "sentiment-negative",
  Curious: "sentiment-curious",
};

const FILTER_TABS: ChannelFilter[] = ["All", "Email", "LinkedIn", "WhatsApp"];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatRelative(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.round(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.round(diff / 3600000)}h ago`;
  return `${Math.round(diff / 86400000)}d ago`;
}

// ─── Root export ─────────────────────────────────────────────────────────────
export function InboxPage() {
  const routerState = useRouterState();
  const parts = routerState.location.pathname.split("/");
  const paramId = parts[1] === "inbox" && parts[2] ? parts[2] : undefined;
  return <InboxLayout selectedId={paramId} />;
}

// ─── Main layout ─────────────────────────────────────────────────────────────
function InboxLayout({ selectedId: paramId }: { selectedId?: string }) {
  const { data: conversations, isLoading } = useConversations();
  const markAsRead = useMarkAsRead();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>("All");
  const [mobileView, setMobileView] = useState<"list" | "thread">("list");

  const filtered = (conversations ?? []).filter((c) => {
    const matchesSearch =
      c.contactName.toLowerCase().includes(search.toLowerCase()) ||
      c.messagePreview.toLowerCase().includes(search.toLowerCase());
    const matchesChannel =
      channelFilter === "All" || c.channel === channelFilter;
    return matchesSearch && matchesChannel;
  });

  const unreadCount = (conversations ?? []).filter((c) => !c.isRead).length;
  const selectedId = paramId ?? filtered[0]?.id;
  const selectedConversation =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  function handleSelect(conv: Conversation) {
    navigate({ to: "/inbox/$id", params: { id: conv.id } });
    if (!conv.isRead) markAsRead.mutate(conv.id);
    setMobileView("thread");
  }

  function handleBack() {
    setMobileView("list");
  }

  return (
    <div className="flex flex-col gap-4" data-ocid="inbox.page">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Inbox
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {unreadCount > 0
              ? `${unreadCount} unread conversation${unreadCount !== 1 ? "s" : ""}`
              : "All caught up"}
          </p>
        </div>
      </div>

      {/* Split pane */}
      <div
        className="glass-card rounded-xl overflow-hidden flex"
        style={{ height: "calc(100vh - 200px)", minHeight: "480px" }}
      >
        {/* ── Left: conversation list ── */}
        <div
          className={cn(
            "w-[300px] shrink-0 flex flex-col",
            "border-r border-white/[0.06]",
            "max-md:w-full max-md:border-r-0",
            mobileView === "thread" ? "max-md:hidden" : "max-md:flex",
          )}
          data-ocid="inbox.list"
        >
          {/* Search */}
          <div className="p-3 border-b border-white/[0.06]">
            <div className="relative">
              <svg
                className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <title>Search</title>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <Input
                placeholder="Search conversations…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 h-8 text-xs bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/30"
                data-ocid="inbox.search_input"
              />
            </div>
          </div>

          {/* Channel filter tabs */}
          <div
            className="flex border-b border-white/[0.06] overflow-x-auto scrollbar-none shrink-0"
            role="tablist"
          >
            {FILTER_TABS.map((tab) => {
              const count =
                tab === "All"
                  ? (conversations ?? []).filter((c) => !c.isRead).length
                  : (conversations ?? []).filter(
                      (c) => c.channel === tab && !c.isRead,
                    ).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={channelFilter === tab}
                  onClick={() => setChannelFilter(tab)}
                  data-ocid={`inbox.filter.${tab.toLowerCase()}`}
                  className={cn(
                    "relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors shrink-0",
                    channelFilter === tab
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab}
                  {count > 0 && (
                    <span className="flex items-center justify-center size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold leading-none font-mono">
                      {count}
                    </span>
                  )}
                  {channelFilter === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Conversation items */}
          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              Array.from({ length: 5 }, (_, i) => `sk-${i}`).map((k) => (
                <div key={k} className="px-4 py-3 border-b border-white/[0.04]">
                  <Skeleton className="h-4 w-3/4 mb-2 rounded" />
                  <Skeleton className="h-3 w-full rounded" />
                </div>
              ))
            ) : filtered.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 gap-3"
                data-ocid="inbox.empty_state"
              >
                <div className="size-10 rounded-full bg-white/[0.04] flex items-center justify-center">
                  <Inbox className="size-5 text-muted-foreground/50" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    No conversations
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {search || channelFilter !== "All"
                      ? "Try adjusting your filters"
                      : "Replies will appear here"}
                  </p>
                </div>
              </div>
            ) : (
              filtered.map((conv, idx) => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  index={idx + 1}
                  isSelected={conv.id === selectedConversation?.id}
                  onClick={() => handleSelect(conv)}
                />
              ))
            )}
          </div>
        </div>

        {/* ── Right: thread panel ── */}
        <div
          className={cn(
            "flex-1 flex flex-col min-w-0",
            "max-md:w-full",
            mobileView === "list" ? "max-md:hidden" : "max-md:flex",
          )}
        >
          {selectedConversation ? (
            <ThreadPanel
              conversation={selectedConversation}
              onBack={handleBack}
            />
          ) : (
            <div
              className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-8"
              data-ocid="inbox.no_selection"
            >
              <div className="size-12 rounded-full bg-white/[0.04] flex items-center justify-center">
                <MessageCircle className="size-6 text-muted-foreground/30" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Select a conversation to view the thread
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Choose from the list on the left
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Conversation list item ───────────────────────────────────────────────────
function ConversationItem({
  conversation: conv,
  index,
  isSelected,
  onClick,
}: {
  conversation: Conversation;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const channelStyle = CHANNEL_STYLES[conv.channel];
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`inbox.item.${index}`}
      className={cn(
        "w-full text-left px-4 py-3 border-b border-white/[0.04] transition-colors duration-150 relative",
        isSelected
          ? "bg-primary/[0.08] border-l-2 border-l-primary"
          : "hover:bg-white/[0.03]",
        !conv.isRead && !isSelected && "bg-white/[0.02]",
      )}
    >
      {/* Unread indicator dot */}
      {!conv.isRead && (
        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 size-1.5 rounded-full bg-primary" />
      )}

      <div className={cn("flex flex-col gap-1.5", !conv.isRead && "pl-1")}>
        {/* Top row: name + time */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "text-sm truncate min-w-0",
              conv.isRead
                ? "font-medium text-foreground/80"
                : "font-semibold text-foreground",
            )}
          >
            {conv.contactName}
          </span>
          <span className="text-[10px] text-muted-foreground shrink-0 font-mono tabular-nums">
            {formatRelative(conv.timestamp)}
          </span>
        </div>

        {/* Middle row: channel badge + preview */}
        <div className="flex items-center gap-1.5 min-w-0">
          <Badge
            variant="outline"
            className={cn(
              "inline-flex items-center gap-0.5 text-[10px] py-0 px-1.5 shrink-0 h-4",
              channelStyle.badge,
            )}
          >
            {channelStyle.icon}
            {conv.channel}
          </Badge>
          <p
            className={cn(
              "text-xs truncate min-w-0",
              conv.isRead
                ? "text-muted-foreground"
                : "text-foreground/70 font-medium",
            )}
          >
            {conv.messagePreview}
          </p>
        </div>

        {/* Bottom row: sentiment badge */}
        {conv.sentiment && (
          <div className="flex items-center">
            <span className={SENTIMENT_STYLES[conv.sentiment]}>
              {conv.sentiment}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}

// ─── Thread panel ─────────────────────────────────────────────────────────────
function ThreadPanel({
  conversation: conv,
  onBack,
}: {
  conversation: Conversation;
  onBack: () => void;
}) {
  const sendReply = useSendReply();
  const [reply, setReply] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const channelStyle = CHANNEL_STYLES[conv.channel];
  const MAX_CHARS = 1000;

  const scrollKey = `${conv.id}:${conv.thread.length}`;
  const prevScrollKeyRef = useRef("");
  useEffect(() => {
    const changed = prevScrollKeyRef.current !== scrollKey;
    prevScrollKeyRef.current = scrollKey;
    messagesEndRef.current?.scrollIntoView({
      behavior: changed ? "smooth" : "instant",
    });
  });

  function handleSend() {
    const content = reply.trim();
    if (!content || sendReply.isPending || content.length > MAX_CHARS) return;
    sendReply.mutate({ conversationId: conv.id, content });
    setReply("");
    textareaRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
  }

  const charCount = reply.length;
  const isOverLimit = charCount > MAX_CHARS;

  return (
    <>
      {/* Thread header */}
      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center gap-3 shrink-0 bg-white/[0.02]">
        {/* Back button (mobile only) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="md:hidden size-8 shrink-0"
          aria-label="Back to conversations"
          data-ocid="inbox.back_button"
        >
          <ArrowLeft className="size-4" />
        </Button>

        {/* Avatar */}
        <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 ring-1 ring-primary/20">
          <User className="size-4 text-primary" />
        </div>

        {/* Contact info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-sm font-semibold text-foreground truncate">
              {conv.contactName}
            </p>
            {conv.sentiment && (
              <span className={SENTIMENT_STYLES[conv.sentiment]}>
                {conv.sentiment}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Badge
              variant="outline"
              className={cn(
                "inline-flex items-center gap-0.5 text-[10px] py-0 px-1.5 h-4",
                channelStyle.badge,
              )}
            >
              {channelStyle.icon}
              {conv.channel}
            </Badge>
            <span className="text-[10px] text-muted-foreground font-mono">
              {conv.thread.length} message{conv.thread.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3"
        data-ocid="inbox.thread"
      >
        {conv.thread.map((msg, idx) => (
          <MessageBubble key={msg.id} message={msg} index={idx + 1} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Reply composer */}
      <div
        className="px-4 py-3 border-t border-white/[0.06] bg-white/[0.01] shrink-0"
        data-ocid="inbox.reply_area"
      >
        <div className="flex flex-col gap-2">
          <Textarea
            ref={textareaRef}
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Reply via ${conv.channel}… (⌘↵ to send)`}
            className={cn(
              "text-sm resize-none min-h-[72px] max-h-40 bg-white/[0.03] border-white/[0.08] focus-visible:ring-primary/30",
              isOverLimit &&
                "border-destructive/50 focus-visible:ring-destructive/30",
            )}
            rows={3}
            data-ocid="inbox.reply_input"
          />
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground">
              <span className="font-mono">⌘↵</span> to send
            </p>
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "text-[10px] font-mono tabular-nums",
                  isOverLimit
                    ? "text-destructive"
                    : charCount > MAX_CHARS * 0.8
                      ? "text-amber-400"
                      : "text-muted-foreground",
                )}
              >
                {charCount}/{MAX_CHARS}
              </span>
              <Button
                size="sm"
                disabled={!reply.trim() || sendReply.isPending || isOverLimit}
                onClick={handleSend}
                data-ocid="inbox.send_button"
                className="gap-1.5 bg-primary hover:bg-primary/90"
              >
                <Send className="size-3.5" />
                {sendReply.isPending ? "Sending…" : "Send Reply"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Message bubble ───────────────────────────────────────────────────────────
function MessageBubble({
  message: msg,
  index,
}: {
  message: Message;
  index: number;
}) {
  const isAgent = msg.sender === "agent";
  return (
    <div
      className={cn("flex gap-2", isAgent ? "justify-end" : "justify-start")}
      data-ocid={`inbox.message.${index}`}
    >
      {!isAgent && (
        <div className="size-6 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0 mt-1 ring-1 ring-white/[0.08]">
          <User className="size-3 text-muted-foreground" />
        </div>
      )}
      <div
        className={cn(
          "max-w-sm rounded-2xl px-4 py-2.5 text-sm flex flex-col gap-1",
          isAgent
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "glass-card text-foreground rounded-bl-sm",
        )}
      >
        <p className="leading-relaxed">{msg.content}</p>
        <p
          className={cn(
            "text-[10px] self-end font-mono tabular-nums",
            isAgent ? "text-primary-foreground/55" : "text-muted-foreground",
          )}
        >
          {formatRelative(msg.timestamp)}
        </p>
      </div>
    </div>
  );
}
