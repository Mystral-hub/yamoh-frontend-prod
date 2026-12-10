export const endpoints = {
  health: "/health",

  auth: {
    signup: "/auth/signup",
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    me: "/auth/me",
  },

  profile: {
    root: "/profiles/me",
  },

  discovery: {
    root: "/discovery",
  },

  matching: {
    root: "/matching",
    discover: "/matching/discover",
    actions: "/matching/actions",
    likesReceived: "/matching/likes/received",
  },

  connections: {
    root: "/connections",
    requests: "/connections/requests",
    requestsReceived: "/connections/requests/received",
    requestsSent: "/connections/requests/sent",
    acceptRequest: (connectionId: string) =>
      `/connections/requests/${connectionId}/accept`,
    rejectRequest: (connectionId: string) =>
      `/connections/requests/${connectionId}/reject`,
    cancelRequest: (connectionId: string) =>
      `/connections/requests/${connectionId}`,
  },

  messaging: {
    conversations: "/messaging/conversations",
    messages: (conversationId: string) =>
      `/messaging/conversations/${conversationId}/messages`,
    images: (conversationId: string) =>
      `/messaging/conversations/${conversationId}/images`,
    markRead: (conversationId: string) =>
      `/messaging/conversations/${conversationId}/read`,
    reaction: (messageId: string) => `/messaging/messages/${messageId}/reaction`,
  },

  notifications: {
    root: "/notifications",
    unreadCount: "/notifications/unread-count",
    markRead: (notificationId: string) =>
      `/notifications/${notificationId}/read`,
  },
} as const;