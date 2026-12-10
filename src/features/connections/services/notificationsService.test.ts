// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { notificationsService } from "./notificationsService";

describe("notificationsService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("loads the paginated notification contract", async () => {
    const responseBody = {
      data: [],
      meta: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        unreadCount: 0,
      },
    };
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify(responseBody), {
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(notificationsService.list()).resolves.toEqual(responseBody);

    const requestUrl = new URL(String(fetchMock.mock.calls[0][0]));
    expect(requestUrl.pathname).toBe("/api/notifications");
    expect(requestUrl.searchParams.get("page")).toBe("1");
    expect(requestUrl.searchParams.get("limit")).toBe("20");
  });

  it("marks the requested notification as read", async () => {
    const readAt = "2026-12-10T12:00:00.000Z";
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ id: "notification-1", readAt }), {
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      notificationsService.markRead("notification-1"),
    ).resolves.toEqual({ id: "notification-1", readAt });
    expect(String(fetchMock.mock.calls[0][0])).toContain(
      "/api/notifications/notification-1/read",
    );
    expect(fetchMock.mock.calls[0][1]?.method).toBe("PATCH");
  });
});
