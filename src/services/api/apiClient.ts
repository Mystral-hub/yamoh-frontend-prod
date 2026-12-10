import { endpoints } from "./endpoints";
import { authSessionChangedEvent, authStorageKeys } from "../storage";

const configuredApiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3000/api"
).replace(/\/+$/, "");
const API_BASE_URL = configuredApiBaseUrl.endsWith("/api")
  ? configuredApiBaseUrl
  : `${configuredApiBaseUrl}/api`;
export const apiBaseUrl = API_BASE_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
};

interface AuthResponse {
  user: {
    id: string;
    email: string | null;
    role: "user" | "admin";
  };
  session: {
    accessToken: string;
    refreshToken: string;
    expiresAt: number | null;
  } | null;
}

let refreshRequest: Promise<string> | null = null;
const authEndpoints = new Set<string>([
  endpoints.auth.login,
  endpoints.auth.signup,
  endpoints.auth.refresh,
  endpoints.auth.logout,
]);

function isAuthResponse(value: unknown): value is AuthResponse {
  if (typeof value !== "object" || value === null || !("user" in value)) {
    return false;
  }

  const { user, session } = value as {
    user?: unknown;
    session?: unknown;
  };
  if (
    typeof user !== "object" ||
    user === null ||
    !("id" in user) ||
    typeof user.id !== "string" ||
    !("email" in user) ||
    (user.email !== null && typeof user.email !== "string") ||
    !("role" in user) ||
    (user.role !== "user" && user.role !== "admin")
  ) {
    return false;
  }

  return (
    typeof session === "object" &&
    session !== null &&
    "accessToken" in session &&
    typeof session.accessToken === "string" &&
    session.accessToken.length > 0 &&
    "refreshToken" in session &&
    typeof session.refreshToken === "string" &&
    session.refreshToken.length > 0 &&
    "expiresAt" in session &&
    (session.expiresAt === null ||
      (typeof session.expiresAt === "number" &&
        Number.isFinite(session.expiresAt)))
  );
}

async function readResponse(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;

  const contentType = response.headers.get("content-type");
  return contentType?.includes("application/json")
    ? response.json()
    : response.text();
}

function getErrorMessage(data: unknown): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data
  ) {
    return String(data.message);
  }
  return "Une erreur est survenue.";
}

function createUrl(
  endpoint: string,
  params?: RequestOptions["params"],
): URL {
  const url = new URL(`${API_BASE_URL}${endpoint}`, window.location.origin);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) url.searchParams.set(key, String(value));
    });
  }
  return url;
}

async function send(
  endpoint: string,
  options: RequestOptions,
  accessToken?: string,
): Promise<Response> {
  const { params, ...fetchOptions } = options;
  const headers = new Headers(fetchOptions.headers);
  if (
    typeof fetchOptions.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  return fetch(createUrl(endpoint, params).toString(), {
    ...fetchOptions,
    headers,
  });
}

function clearAuthentication(): void {
  localStorage.removeItem(authStorageKeys.user);
  localStorage.removeItem(authStorageKeys.accessToken);
  localStorage.removeItem(authStorageKeys.refreshToken);
  window.dispatchEvent(new Event("auth:session-expired"));
}

async function refreshAccessToken(): Promise<string> {
  if (refreshRequest) return refreshRequest;

  const refreshToken = localStorage.getItem(authStorageKeys.refreshToken);
  if (!refreshToken) {
    clearAuthentication();
    throw new ApiError("Votre session a expiré. Veuillez vous reconnecter.", 401);
  }

  const pendingRequest = (async () => {
    const response = await send(
      endpoints.auth.refresh,
      {
        method: "POST",
        body: JSON.stringify({ refreshToken }),
      },
    );
    const data = await readResponse(response);

    if (!response.ok) {
      throw new ApiError(getErrorMessage(data), response.status, data);
    }
    if (!isAuthResponse(data) || !data.session) {
      throw new ApiError("Réponse de renouvellement de session invalide.", 502, data);
    }

    localStorage.setItem(authStorageKeys.accessToken, data.session.accessToken);
    localStorage.setItem(authStorageKeys.refreshToken, data.session.refreshToken);
    localStorage.setItem(authStorageKeys.user, JSON.stringify(data.user));
    window.dispatchEvent(new Event(authSessionChangedEvent));
    return data.session.accessToken;
  })();

  refreshRequest = pendingRequest;
  try {
    return await pendingRequest;
  } catch (error) {
    clearAuthentication();
    throw error;
  } finally {
    if (refreshRequest === pendingRequest) refreshRequest = null;
  }
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const accessToken =
    localStorage.getItem(authStorageKeys.accessToken) ?? undefined;
  let response = await send(endpoint, options, accessToken);

  if (response.status === 401 && accessToken && !authEndpoints.has(endpoint)) {
    const refreshedToken = await refreshAccessToken();
    response = await send(endpoint, options, refreshedToken);
    if (response.status === 401) clearAuthentication();
  }

  const data = await readResponse(response);
  if (!response.ok) {
    throw new ApiError(getErrorMessage(data), response.status, data);
  }

  return data as T;
}

export const apiClient = {
  get<T>(endpoint: string, options?: RequestOptions) {
    return request<T>(endpoint, {
      ...options,
      method: "GET",
    });
  },

  post<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return request<T>(endpoint, {
      ...options,
      method: "POST",
      body: serializeBody(body),
    });
  },

  patch<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: serializeBody(body),
    });
  },

  put<T>(endpoint: string, body?: unknown, options?: RequestOptions) {
    return request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: serializeBody(body),
    });
  },

  delete<T>(endpoint: string, options?: RequestOptions) {
    return request<T>(endpoint, {
      ...options,
      method: "DELETE",
    });
  },
};

function serializeBody(body: unknown): BodyInit | undefined {
  if (body === undefined) return undefined;
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    return body;
  }
  return JSON.stringify(body);
}
