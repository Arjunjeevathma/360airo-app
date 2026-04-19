import { useQuery } from "@tanstack/react-query";
import type { DailyEngagement, DashboardStats } from "../types";
import { useBackend } from "./useBackend";

const MOCK_STATS: DashboardStats = {
  totalSent: 89210,
  totalOpened: 12450,
  totalReplied: 2340,
  meetingBookings: 187,
  deliverabilityPercent: 98.2,
};

const MOCK_ENGAGEMENT: DailyEngagement[] = [
  { date: "Apr 1", openCount: 62, replyCount: 18 },
  { date: "Apr 3", openCount: 88, replyCount: 24 },
  { date: "Apr 5", openCount: 74, replyCount: 21 },
  { date: "Apr 7", openCount: 110, replyCount: 33 },
  { date: "Apr 9", openCount: 95, replyCount: 29 },
  { date: "Apr 11", openCount: 118, replyCount: 42 },
  { date: "Apr 13", openCount: 82, replyCount: 27 },
  { date: "Apr 15", openCount: 105, replyCount: 38 },
  { date: "Apr 17", openCount: 124, replyCount: 45 },
  { date: "Apr 19", openCount: 98, replyCount: 36 },
];

export function useDashboardStats() {
  const { actor, isFetching } = useBackend();

  return useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_STATS;
      return MOCK_STATS;
    },
    enabled: true,
    initialData: MOCK_STATS,
  });
}

export function useEngagementTrend() {
  const { actor, isFetching } = useBackend();

  return useQuery<DailyEngagement[]>({
    queryKey: ["engagement-trend"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_ENGAGEMENT;
      return MOCK_ENGAGEMENT;
    },
    enabled: true,
    initialData: MOCK_ENGAGEMENT,
  });
}
