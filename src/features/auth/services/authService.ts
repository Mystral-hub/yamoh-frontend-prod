import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";
import type {
  AuthResponse,
  LoginCredentials,
  SignupCredentials,
} from "../types/auth.types";

export const authService = {
  login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient<AuthResponse>(`${endpoints.auth}/login`, {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  signup(credentials: SignupCredentials): Promise<AuthResponse> {
    return apiClient<AuthResponse>(`${endpoints.auth}/signup`, {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  logout(): Promise<void> {
    return apiClient<void>(`${endpoints.auth}/logout`, {
      method: "POST",
    });
  },
};
