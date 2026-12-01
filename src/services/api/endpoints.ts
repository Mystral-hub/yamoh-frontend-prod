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
  },

  connections: {
    root: "/connections",
  },
} as const;