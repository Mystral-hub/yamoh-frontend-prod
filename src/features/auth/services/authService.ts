
import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";

import type {
  AuthResponse,
  LoginCredentials,
  SignupCredentials,
} from "../types/auth.types";

export const authService = {
  login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>(
      endpoints.auth.login,
      credentials,
    );
  },

  signup(credentials: SignupCredentials): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>(
      endpoints.auth.signup,
      credentials,
    );
  },

  logout(): Promise<void> {
    return apiClient.post<void>(endpoints.auth.logout);
  },
};
