import { useEffect, useState } from "react";
import { authService } from "../services/authService";
import {
  authSessionChangedEvent,
  authStorageKeys,
  storage,
} from "../../../services/storage";
import type {
  AuthUser,
  LoginCredentials,
  SignupCredentials,
} from "../types/auth.types";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = storage.get(authStorageKeys.user);
    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser) as AuthUser;
    } catch {
      storage.remove(authStorageKeys.user);
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function handleSessionExpired() {
      setUser(null);
      setError("Votre session a expiré. Veuillez vous reconnecter.");
    }

    window.addEventListener("auth:session-expired", handleSessionExpired);
    return () =>
      window.removeEventListener("auth:session-expired", handleSessionExpired);
  }, []);

  async function login(credentials: LoginCredentials) {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login(credentials);
      storage.set(authStorageKeys.user, JSON.stringify(response.user));
      storage.set(authStorageKeys.accessToken, response.session.accessToken);
      storage.set(authStorageKeys.refreshToken, response.session.refreshToken);
      setUser(response.user);
      window.dispatchEvent(new Event(authSessionChangedEvent));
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
      storage.set(authStorageKeys.user, JSON.stringify(response.user));
      storage.set(authStorageKeys.accessToken, response.session.accessToken);
      storage.set(authStorageKeys.refreshToken, response.session.refreshToken);
      setUser(response.user);
      window.dispatchEvent(new Event(authSessionChangedEvent));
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
      storage.remove(authStorageKeys.user);
      storage.remove(authStorageKeys.accessToken);
      storage.remove(authStorageKeys.refreshToken);
      setUser(null);
      window.dispatchEvent(new Event(authSessionChangedEvent));
      setIsLoading(false);
    }
  }

  return { user, isLoading, error, login, signup, logout };
}
