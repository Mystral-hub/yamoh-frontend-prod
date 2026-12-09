import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { authService } from "../../features/auth/services/authService";
import type { AuthUser } from "../../features/auth/types/auth.types";
import {
  authSessionChangedEvent,
  authStorageKeys,
} from "../../services/storage";

function isAuthUser(value: unknown): value is AuthUser {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "email" in value &&
    (typeof value.email === "string" || value.email === null) &&
    "role" in value &&
    (value.role === "user" || value.role === "admin")
  );
}

function readStoredUser(): AuthUser | null {
  const accessToken = localStorage.getItem(authStorageKeys.accessToken);
  const refreshToken = localStorage.getItem(authStorageKeys.refreshToken);
  const serializedUser = localStorage.getItem(authStorageKeys.user);
  if (!accessToken || !refreshToken || !serializedUser) return null;

  try {
    const user: unknown = JSON.parse(serializedUser);
    if (isAuthUser(user)) return user;
  } catch {
    return null;
  }

  return null;
}

function useStoredUser(): { user: AuthUser | null; isValidating: boolean } {
  const [user, setUser] = useState(readStoredUser);
  const [isValidating, setIsValidating] = useState(() => readStoredUser() !== null);

  useEffect(() => {
    let validationActive = true;
    const updateUser = () => {
      validationActive = false;
      setIsValidating(false);
      setUser(readStoredUser());
    };
    const validateSession = async () => {
      const storedUser = readStoredUser();
      if (!storedUser) {
        setIsValidating(false);
        return;
      }

      try {
        const currentUser = await authService.me();
        if (!validationActive) return;
        localStorage.setItem(authStorageKeys.user, JSON.stringify(currentUser));
        setUser(currentUser);
      } catch {
        if (!validationActive) return;
        setUser(null);
      } finally {
        if (validationActive) setIsValidating(false);
      }
    };

    window.addEventListener(authSessionChangedEvent, updateUser);
    window.addEventListener("auth:session-expired", updateUser);
    window.addEventListener("storage", updateUser);
    void validateSession();

    return () => {
      window.removeEventListener(authSessionChangedEvent, updateUser);
      window.removeEventListener("auth:session-expired", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  return { user, isValidating };
}

export function RequireAuth() {
  const { user, isValidating } = useStoredUser();
  const location = useLocation();

  if (isValidating) return null;
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export function RequireRole({ role }: { role: AuthUser["role"] }) {
  const { user, isValidating } = useStoredUser();

  if (isValidating) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/discovery" replace />;

  return <Outlet />;
}
