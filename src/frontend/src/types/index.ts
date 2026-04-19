// ─── Domain IDs ────────────────────────────────────────────────────────────────
export type CampaignId = string;
export type ConversationId = string;
export type MessageId = string;
export type Timestamp = number;

// ─── Enums ──────────────────────────────────────────────────────────────────────
export type CampaignStatus = "Running" | "Paused" | "Completed" | "Draft";
export type ChannelType = "Email" | "LinkedIn" | "SMS" | "Cold Call";
export type InboxChannel = "Email" | "LinkedIn" | "WhatsApp";
export type SentimentType = "Positive" | "Negative" | "Curious";

// ─── Core Types ─────────────────────────────────────────────────────────────────
export interface Campaign {
  id: CampaignId;
  name: string;
  status: CampaignStatus;
  channelType: ChannelType;
  sendCount: number;
  openCount: number;
  replyCount: number;
  clickCount: number;
  bookingCount: number;
  createdAt: Timestamp;
}

export interface Message {
  id: MessageId;
  content: string;
  timestamp: Timestamp;
  sender: "contact" | "agent";
}

export interface Conversation {
  id: ConversationId;
  contactName: string;
  channel: InboxChannel;
  messagePreview: string;
  timestamp: Timestamp;
  isRead: boolean;
  sentiment?: SentimentType;
  thread: Message[];
}

export interface DashboardStats {
  totalSent: number;
  totalOpened: number;
  totalReplied: number;
  meetingBookings: number;
  deliverabilityPercent: number;
}

export interface DailyEngagement {
  date: string;
  openCount: number;
  replyCount: number;
}

// ─── Nav Types ──────────────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

// ─── Dashboard Pro Max Types ─────────────────────────────────────────────────
export interface MetricPoint {
  date: string;
  value: number;
}

export interface SparklineData {
  label: string;
  value: string;
  rawValue: number;
  delta: string;
  deltaPositive: boolean;
  points: MetricPoint[];
  icon: string;
}

export interface HeatmapCell {
  hour: number;
  day: number;
  intensity: number; // 0-1
}

export interface AiStrategySuggestion {
  title: string;
  description: string;
  score: number;
  channel: ChannelType;
  estimatedReplies: number;
}

// ─── Campaign Builder Node Types ─────────────────────────────────────────────
export type NodeType =
  | "trigger_visit"
  | "trigger_reply"
  | "trigger_open"
  | "action_email"
  | "action_linkedin"
  | "action_ai_generate"
  | "action_wait"
  | "action_tag"
  | "condition_sentiment"
  | "condition_opened";

export interface BuilderNode {
  id: string;
  type: NodeType;
  label: string;
  description: string;
  x: number;
  y: number;
}

export interface NodeConnection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  label?: string;
}
