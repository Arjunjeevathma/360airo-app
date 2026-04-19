import List   "mo:core/List";
import Types  "types/campaigns-inbox-analytics";
import CIAMixin "mixins/campaigns-inbox-analytics-api";

actor {
  let campaigns     = List.empty<Types.Campaign>();
  let conversations = List.empty<Types.Conversation>();

  // nextCampaignId and nextConvoId are owned by the mixin (5 seed campaigns, 8 seed convos)
  include CIAMixin(campaigns, conversations, 5, 8);
};
