import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { LoginPage } from "@/pages/LoginPage";
import {
  Outlet,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

interface RouterContext {
  isAuthenticated: boolean;
  isInitializing: boolean;
}

// Lazy-load pages
const DashboardPage = lazy(() =>
  import("@/pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
const CampaignsPage = lazy(() =>
  import("@/pages/CampaignsPage").then((m) => ({ default: m.CampaignsPage })),
);
const CampaignDetailPage = lazy(() =>
  import("@/pages/CampaignDetailPage").then((m) => ({
    default: m.CampaignDetailPage,
  })),
);
const InboxPage = lazy(() =>
  import("@/pages/InboxPage").then((m) => ({ default: m.InboxPage })),
);
const AnalyticsPage = lazy(() =>
  import("@/pages/AnalyticsPage").then((m) => ({ default: m.AnalyticsPage })),
);
const CampaignBuilderPage = lazy(() =>
  import("@/pages/CampaignBuilderPage").then((m) => ({
    default: m.CampaignBuilderPage,
  })),
);
const PipelinePage = lazy(() => import("@/pages/PipelinePage"));
const LeadsPage = lazy(() => import("@/pages/LeadsPage"));
const EnrichmentPage = lazy(() => import("@/pages/EnrichmentPage"));
const EmailAccountsPage = lazy(() => import("@/pages/EmailAccountsPage"));
const WarmupPage = lazy(() => import("@/pages/WarmupPage"));

const SKELETON_ITEMS = ["a", "b", "c", "d"];

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-2">
      <Skeleton className="h-7 w-48 rounded" />
      <div className="grid grid-cols-4 gap-3">
        {SKELETON_ITEMS.map((k) => (
          <Skeleton key={k} className="h-24 rounded" />
        ))}
      </div>
      <Skeleton className="h-56 rounded" />
    </div>
  );
}

function StubPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-3 py-16 items-center text-center">
      <div className="size-10 rounded-md bg-primary/10 flex items-center justify-center mb-2">
        <span className="text-primary text-lg">⚡</span>
      </div>
      <h1 className="text-xl font-display font-semibold text-foreground">
        {title}
      </h1>
      <p className="text-muted-foreground text-sm max-w-xs">
        This section is coming soon. Stay tuned for updates.
      </p>
    </div>
  );
}

// Root route
const createRootRoute = createRootRouteWithContext<RouterContext>();
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Login
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// Authenticated layout
const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app",
  beforeLoad: ({ context }) => {
    if (context.isInitializing) return;
    if (!context.isAuthenticated) {
      throw redirect({ to: "/login" });
    }
  },
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

// ─── Routes ──────────────────────────────────────────────────────────────────

const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/",
  component: DashboardPage,
});

const campaignsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/campaigns",
  component: CampaignsPage,
});

const campaignDetailRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/campaigns/$id",
  component: CampaignDetailPage,
});

const campaignBuilderRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/campaigns/builder",
  component: CampaignBuilderPage,
});

const inboxRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/inbox",
  component: InboxPage,
});

const inboxDetailRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/inbox/$id",
  component: InboxPage,
});

const analyticsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/analytics",
  component: AnalyticsPage,
});

// New routes
const pipelineRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/pipeline",
  component: PipelinePage,
});

const leadsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/leads",
  component: LeadsPage,
});

const enrichmentRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/enrichment",
  component: EnrichmentPage,
});

const emailAccountsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/email-accounts",
  component: EmailAccountsPage,
});

const warmupRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/warmup",
  component: WarmupPage,
});

// Legacy stubs
const prospectsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/prospects",
  component: () => <StubPage title="Prospects" />,
});

const automationsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/automations",
  component: () => <StubPage title="Automations" />,
});

const networkRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/network",
  component: () => <StubPage title="Network" />,
});

const settingsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: "/settings",
  component: () => <StubPage title="Settings" />,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  appRoute.addChildren([
    dashboardRoute,
    campaignBuilderRoute,
    campaignsRoute,
    campaignDetailRoute,
    inboxRoute,
    inboxDetailRoute,
    analyticsRoute,
    pipelineRoute,
    leadsRoute,
    enrichmentRoute,
    emailAccountsRoute,
    warmupRoute,
    prospectsRoute,
    automationsRoute,
    networkRoute,
    settingsRoute,
  ]),
]);

export const router = createRouter({
  routeTree,
  context: { isAuthenticated: false, isInitializing: true },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
