import Common "common";

module {
  // ── Campaign ──────────────────────────────────────────────────────────────

  public type CampaignStatus = {
    #active;
    #paused;
    #scheduled;
    #completed;
  };

  public type ChannelType = {
    #email;
    #linkedin;
    #calls;
    #whatsapp;
    #sms;
  };

  public type Campaign = {
    id          : Common.CampaignId;
    name        : Text;
    status      : CampaignStatus;
    channelType : ChannelType;
    sendCount   : Nat;
    openCount   : Nat;
    replyCount  : Nat;
    clickCount  : Nat;
    bookingCount: Nat;
    createdAt   : Common.Timestamp;
  };

  // ── Inbox ─────────────────────────────────────────────────────────────────

  public type InboxChannel = {
    #email;
    #linkedin;
    #whatsapp;
  };

  public type Message = {
    sender    : Text;
    content   : Text;
    timestamp : Common.Timestamp;
  };

  public type Conversation = {
    id            : Common.ConversationId;
    contactName   : Text;
    channel       : InboxChannel;
    messagePreview: Text;
    timestamp     : Common.Timestamp;
    isRead        : Bool;
    thread        : [Message];
  };

  // ── Analytics ─────────────────────────────────────────────────────────────

  public type DashboardStats = {
    totalSent            : Nat;
    totalOpened          : Nat;
    totalReplied         : Nat;
    meetingBookings      : Nat;
    deliverabilityPercent: Float;
  };

  public type DailyEngagement = {
    date       : Text;   // ISO date string e.g. "2026-04-19"
    openCount  : Nat;
    replyCount : Nat;
  };
};
