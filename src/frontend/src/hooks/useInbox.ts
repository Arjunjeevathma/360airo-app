import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Conversation, SentimentType } from "../types";
import { useBackend } from "./useBackend";

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv1",
    contactName: "Sarah Chen",
    channel: "Email",
    messagePreview:
      "Hi, I saw your outreach and I'm interested in learning more about your platform.",
    timestamp: Date.now() - 1800000,
    isRead: false,
    sentiment: "Positive",
    thread: [
      {
        id: "m1",
        content:
          "Hi Sarah, I wanted to reach out about how 360Airo can streamline your sales outreach and help your SDR team close more pipeline this quarter.",
        timestamp: Date.now() - 86400000,
        sender: "agent",
      },
      {
        id: "m2",
        content:
          "Hi, I saw your outreach and I'm interested in learning more about your platform. Can we schedule a call?",
        timestamp: Date.now() - 1800000,
        sender: "contact",
      },
    ],
  },
  {
    id: "conv2",
    contactName: "Marcus Williams",
    channel: "LinkedIn",
    messagePreview:
      "Thanks for connecting! Would love to learn more about your AI capabilities.",
    timestamp: Date.now() - 3600000,
    isRead: false,
    sentiment: "Curious",
    thread: [
      {
        id: "m3",
        content:
          "Hi Marcus, connecting to share how 360Airo drives 3x more replies for SDR teams through AI-personalized sequences.",
        timestamp: Date.now() - 7200000,
        sender: "agent",
      },
      {
        id: "m4",
        content:
          "Thanks for connecting! Would love to learn more about your AI capabilities.",
        timestamp: Date.now() - 3600000,
        sender: "contact",
      },
    ],
  },
  {
    id: "conv3",
    contactName: "Priya Nair",
    channel: "Email",
    messagePreview: "Can we schedule a demo for next Thursday at 2pm?",
    timestamp: Date.now() - 7200000,
    isRead: true,
    sentiment: "Positive",
    thread: [
      {
        id: "m5",
        content:
          "Hi Priya, following up on my earlier message about 360Airo's outbound automation suite.",
        timestamp: Date.now() - 172800000,
        sender: "agent",
      },
      {
        id: "m6",
        content:
          "That sounds great! Can we schedule a demo for next Thursday at 2pm?",
        timestamp: Date.now() - 86400000,
        sender: "contact",
      },
      {
        id: "m6b",
        content:
          "Absolutely! I'll send a calendar invite for Thursday 2pm. Looking forward to it.",
        timestamp: Date.now() - 7200000,
        sender: "agent",
      },
    ],
  },
  {
    id: "conv4",
    contactName: "James O'Brien",
    channel: "Email",
    messagePreview:
      "We already use a competitor but I'm open to a comparison call.",
    timestamp: Date.now() - 14400000,
    isRead: true,
    sentiment: "Negative",
    thread: [
      {
        id: "m7",
        content:
          "James, many teams switching from legacy tools see 40% better response rates with 360Airo. Would love to show you the difference.",
        timestamp: Date.now() - 86400000,
        sender: "agent",
      },
      {
        id: "m8",
        content:
          "We already use a competitor but I'm open to a comparison call.",
        timestamp: Date.now() - 14400000,
        sender: "contact",
      },
    ],
  },
  {
    id: "conv5",
    contactName: "Emily Tran",
    channel: "LinkedIn",
    messagePreview: "Interesting! Let me share this with my VP of Sales.",
    timestamp: Date.now() - 28800000,
    isRead: true,
    sentiment: "Curious",
    thread: [
      {
        id: "m9",
        content:
          "Emily, thought you'd find this relevant for your team's Q4 pipeline push. 360Airo can help you hit quota with less manual work.",
        timestamp: Date.now() - 172800000,
        sender: "agent",
      },
      {
        id: "m10",
        content: "Interesting! Let me share this with my VP of Sales.",
        timestamp: Date.now() - 28800000,
        sender: "contact",
      },
    ],
  },
  {
    id: "conv6",
    contactName: "Ravi Patel",
    channel: "WhatsApp",
    messagePreview: "Just saw the demo video you sent. Very impressive!",
    timestamp: Date.now() - 5400000,
    isRead: false,
    sentiment: "Positive",
    thread: [
      {
        id: "m11",
        content:
          "Hi Ravi, sharing a quick 2-min demo of 360Airo. Let me know what you think!",
        timestamp: Date.now() - 10800000,
        sender: "agent",
      },
      {
        id: "m12",
        content:
          "Just saw the demo video you sent. Very impressive! How much does it cost?",
        timestamp: Date.now() - 5400000,
        sender: "contact",
      },
    ],
  },
  {
    id: "conv7",
    contactName: "Natalie Brooks",
    channel: "WhatsApp",
    messagePreview:
      "We're evaluating tools right now. Can you send a proposal?",
    timestamp: Date.now() - 43200000,
    isRead: true,
    sentiment: "Negative",
    thread: [
      {
        id: "m13",
        content:
          "Natalie, following up — our Q4 pricing promotion ends this week. Happy to put together a custom proposal for your team.",
        timestamp: Date.now() - 86400000,
        sender: "agent",
      },
      {
        id: "m14",
        content: "We're evaluating tools right now. Can you send a proposal?",
        timestamp: Date.now() - 43200000,
        sender: "contact",
      },
    ],
  },
];

export function useConversations() {
  const { actor, isFetching } = useBackend();

  return useQuery<Conversation[]>({
    queryKey: ["conversations"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_CONVERSATIONS;
      return MOCK_CONVERSATIONS;
    },
    enabled: true,
    initialData: MOCK_CONVERSATIONS,
  });
}

export function useConversation(id: string) {
  const { data: conversations } = useConversations();
  return conversations?.find((c) => c.id === id) ?? null;
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return id;
    },
    onSuccess: (id) => {
      queryClient.setQueryData<Conversation[]>(
        ["conversations"],
        (prev) =>
          prev?.map((c) => (c.id === id ? { ...c, isRead: true } : c)) ?? [],
      );
    },
  });
}

export function useSendReply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      conversationId,
      content,
    }: {
      conversationId: string;
      content: string;
    }) => {
      return { conversationId, content };
    },
    onSuccess: ({ conversationId, content }) => {
      const newMessage = {
        id: `msg-${Date.now()}`,
        content,
        timestamp: Date.now(),
        sender: "agent" as const,
      };
      queryClient.setQueryData<Conversation[]>(
        ["conversations"],
        (prev) =>
          prev?.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  thread: [...c.thread, newMessage],
                  messagePreview: content,
                  timestamp: Date.now(),
                }
              : c,
          ) ?? [],
      );
    },
  });
}

export type { SentimentType };
