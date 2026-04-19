import { V as useBackend, W as useQuery } from "./index-6k8koTuY.js";
const MOCK_CAMPAIGNS = [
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
    createdAt: Date.now() - 7 * 864e5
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
    createdAt: Date.now() - 14 * 864e5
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
    createdAt: Date.now() - 21 * 864e5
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
    createdAt: Date.now() - 3 * 864e5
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
    createdAt: Date.now() - 1 * 864e5
  }
];
function useCampaigns() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["campaigns"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_CAMPAIGNS;
      return MOCK_CAMPAIGNS;
    },
    enabled: true,
    initialData: MOCK_CAMPAIGNS
  });
}
function useCampaign(id) {
  const { data: campaigns } = useCampaigns();
  return (campaigns == null ? void 0 : campaigns.find((c) => c.id === id)) ?? null;
}
export {
  useCampaign as a,
  useCampaigns as u
};
