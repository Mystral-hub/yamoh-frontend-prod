export const authStorageKeys = {
  user: "auth_user",
  accessToken: "auth_token",
  refreshToken: "auth_refresh_token",
} as const;

export const authSessionChangedEvent = "auth:session-changed";

export const storage = {
  get(key: string): string | null {
    return localStorage.getItem(key);
  },
  set(key: string, value: string): void {
    localStorage.setItem(key, value);
  },
  remove(key: string): void {
    localStorage.removeItem(key);
  },
};
