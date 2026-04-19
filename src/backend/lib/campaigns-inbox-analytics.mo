import Array  "mo:core/Array";
import List   "mo:core/List";
import Text   "mo:core/Text";
import Time   "mo:core/Time";
import Types  "../types/campaigns-inbox-analytics";
import Common "../types/common";

module {

  // ── Campaign helpers ───────────────────────────────────────────────────────

  public func createCampaign(
    campaigns   : List.List<Types.Campaign>,
    nextId      : Nat,
    name        : Text,
    status      : Types.CampaignStatus,
    channelType : Types.ChannelType,
  ) : Types.Campaign {
    let campaign : Types.Campaign = {
      id           = nextId;
      name         = name;
      status       = status;
      channelType  = channelType;
      sendCount    = 0;
      openCount    = 0;
      replyCount   = 0;
      clickCount   = 0;
      bookingCount = 0;
      createdAt    = Time.now();
    };
    campaigns.add(campaign);
    campaign;
  };

  public func getCampaigns(
    campaigns : List.List<Types.Campaign>,
  ) : [Types.Campaign] {
    campaigns.toArray();
  };

  public func getCampaignsByStatus(
    campaigns : List.List<Types.Campaign>,
    status    : Types.CampaignStatus,
  ) : [Types.Campaign] {
    campaigns.toArray().filter(func(c : Types.Campaign) : Bool {
      c.status == status
    });
  };

  public func getCampaignById(
    campaigns : List.List<Types.Campaign>,
    id        : Common.CampaignId,
  ) : ?Types.Campaign {
    campaigns.find(func(c : Types.Campaign) : Bool { c.id == id });
  };

  public func updateCampaignStatus(
    campaigns : List.List<Types.Campaign>,
    id        : Common.CampaignId,
    status    : Types.CampaignStatus,
  ) : Bool {
    let idx = campaigns.findIndex(func(c : Types.Campaign) : Bool { c.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let c = campaigns.at(i);
        campaigns.put(i, { c with status = status });
        true;
      };
    };
  };

  // ── Inbox helpers ──────────────────────────────────────────────────────────

  public func getConversations(
    conversations : List.List<Types.Conversation>,
  ) : [Types.Conversation] {
    conversations.toArray();
  };

  public func getConversationById(
    conversations : List.List<Types.Conversation>,
    id            : Common.ConversationId,
  ) : ?Types.Conversation {
    conversations.find(func(c : Types.Conversation) : Bool { c.id == id });
  };

  public func markAsRead(
    conversations : List.List<Types.Conversation>,
    id            : Common.ConversationId,
  ) : Bool {
    let idx = conversations.findIndex(func(c : Types.Conversation) : Bool { c.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let c = conversations.at(i);
        conversations.put(i, { c with isRead = true });
        true;
      };
    };
  };

  public func sendReply(
    conversations : List.List<Types.Conversation>,
    id            : Common.ConversationId,
    sender        : Text,
    content       : Text,
    timestamp     : Common.Timestamp,
  ) : Bool {
    let idx = conversations.findIndex(func(c : Types.Conversation) : Bool { c.id == id });
    switch (idx) {
      case null { false };
      case (?i) {
        let c = conversations.at(i);
        let newMsg : Types.Message = { sender; content; timestamp };
        let updatedThread = c.thread.concat([newMsg]);
        let preview = truncate(content, 80);
        conversations.put(i, { c with
          thread         = updatedThread;
          messagePreview = preview;
          timestamp      = timestamp;
          isRead         = false;
        });
        true;
      };
    };
  };

  // ── Analytics helpers ──────────────────────────────────────────────────────

  public func getAnalytics(
    campaigns : List.List<Types.Campaign>,
  ) : Types.DashboardStats {
    let arr = campaigns.toArray();
    let totalSent     = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.sendCount });
    let totalOpened   = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.openCount });
    let totalReplied  = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.replyCount });
    let totalBookings = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.bookingCount });
    let deliverability : Float = if (totalSent == 0) { 98.5 } else {
      let sentF   = totalSent.toFloat();
      let openedF = totalOpened.toFloat();
      let base    = 98.5 - ((1.0 - openedF / sentF) * 5.0);
      if (base < 90.0) { 90.0 } else if (base > 99.5) { 99.5 } else { base };
    };
    {
      totalSent             = totalSent;
      totalOpened           = totalOpened;
      totalReplied          = totalReplied;
      meetingBookings       = totalBookings;
      deliverabilityPercent = deliverability;
    };
  };

  public func getEngagementTrend(
    campaigns : List.List<Types.Campaign>,
    now       : Common.Timestamp,
  ) : [Types.DailyEngagement] {
    let arr = campaigns.toArray();
    let totalOpened  = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.openCount });
    let totalReplied = arr.foldLeft(0, func(acc : Nat, c : Types.Campaign) : Nat { acc + c.replyCount });

    // Bell-curve weights across 7 days oldest→newest (sum = 100)
    let openWeights  : [Nat] = [8, 10, 14, 18, 20, 16, 14];
    let replyWeights : [Nat] = [6,  9, 13, 20, 22, 17, 13];

    let dayNs : Int = 86_400_000_000_000;

    Array.tabulate<Types.DailyEngagement>(7, func(i : Nat) : Types.DailyEngagement {
      let dayOffset : Int = (6 - i.toInt()) * dayNs;
      let dayTs     : Int = now - dayOffset;
      let secsTotal : Int = dayTs / 1_000_000_000;
      let date      = tsToDate(secsTotal);
      let opens     = (totalOpened  * openWeights[i])  / 100;
      let replies   = (totalReplied * replyWeights[i]) / 100;
      { date; openCount = opens; replyCount = replies };
    });
  };

  // ── Seed helpers ───────────────────────────────────────────────────────────

  /// Seed 5 realistic campaigns (ids 0–4). Called once on canister init.
  public func seedCampaigns(
    campaigns : List.List<Types.Campaign>,
    now       : Common.Timestamp,
  ) {
    let dayNs : Int = 86_400_000_000_000;

    type Seed = (Text, Types.CampaignStatus, Types.ChannelType, Nat, Nat, Nat, Nat, Nat);
    let seeds : [Seed] = [
      ("Q2 Enterprise Outreach",        #active,    #email,    4820, 1928, 386, 289, 9),
      ("LinkedIn SaaS Decision-Makers", #active,    #linkedin, 2340,  936, 187, 141, 7),
      ("WhatsApp Re-Engagement Drive",  #paused,    #whatsapp, 1105,  442,  88,  66, 5),
      ("May Cold Call Blitz",           #scheduled, #calls,       0,    0,   0,   0, 0),
      ("Q1 Email Follow-Up Series",     #completed, #email,    3200, 1280, 256, 192, 6),
    ];
    let offsets : [Int] = [-14, -10, -7, 2, -30];

    for ((i, (name, status, channel, sent, opens, replies, clicks, bookings)) in seeds.vals().enumerate()) {
      campaigns.add({
        id           = i;
        name         = name;
        status       = status;
        channelType  = channel;
        sendCount    = sent;
        openCount    = opens;
        replyCount   = replies;
        clickCount   = clicks;
        bookingCount = bookings;
        createdAt    = now + offsets[i] * dayNs;
      });
    };
  };

  /// Seed 8 realistic inbox conversations (ids 0–7). Called once on canister init.
  public func seedConversations(
    conversations : List.List<Types.Conversation>,
    now           : Common.Timestamp,
  ) {
    let minNs  : Int = 60_000_000_000;
    let hourNs : Int = 3_600_000_000_000;
    let dayNs  : Int = 86_400_000_000_000;

    type MsgSeed = (Text, Text, Int);
    type ConvoSeed = (Text, Types.InboxChannel, Bool, Int, [MsgSeed]);

    let seedData : [ConvoSeed] = [
      (
        "Sarah Chen", #email, false, -2 * hourNs,
        [
          ("Sarah Chen", "Hi, I saw your email about the 360Airo platform. We're currently evaluating outreach tools — can you tell me more about the analytics features?", -4 * hourNs),
          ("You", "Absolutely, Sarah! Our analytics give you real-time open rates, reply rates, and booking attribution across all channels. Happy to set up a quick demo.", -3 * hourNs),
          ("Sarah Chen", "That sounds interesting. We'd need multi-channel support too. Do you cover LinkedIn outreach?", -2 * hourNs),
        ]
      ),
      (
        "Marcus Webb", #linkedin, true, -1 * dayNs,
        [
          ("Marcus Webb", "Saw your LinkedIn message. We've been struggling with inbox chaos — how does 360Airo handle unified inbox across channels?", -26 * hourNs),
          ("You", "Great question, Marcus! 360Airo consolidates email, LinkedIn, WhatsApp and more into one smart inbox with full conversation history.", -25 * hourNs),
          ("Marcus Webb", "Interesting. What's the onboarding timeline? We need something live by end of quarter.", -24 * hourNs),
          ("You", "Typically 1-2 weeks for full setup. We can fast-track for your timeline — want to book a call?", -1 * dayNs),
        ]
      ),
      (
        "Priya Nair", #whatsapp, false, -30 * minNs,
        [
          ("You", "Hi Priya, following up on our WhatsApp outreach campaign. Did you get a chance to review the proposal we sent over?", -90 * minNs),
          ("Priya Nair", "Yes! The pricing looks good, but we need to understand the data security compliance side.", -60 * minNs),
          ("You", "We're SOC 2 Type II certified and GDPR compliant. I can send you our security whitepaper right now.", -30 * minNs),
        ]
      ),
      (
        "James Okonkwo", #email, true, -3 * dayNs,
        [
          ("James Okonkwo", "Just wanted to say the demo was really impressive. Our team loved the campaign builder. Sending this to our VP for sign-off.", -4 * dayNs),
          ("You", "Fantastic, James! Let me know if the VP has any questions — I'm happy to jump on a follow-up call anytime.", -3 * dayNs),
        ]
      ),
      (
        "Lisa Tran", #linkedin, false, -45 * minNs,
        [
          ("You", "Hi Lisa, I noticed you viewed our LinkedIn page. We help B2B teams book 3x more meetings with AI-powered outreach. Worth a quick chat?", -5 * hourNs),
          ("Lisa Tran", "Thanks for reaching out. We're in the middle of a vendor review. Can you send me a one-pager on 360Airo?", -45 * minNs),
        ]
      ),
      (
        "David Müller", #email, true, -5 * dayNs,
        [
          ("You", "Hi David, checking in on the trial access we set up last week. How has the experience been so far?", -7 * dayNs),
          ("David Müller", "Really good actually. The LinkedIn automation saved us hours already. Can we set daily send limits per channel?", -6 * dayNs),
          ("You", "Yes, fully configurable per channel and per rep. I'll send you the settings guide now.", -5 * dayNs),
          ("David Müller", "Perfect, that's exactly what we needed. We'll likely move forward with the team plan.", -5 * dayNs),
        ]
      ),
      (
        "Aisha Kamara", #whatsapp, false, -2 * hourNs,
        [
          ("Aisha Kamara", "Hey, got your WhatsApp message. We're a 50-person sales team. What's the pricing for that scale?", -3 * hourNs),
          ("You", "For a 50-seat team we offer our Growth plan at a great rate. Can I send you a tailored quote?", -2 * hourNs),
        ]
      ),
      (
        "Tom Eriksson", #email, true, -8 * dayNs,
        [
          ("Tom Eriksson", "Your cold email was actually pretty good — to the point. We're using a competitor but open to seeing what else is out there.", -10 * dayNs),
          ("You", "Appreciate the honesty, Tom! Happy to show you how we compare — most teams switching from competitors see 40% better reply rates.", -9 * dayNs),
          ("Tom Eriksson", "Send me a comparison doc and I'll share with the team.", -9 * dayNs),
          ("You", "Sending it over now. Also attaching a case study from a similar company in your space.", -8 * dayNs),
        ]
      ),
    ];

    for ((i, (contactName, channel, isRead, baseOffset, msgs)) in seedData.vals().enumerate()) {
      let thread : [Types.Message] = msgs.map<MsgSeed, Types.Message>(
        func((sndr, cntnt, offset) : MsgSeed) : Types.Message {
          { sender = sndr; content = cntnt; timestamp = now + offset }
        }
      );
      let preview = switch (thread.size()) {
        case 0 { "" };
        case n {
          truncate(thread[n - 1].content, 80);
        };
      };
      conversations.add({
        id             = i;
        contactName;
        channel;
        messagePreview = preview;
        timestamp      = now + baseOffset;
        isRead;
        thread;
      });
    };
  };

  // ── Private utilities ──────────────────────────────────────────────────────

  func truncate(s : Text, maxLen : Nat) : Text {
    if (s.size() <= maxLen) { s } else {
      let chars = s.toArray();
      Text.fromArray(chars.sliceToArray(0, maxLen)) # "…"
    };
  };

  func tsToDate(secs : Int) : Text {
    let days = secs / 86400;
    let z    = days + 719468;
    let era  = (if (z >= 0) { z } else { z - 146096 }) / 146097;
    let doe  = z - era * 146097;
    let yoe  = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y    = yoe + era * 400;
    let doy  = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp   = (5 * doy + 2) / 153;
    let d    = doy - (153 * mp + 2) / 5 + 1;
    let m    = if (mp < 10) { mp + 3 } else { mp - 9 };
    let yr   = if (m <= 2) { y + 1 } else { y };

    let yearStr  = yr.toText();
    let monthStr = if (m < 10) { "0" # m.toText() } else { m.toText() };
    let dayStr   = if (d < 10) { "0" # d.toText() } else { d.toText() };
    yearStr # "-" # monthStr # "-" # dayStr;
  };
};
