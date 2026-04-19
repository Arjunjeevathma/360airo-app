import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DailyEngagement {
    date: string;
    replyCount: bigint;
    openCount: bigint;
}
export type Timestamp = bigint;
export interface Message {
    content: string;
    sender: string;
    timestamp: Timestamp;
}
export interface Campaign {
    id: CampaignId;
    status: CampaignStatus;
    sendCount: bigint;
    channelType: ChannelType;
    name: string;
    createdAt: Timestamp;
    clickCount: bigint;
    replyCount: bigint;
    openCount: bigint;
    bookingCount: bigint;
}
export type CampaignId = bigint;
export interface Conversation {
    id: ConversationId;
    contactName: string;
    messagePreview: string;
    isRead: boolean;
    thread: Array<Message>;
    timestamp: Timestamp;
    channel: InboxChannel;
}
export interface DashboardStats {
    deliverabilityPercent: number;
    totalReplied: bigint;
    totalSent: bigint;
    totalOpened: bigint;
    meetingBookings: bigint;
}
export type ConversationId = bigint;
export enum CampaignStatus {
    scheduled = "scheduled",
    active = "active",
    completed = "completed",
    paused = "paused"
}
export enum ChannelType {
    sms = "sms",
    linkedin = "linkedin",
    calls = "calls",
    whatsapp = "whatsapp",
    email = "email"
}
export enum InboxChannel {
    linkedin = "linkedin",
    whatsapp = "whatsapp",
    email = "email"
}
export interface backendInterface {
    createCampaign(name: string, status: CampaignStatus, channelType: ChannelType): Promise<Campaign>;
    getAnalytics(): Promise<DashboardStats>;
    getCampaignById(id: CampaignId): Promise<Campaign | null>;
    getCampaigns(): Promise<Array<Campaign>>;
    getCampaignsByStatus(status: CampaignStatus): Promise<Array<Campaign>>;
    getConversationById(id: ConversationId): Promise<Conversation | null>;
    getConversations(): Promise<Array<Conversation>>;
    getEngagementTrend(): Promise<Array<DailyEngagement>>;
    markAsRead(id: ConversationId): Promise<boolean>;
    sendReply(id: ConversationId, sender: string, content: string): Promise<boolean>;
    updateCampaignStatus(id: CampaignId, status: CampaignStatus): Promise<boolean>;
}
