import { useState } from "react";
import { authService } from "../services/authService";
import { storage } from "../../../services/storage";
import type {
  AuthUser,
  LoginCredentials,
  SignupCredentials,
} from "../types/auth.types";

const authUserKey = "auth_user";
const authTokenKey = "auth_token";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = storage.get(authUserKey);
    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser) as AuthUser;
    } catch {
      storage.remove(authUserKey);
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login(credentials: LoginCredentials) {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login(credentials);
      storage.set(authUserKey, JSON.stringify(response.user));
      storage.set(authTokenKey, response.token);
      setUser(response.user);
      return response.user;
    } catch (caughtError) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Impossible de se connecter.";
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  }

  async function signup(credentials: SignupCredentials) {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.signup(credentials);
      storage.set(authUserKey, JSON.stringify(response.user));
      storage.set(authTokenKey, response.token);
      setUser(response.user);
      return response.user;
    } catch (caughtError) {
      const message =
        caughtError instanceof Error
          ? caughtError.message
          : "Impossible de créer le compte.";
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  }

  async function logout() {
    setIsLoading(true);
    setError(null);

    try {
      await authService.logout();
    } finally {
      storage.remove(authUserKey);
      storage.remove(authTokenKey);
      setUser(null);
      setIsLoading(false);
    }
  }

  return { user, isLoading, error, login, signup, logout };
}
