import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus, RefreshCw } from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface EmailAccount {
  id: string;
  email: string;
  provider: "Gmail" | "Outlook" | "SMTP";
  status: "Active" | "Inactive" | "Error";
  dailyLimit: number;
  sentToday: number;
  warmupStatus: "Active" | "Paused" | "Complete";
  warmupProgress: number;
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_ACCOUNTS: EmailAccount[] = [
  {
    id: "a1",
    email: "outreach@360airo.com",
    provider: "Gmail",
    status: "Active",
    dailyLimit: 500,
    sentToday: 342,
    warmupStatus: "Complete",
    warmupProgress: 100,
  },
  {
    id: "a2",
    email: "sales@360airo.com",
    provider: "Outlook",
    status: "Active",
    dailyLimit: 300,
    sentToday: 128,
    warmupStatus: "Active",
    warmupProgress: 72,
  },
  {
    id: "a3",
    email: "noreply@360airo.io",
    provider: "SMTP",
    status: "Inactive",
    dailyLimit: 200,
    sentToday: 0,
    warmupStatus: "Paused",
    warmupProgress: 35,
  },
];

// ─── Provider Icon ────────────────────────────────────────────────────────────
function ProviderIcon({ provider }: { provider: EmailAccount["provider"] }) {
  if (provider === "Gmail") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" role="img" aria-label="Gmail">
        <title>Gmail</title>
        <path
          d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
          fill="#EA4335"
        />
      </svg>
    );
  }
  if (provider === "Outlook") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        role="img"
        aria-label="Outlook"
      >
        <title>Outlook</title>
        <path
          d="M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88z"
          fill="#0078D4"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4" role="img" aria-label="SMTP">
      <title>SMTP</title>
      <path
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
        fill="currentColor"
        className="text-muted-foreground"
      />
    </svg>
  );
}

// ─── Status dot ───────────────────────────────────────────────────────────────
function StatusDot({ status }: { status: EmailAccount["status"] }) {
  const cfg: Record<EmailAccount["status"], { bg: string; label: string }> = {
    Active: { bg: "bg-accent", label: "Active" },
    Inactive: { bg: "bg-muted-foreground/40", label: "Inactive" },
    Error: { bg: "bg-destructive", label: "Error" },
  };
  const { bg, label } = cfg[status];
  return (
    <span className="flex items-center gap-1.5">
      <span
        className={`size-1.5 rounded-full ${bg} ${status === "Active" ? "pulse-live" : ""}`}
      />
      <span
        className={`text-xs ${status === "Active" ? "text-accent" : status === "Error" ? "text-destructive" : "text-muted-foreground"}`}
      >
        {label}
      </span>
    </span>
  );
}

// ─── Warmup badge ─────────────────────────────────────────────────────────────
function WarmupBadge({ status }: { status: EmailAccount["warmupStatus"] }) {
  const cfg: Record<EmailAccount["warmupStatus"], string> = {
    Active: "bg-primary/10 text-primary border-primary/20",
    Paused: "bg-muted/30 text-muted-foreground border-white/8",
    Complete: "bg-accent/10 text-accent border-accent/20",
  };
  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border uppercase tracking-wide ${cfg[status]}`}
    >
      {status}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EmailAccountsPage() {
  const [_accounts] = useState<EmailAccount[]>(MOCK_ACCOUNTS);

  return (
    <div className="flex flex-col gap-5" data-ocid="email_accounts.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
            Infrastructure
          </p>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Email Accounts
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            <span className="font-mono text-foreground">
              {_accounts.filter((a) => a.status === "Active").length}
            </span>{" "}
            active accounts connected
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          data-ocid="email_accounts.connect_button"
        >
          <Plus className="size-3.5" />
          Connect Account
        </Button>
      </div>

      {/* Summary strip */}
      <div
        className="grid grid-cols-3 gap-3"
        data-ocid="email_accounts.summary_strip"
      >
        {[
          {
            label: "Total Daily Capacity",
            value: _accounts
              .reduce((s, a) => s + a.dailyLimit, 0)
              .toLocaleString(),
            sub: "emails / day",
          },
          {
            label: "Sent Today",
            value: _accounts
              .reduce((s, a) => s + a.sentToday, 0)
              .toLocaleString(),
            sub: "across all accounts",
          },
          {
            label: "Warmup Active",
            value: String(
              _accounts.filter((a) => a.warmupStatus === "Active").length,
            ),
            sub: "accounts warming",
          },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
              {stat.label}
            </p>
            <p className="font-mono text-2xl font-bold text-foreground">
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Accounts table */}
      <div
        className="glass-card rounded-xl overflow-hidden"
        data-ocid="email_accounts.table"
      >
        <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Connected Accounts
          </h2>
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Refresh accounts"
            data-ocid="email_accounts.refresh_button"
          >
            <RefreshCw className="size-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/8 bg-muted/10">
                {[
                  "Email Address",
                  "Provider",
                  "Status",
                  "Daily Limit",
                  "Sent Today",
                  "Warmup",
                  "Actions",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-5 py-3 text-left text-[10px] font-medium text-muted-foreground uppercase tracking-widest whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {_accounts.map((account, idx) => {
                const usagePct = Math.round(
                  (account.sentToday / account.dailyLimit) * 100,
                );
                return (
                  <tr
                    key={account.id}
                    className="border-b border-white/5 last:border-0 hover:bg-muted/10 transition-smooth"
                    data-ocid={`email_accounts.item.${idx + 1}`}
                  >
                    {/* Email */}
                    <td className="px-5 py-4">
                      <span className="font-mono text-xs text-foreground font-medium">
                        {account.email}
                      </span>
                    </td>
                    {/* Provider */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <ProviderIcon provider={account.provider} />
                        <span className="text-muted-foreground">
                          {account.provider}
                        </span>
                      </div>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusDot status={account.status} />
                    </td>
                    {/* Daily limit */}
                    <td className="px-5 py-4">
                      <span className="font-mono text-foreground">
                        {account.dailyLimit.toLocaleString()}
                      </span>
                    </td>
                    {/* Sent today */}
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-1.5 min-w-[100px]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-foreground">
                            {account.sentToday.toLocaleString()}
                          </span>
                          <span className="text-muted-foreground font-mono text-[10px]">
                            {usagePct}%
                          </span>
                        </div>
                        <div className="h-1 rounded-full bg-muted/40 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${usagePct > 80 ? "bg-destructive" : usagePct > 60 ? "bg-chart-4" : "bg-primary"}`}
                            style={{ width: `${usagePct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    {/* Warmup status */}
                    <td className="px-5 py-4">
                      <WarmupBadge status={account.warmupStatus} />
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="text-xs text-primary hover:text-primary/80 transition-smooth px-2 py-1 rounded hover:bg-primary/10"
                          data-ocid={`email_accounts.edit_button.${idx + 1}`}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="text-xs text-destructive hover:text-destructive/80 transition-smooth px-2 py-1 rounded hover:bg-destructive/10"
                          data-ocid={`email_accounts.delete_button.${idx + 1}`}
                        >
                          Disconnect
                        </button>
                        <button
                          type="button"
                          className="text-muted-foreground hover:text-foreground transition-smooth p-1 rounded hover:bg-muted/30"
                          aria-label="More options"
                          data-ocid={`email_accounts.more_button.${idx + 1}`}
                        >
                          <MoreHorizontal className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
