import List   "mo:core/List";
import Time   "mo:core/Time";
import Types  "../types/campaigns-inbox-analytics";
import Common "../types/common";
import CIALib "../lib/campaigns-inbox-analytics";

mixin (
  campaigns            : List.List<Types.Campaign>,
  conversations        : List.List<Types.Conversation>,
  initNextCampaignId   : Nat,
  initNextConvoId      : Nat,
) {

  var nextCampaignId : Nat = initNextCampaignId;
  var nextConvoId    : Nat = initNextConvoId;

  // ── One-time seed on canister init ─────────────────────────────────────────
  // main.mo sets nextCampaignId=5 and nextConvoId=8 after seeding.
  // Guard: if campaigns list is still empty when this mixin loads, seed it.

  do {
    if (campaigns.isEmpty()) {
      let now = Time.now();
      CIALib.seedCampaigns(campaigns, now);
      CIALib.seedConversations(conversations, now);
    };
  };

  // ── Campaign API ───────────────────────────────────────────────────────────

  public shared func createCampaign(
    name        : Text,
    status      : Types.CampaignStatus,
    channelType : Types.ChannelType,
  ) : async Types.Campaign {
    let campaign = CIALib.createCampaign(campaigns, nextCampaignId, name, status, channelType);
    nextCampaignId += 1;
    campaign;
  };

  public query func getCampaigns() : async [Types.Campaign] {
    CIALib.getCampaigns(campaigns);
  };

  public query func getCampaignsByStatus(status : Types.CampaignStatus) : async [Types.Campaign] {
    CIALib.getCampaignsByStatus(campaigns, status);
  };

  public query func getCampaignById(id : Common.CampaignId) : async ?Types.Campaign {
    CIALib.getCampaignById(campaigns, id);
  };

  public shared func updateCampaignStatus(
    id     : Common.CampaignId,
    status : Types.CampaignStatus,
  ) : async Bool {
    CIALib.updateCampaignStatus(campaigns, id, status);
  };

  // ── Inbox API ──────────────────────────────────────────────────────────────

  public query func getConversations() : async [Types.Conversation] {
    CIALib.getConversations(conversations);
  };

  public query func getConversationById(id : Common.ConversationId) : async ?Types.Conversation {
    CIALib.getConversationById(conversations, id);
  };

  public shared func markAsRead(id : Common.ConversationId) : async Bool {
    CIALib.markAsRead(conversations, id);
  };

  public shared func sendReply(
    id      : Common.ConversationId,
    sender  : Text,
    content : Text,
  ) : async Bool {
    CIALib.sendReply(conversations, id, sender, content, Time.now());
  };

  // ── Analytics API ──────────────────────────────────────────────────────────

  public query func getAnalytics() : async Types.DashboardStats {
    CIALib.getAnalytics(campaigns);
  };

  public query func getEngagementTrend() : async [Types.DailyEngagement] {
    CIALib.getEngagementTrend(campaigns, Time.now());
  };
};
