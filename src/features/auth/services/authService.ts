
import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";
import { authStorageKeys } from "../../../services/storage";

import type {
  AuthResponse,
  LoginCredentials,
  SignupCredentials,
} from "../types/auth.types";

export const authService = {
  me(): Promise<{ id: string; email: string | null; role: "user" | "admin" }> {
    return apiClient.get(endpoints.auth.me);
  },

  login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>(endpoints.auth.login, credentials);
  },

  signup(credentials: SignupCredentials): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>(endpoints.auth.signup, credentials);
  },

  logout(): Promise<void> {
    const refreshToken = localStorage.getItem(authStorageKeys.refreshToken);
    if (!refreshToken) return Promise.resolve();

    return apiClient.post<void>(endpoints.auth.logout, { refreshToken });
  },
};
