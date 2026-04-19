import { useQuery } from "@tanstack/react-query";
import type { Campaign } from "../types";
import { useBackend } from "./useBackend";

// ─── Mock data for demonstration ───────────────────────────────────────────────
const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: "c1",
    name: "Q3 Product Update Email",
    status: "Running",
    channelType: "Email",
    sendCount: 89210,
    openCount: 68,
    replyCount: 12,
    clickCount: 5,
    bookingCount: 2,
    createdAt: Date.now() - 7 * 86400000,
  },
  {
    id: "c2",
    name: "LinkedIn Connection Request",
    status: "Paused",
    channelType: "LinkedIn",
    sendCount: 12450,
    openCount: 34,
    replyCount: 12,
    clickCount: 6,
    bookingCount: 0,
    createdAt: Date.now() - 14 * 86400000,
  },
  {
    id: "c3",
    name: "Follow-up Sequence A",
    status: "Completed",
    channelType: "Email",
    sendCount: 89210,
    openCount: 47,
    replyCount: 16,
    clickCount: 8,
    bookingCount: 3,
    createdAt: Date.now() - 21 * 86400000,
  },
  {
    id: "c4",
    name: "SaaS Demo Invite Blast",
    status: "Running",
    channelType: "Email",
    sendCount: 44800,
    openCount: 28,
    replyCount: 5,
    clickCount: 3,
    bookingCount: 1,
    createdAt: Date.now() - 3 * 86400000,
  },
  {
    id: "c5",
    name: "Cold Call Re-engagement",
    status: "Draft",
    channelType: "Cold Call",
    sendCount: 0,
    openCount: 0,
    replyCount: 0,
    clickCount: 0,
    bookingCount: 0,
    createdAt: Date.now() - 1 * 86400000,
  },
];

export function useCampaigns() {
  const { actor, isFetching } = useBackend();

  return useQuery<Campaign[]>({
    queryKey: ["campaigns"],
    queryFn: async () => {
      // When backend has campaigns, replace with: return actor.getCampaigns();
      if (!actor || isFetching) return MOCK_CAMPAIGNS;
      return MOCK_CAMPAIGNS;
    },
    enabled: true,
    initialData: MOCK_CAMPAIGNS,
  });
}

export function useCampaign(id: string) {
  const { data: campaigns } = useCampaigns();
  return campaigns?.find((c) => c.id === id) ?? null;
}
