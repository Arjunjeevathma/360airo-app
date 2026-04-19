import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Fingerprint, Shield, Zap } from "lucide-react";

export function LoginPage() {
  const { login, isLoggingIn } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-2xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="glass-card rounded-2xl p-8" data-ocid="login.card">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/360airo-logo-transparent.dim_48x48.png"
                alt="360Airo"
                className="size-10 rounded-xl"
              />
              <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
                360Airo
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              AI-powered outreach, one dashboard.
            </p>
          </div>

          {/* Sign in */}
          <div className="mb-6">
            <h1 className="text-lg font-semibold text-foreground mb-1">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in with Internet Identity to access your workspace.
            </p>
          </div>

          <Button
            className="w-full gap-2"
            size="lg"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="login.submit_button"
          >
            <Fingerprint className="size-4" />
            {isLoggingIn
              ? "Opening Internet Identity…"
              : "Sign in with Internet Identity"}
          </Button>

          {/* Trust signals */}
          <div className="mt-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              <Shield className="size-3.5 shrink-0 text-primary" />
              <span>
                Secured by Internet Identity — no passwords, no phishing
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              <Zap className="size-3.5 shrink-0 text-primary" />
              <span>
                On-chain data — your pipeline data is fully owned by you
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={login}
            className="text-primary hover:underline transition-colors"
            data-ocid="login.register_link"
          >
            Create one free
          </button>
        </p>
      </div>
    </div>
  );
}
