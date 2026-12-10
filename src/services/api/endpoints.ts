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
  },
} as const;