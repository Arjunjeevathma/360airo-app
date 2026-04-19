import { useConversations } from "@/hooks/useInbox";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  ChevronRight,
  Cpu,
  Flame,
  Inbox,
  LayoutDashboard,
  List,
  Mail,
  Network,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

// ─── Nav structure ────────────────────────────────────────────────────────────

const NAV_GROUPS = [
  {
    label: "Workflow",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Inbox", href: "/inbox", icon: Inbox, badgeKey: "inbox" },
      { label: "Campaign Builder", href: "/campaigns/builder", icon: Sparkles },
    ],
  },
  {
    label: "Leads",
    items: [
      { label: "Email Lists", href: "/leads", icon: List },
      { label: "Pipeline", href: "/pipeline", icon: ChevronRight },
      { label: "Enrichment", href: "/enrichment", icon: Cpu },
    ],
  },
  {
    label: "Infrastructure",
    items: [
      { label: "Email Accounts", href: "/email-accounts", icon: Building2 },
      { label: "Warmup", href: "/warmup", icon: Flame },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "Campaigns", href: "/campaigns", icon: Mail },
      { label: "Prospects", href: "/prospects", icon: Users },
      { label: "Automations", href: "/automations", icon: Zap },
      { label: "Network", href: "/network", icon: Network },
    ],
  },
] as const;

const BOTTOM_ITEMS = [
  { label: "Settings", href: "/settings", icon: Settings },
] as const;

// ─── NavLink ──────────────────────────────────────────────────────────────────

function NavLink({
  href,
  icon: Icon,
  label,
  badge,
  active,
  onClick,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  badge?: number;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      to={href}
      onClick={onClick}
      data-ocid={`sidebar.nav.${label.toLowerCase().replace(/\s+/g, "_")}`}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm font-medium transition-all duration-150",
        active
          ? "bg-primary/10 text-primary sidebar-active-bar"
          : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
      )}
    >
      <Icon
        className={cn(
          "size-3.5 shrink-0 transition-colors",
          active
            ? "text-primary"
            : "text-muted-foreground group-hover:text-foreground",
        )}
      />
      <span className="flex-1 truncate text-[13px]">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground tabular-nums">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Link>
  );
}

// ─── CommandBar ───────────────────────────────────────────────────────────────

function CommandBar({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="sidebar.command_bar"
      className="flex w-full items-center gap-2 rounded-sm border border-white/8 bg-white/4 px-3 py-2 text-left transition-colors hover:bg-white/6 hover:border-white/12 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
      aria-label="Open command palette (⌘K)"
    >
      <Search className="size-3.5 shrink-0 text-muted-foreground" />
      <span className="flex-1 text-xs text-muted-foreground">
        Search or jump to…
      </span>
      <kbd className="flex items-center gap-0.5 rounded border border-white/10 bg-white/6 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
        <span>⌘</span>
        <span>K</span>
      </kbd>
    </button>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

export function Sidebar({ open, onClose }: SidebarProps) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { data: conversations } = useConversations();
  const unreadCount = conversations?.filter((c) => !c.isRead).length ?? 0;
  function isActive(href: string) {
    if (href === "/") return currentPath === "/";
    return currentPath.startsWith(href);
  }

  function getBadge(badgeKey?: string) {
    if (badgeKey === "inbox") return unreadCount;
    return undefined;
  }

  function handleCmdOpen() {
    // In a real app: open command palette overlay
    console.log("cmd-k triggered");
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          aria-hidden="true"
          role="presentation"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full w-[220px] flex-col border-r border-white/8 transition-transform duration-300 lg:relative lg:translate-x-0 lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        style={{ backgroundColor: "#0e0e12" }}
        data-ocid="sidebar.panel"
      >
        {/* Logo */}
        <div className="flex h-[52px] items-center justify-between px-3.5 border-b border-white/8 shrink-0">
          <Link
            to="/"
            className="flex items-center gap-2"
            data-ocid="sidebar.logo"
          >
            <div className="flex size-6 items-center justify-center rounded-md bg-primary/20 ring-1 ring-primary/30">
              <span className="font-mono text-[10px] font-bold text-primary">
                AI
              </span>
            </div>
            <span className="font-display text-[13px] font-semibold tracking-tight text-foreground">
              360Airo
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden rounded p-1 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close sidebar"
            data-ocid="sidebar.close_button"
          >
            <X className="size-3.5" />
          </button>
        </div>

        {/* ⌘K command search */}
        <div className="px-3 pt-3 pb-1 shrink-0">
          <CommandBar onClick={handleCmdOpen} />
        </div>

        {/* Categorized nav */}
        <nav
          className="flex flex-col gap-4 px-3 pt-3 pb-2 flex-1 overflow-y-auto scrollbar-thin"
          aria-label="Main navigation"
          data-ocid="sidebar.nav"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-0.5">
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                {group.label}
              </p>
              {group.items.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  badge={
                    "badgeKey" in item ? getBadge(item.badgeKey) : undefined
                  }
                  active={isActive(item.href)}
                  onClick={onClose}
                />
              ))}
            </div>
          ))}
        </nav>

        {/* Bottom: settings */}
        <div className="border-t border-white/8 px-3 py-3 flex flex-col gap-0.5 shrink-0">
          {BOTTOM_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={isActive(item.href)}
              onClick={onClose}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
