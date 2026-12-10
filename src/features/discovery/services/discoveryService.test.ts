// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { discoveryService } from "./discoveryService";

function jsonResponse(data: unknown): Response {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

describe("discoveryService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("requests paginated profiles and sends matching actions to their API routes", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          data: [],
          pagination: { page: 2, limit: 9, total: 0, hasMore: false },
        }),
      )
      .mockResolvedValueOnce(jsonResponse({ id: "action-1" }))
      .mockResolvedValueOnce(jsonResponse({ id: "connection-1" }));
    vi.stubGlobal("fetch", fetchMock);

    await discoveryService.discover(2, 9, "Amina");
    await discoveryService.setAction("user-2", "LIKED");
    await discoveryService.sendConnectionRequest("user-3");

    expect(String(fetchMock.mock.calls[0][0])).toContain(
      "/api/matching/discover?page=2&limit=9&name=Amina",
    );
    expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({
      targetUserId: "user-2",
      action: "LIKED",
    });
    expect(JSON.parse(String(fetchMock.mock.calls[2][1]?.body))).toEqual({
      receiverId: "user-3",
    });
  });
});
