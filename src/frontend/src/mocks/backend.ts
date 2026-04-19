import type { backendInterface, Campaign, Conversation, DashboardStats, DailyEngagement } from "../backend";
import { CampaignStatus, ChannelType, InboxChannel } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const mockCampaigns: Campaign[] = [
  {
    id: BigInt(1),
    name: "Q2 LinkedIn Outreach",
    status: CampaignStatus.active,
    channelType: ChannelType.linkedin,
    sendCount: BigInt(1240),
    openCount: BigInt(872),
    clickCount: BigInt(354),
    replyCount: BigInt(198),
    bookingCount: BigInt(42),
    createdAt: now - BigInt(7 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(2),
    name: "Cold Email – SaaS Founders",
    status: CampaignStatus.active,
    channelType: ChannelType.email,
    sendCount: BigInt(3400),
    openCount: BigInt(1870),
    clickCount: BigInt(610),
    replyCount: BigInt(290),
    bookingCount: BigInt(68),
    createdAt: now - BigInt(14 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(3),
    name: "WhatsApp Follow-up Sequence",
    status: CampaignStatus.scheduled,
    channelType: ChannelType.whatsapp,
    sendCount: BigInt(0),
    openCount: BigInt(0),
    clickCount: BigInt(0),
    replyCount: BigInt(0),
    bookingCount: BigInt(0),
    createdAt: now - BigInt(1 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(4),
    name: "SMB Discovery Calls",
    status: CampaignStatus.completed,
    channelType: ChannelType.calls,
    sendCount: BigInt(520),
    openCount: BigInt(520),
    clickCount: BigInt(0),
    replyCount: BigInt(310),
    bookingCount: BigInt(87),
    createdAt: now - BigInt(30 * 24 * 3600 * 1_000_000_000),
  },
  {
    id: BigInt(5),
    name: "SMS Re-engagement",
    status: CampaignStatus.paused,
    channelType: ChannelType.sms,
    sendCount: BigInt(980),
    openCount: BigInt(740),
    clickCount: BigInt(210),
    replyCount: BigInt(88),
    bookingCount: BigInt(19),
    createdAt: now - BigInt(10 * 24 * 3600 * 1_000_000_000),
  },
];

const mockConversations: Conversation[] = [
  {
    id: BigInt(1),
    contactName: "Sarah Mitchell",
    messagePreview: "Thanks for reaching out! I'd love to schedule a demo...",
    isRead: false,
    channel: InboxChannel.linkedin,
    timestamp: now - BigInt(10 * 60 * 1_000_000_000),
    thread: [
      { sender: "360Airo", content: "Hi Sarah, I noticed your team is scaling fast. Would a quick call be worthwhile?", timestamp: now - BigInt(2 * 3600 * 1_000_000_000) },
      { sender: "Sarah Mitchell", content: "Thanks for reaching out! I'd love to schedule a demo...", timestamp: now - BigInt(10 * 60 * 1_000_000_000) },
    ],
  },
  {
    id: BigInt(2),
    contactName: "James Ortega",
    messagePreview: "Can you send me more information about pricing?",
    isRead: true,
    channel: InboxChannel.email,
    timestamp: now - BigInt(2 * 3600 * 1_000_000_000),
    thread: [
      { sender: "360Airo", content: "Hi James, our platform automates your outreach at scale. Happy to walk you through it.", timestamp: now - BigInt(5 * 3600 * 1_000_000_000) },
      { sender: "James Ortega", content: "Can you send me more information about pricing?", timestamp: now - BigInt(2 * 3600 * 1_000_000_000) },
    ],
  },
  {
    id: BigInt(3),
    contactName: "Priya Sharma",
    messagePreview: "We're already using a competitor but open to switching...",
    isRead: false,
    channel: InboxChannel.whatsapp,
    timestamp: now - BigInt(4 * 3600 * 1_000_000_000),
    thread: [
      { sender: "Priya Sharma", content: "We're already using a competitor but open to switching...", timestamp: now - BigInt(4 * 3600 * 1_000_000_000) },
    ],
  },
];

const mockStats: DashboardStats = {
  totalSent: BigInt(6140),
  totalOpened: BigInt(4002),
  totalReplied: BigInt(886),
  meetingBookings: BigInt(216),
  deliverabilityPercent: 97.3,
};

const mockEngagement: DailyEngagement[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() - (6 - i) * 24 * 3600 * 1000).toISOString().slice(0, 10),
  openCount: BigInt(400 + Math.floor(Math.random() * 300)),
  replyCount: BigInt(80 + Math.floor(Math.random() * 80)),
}));

export const mockBackend: backendInterface = {
  getCampaigns: async () => mockCampaigns,
  getCampaignById: async (id) => mockCampaigns.find(c => c.id === id) ?? null,
  getCampaignsByStatus: async (status) => mockCampaigns.filter(c => c.status === status),
  createCampaign: async (name, status, channelType) => ({
    id: BigInt(99),
    name,
    status,
    channelType,
    sendCount: BigInt(0),
    openCount: BigInt(0),
    clickCount: BigInt(0),
    replyCount: BigInt(0),
    bookingCount: BigInt(0),
    createdAt: now,
  }),
  updateCampaignStatus: async () => true,
  getConversations: async () => mockConversations,
  getConversationById: async (id) => mockConversations.find(c => c.id === id) ?? null,
  markAsRead: async () => true,
  sendReply: async () => true,
  getAnalytics: async () => mockStats,
  getEngagementTrend: async () => mockEngagement,
};
