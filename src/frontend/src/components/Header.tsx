import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import {
  Bell,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Settings,
  User,
} from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
  pageTitle?: string;
}

export function Header({ onMenuToggle, pageTitle }: HeaderProps) {
  const { isAuthenticated, isLoggingIn, login, logout, principalText } =
    useAuth();

  const principalShort = principalText
    ? `${principalText.slice(0, 5)}…${principalText.slice(-3)}`
    : null;

  const displayTitle = pageTitle ?? "Dashboard";

  return (
    <header
      className="sticky top-0 z-30 flex h-[52px] items-center gap-3 border-b border-white/8 px-4 shrink-0"
      style={{ backgroundColor: "#0e0e12" }}
      data-ocid="header"
    >
      {/* Hamburger (mobile) */}
      <button
        type="button"
        onClick={onMenuToggle}
        className="lg:hidden rounded p-1.5 text-muted-foreground hover:bg-white/6 hover:text-foreground transition-colors"
        aria-label="Toggle sidebar"
        data-ocid="header.menu_toggle"
      >
        <Menu className="size-4" />
      </button>

      {/* Page title */}
      <h1
        className={cn(
          "text-sm font-semibold text-foreground tracking-tight",
          "hidden sm:block",
        )}
      >
        {displayTitle}
      </h1>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          data-ocid="header.notifications_button"
          className="relative size-8 text-muted-foreground hover:text-foreground hover:bg-white/6"
        >
          <Bell className="size-3.5" />
          {/* Live dot */}
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary pulse-live" />
        </Button>

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                data-ocid="header.user_menu"
                className={cn(
                  "flex items-center gap-1.5 rounded-sm px-2 py-1.5",
                  "text-sm font-medium text-foreground",
                  "hover:bg-white/6 transition-colors",
                  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                )}
              >
                <Avatar className="size-6">
                  <AvatarFallback className="bg-primary/20 text-primary text-[10px] font-bold">
                    JS
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-[12px] font-semibold leading-none text-foreground">
                    John Smith
                  </span>
                  <span className="text-[10px] text-muted-foreground leading-none mt-0.5">
                    {principalShort ?? "Admin"}
                  </span>
                </div>
                <ChevronDown className="size-3 text-muted-foreground hidden sm:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-44 border-white/8"
              data-ocid="header.user_dropdown"
            >
              <DropdownMenuItem
                data-ocid="header.profile_link"
                className="text-xs"
              >
                <User className="size-3.5 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                data-ocid="header.settings_link"
                className="text-xs"
              >
                <Settings className="size-3.5 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={logout}
                className="text-destructive focus:text-destructive text-xs"
                data-ocid="header.logout_button"
              >
                <LogOut className="size-3.5 mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            size="sm"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="header.login_button"
            className="gap-1.5 h-7 text-xs"
          >
            <LogIn className="size-3" />
            {isLoggingIn ? "Signing in…" : "Sign in"}
          </Button>
        )}
      </div>
    </header>
  );
}
