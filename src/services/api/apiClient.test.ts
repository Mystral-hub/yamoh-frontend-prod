// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiClient } from "./apiClient";
import { authService } from "../../features/auth/services/authService";
import { profileService } from "../../features/profile/services/profileService";

const authResponse = {
  user: { id: "user-1", email: "member@example.com", role: "user" },
  session: {
    accessToken: "fresh-access",
    refreshToken: "fresh-refresh",
    expiresAt: 1_900_000_000,
  },
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("apiClient access-token renewal", () => {
  beforeEach(() => {
    localStorage.setItem("auth_token", "expired-access");
    localStorage.setItem("auth_refresh_token", "stored-refresh");
    localStorage.setItem("auth_user", JSON.stringify(authResponse.user));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("rotates the refresh token and retries the original request once", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({ message: "Unauthorized" }, 401))
      .mockResolvedValueOnce(jsonResponse(authResponse))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(apiClient.get("/profiles/me")).resolves.toEqual({ ok: true });

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({
      refreshToken: "stored-refresh",
    });
    expect(new Headers(fetchMock.mock.calls[2][1]?.headers).get("Authorization"))
      .toBe("Bearer fresh-access");
    expect(localStorage.getItem("auth_token")).toBe("fresh-access");
    expect(localStorage.getItem("auth_refresh_token")).toBe("fresh-refresh");
  });

  it("clears the stored session when the refresh token is rejected", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({ message: "Unauthorized" }, 401))
      .mockResolvedValueOnce(jsonResponse({ message: "Invalid refresh token" }, 401));
    vi.stubGlobal("fetch", fetchMock);

    await expect(apiClient.get("/profiles/me")).rejects.toMatchObject({
      name: "ApiError",
      status: 401,
      message: "Invalid refresh token",
    } satisfies Partial<ApiError>);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem("auth_token")).toBeNull();
    expect(localStorage.getItem("auth_refresh_token")).toBeNull();
    expect(localStorage.getItem("auth_user")).toBeNull();
  });

  it("sends the refresh token when logging out", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(null, { status: 204 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await authService.logout();

    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      refreshToken: "stored-refresh",
    });
  });

  it("uses the current-profile endpoint and sends supported profile updates", async () => {
    const profile = {
      id: "profile-1",
      firstName: "Amina",
      lastName: "Example",
      sex: "FEMALE",
      bio: "Music and travel.",
      age: 31,
      location: { country: "Cameroun", region: "Littoral", city: "Douala" },
      createdAt: "2026-11-29T00:00:00.000Z",
      updatedAt: "2026-11-29T00:00:00.000Z",
    };
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse(profile))
      .mockResolvedValueOnce(jsonResponse(profile));
    vi.stubGlobal("fetch", fetchMock);

    await expect(profileService.getMe()).resolves.toEqual(profile);
    await profileService.updateMe({
      firstName: "Amina",
      lastName: "Example",
      sex: "FEMALE",
      bio: "Music and travel.",
    });

    expect(String(fetchMock.mock.calls[0][0])).toContain("/api/profiles/me");
    expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({
      firstName: "Amina",
      lastName: "Example",
      sex: "FEMALE",
      bio: "Music and travel.",
    });
  });
});
