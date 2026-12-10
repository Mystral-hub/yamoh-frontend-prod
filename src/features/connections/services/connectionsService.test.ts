// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { connectionsService } from "./connectionsService";

describe("connectionsService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("loads requests and calls the accept endpoint for the selected connection", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: [] }), {
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "connection-1" }), {
          headers: { "Content-Type": "application/json" },
        }),
      );
    vi.stubGlobal("fetch", fetchMock);

    await connectionsService.listReceived();
    await connectionsService.acceptRequest("connection-1");

    expect(String(fetchMock.mock.calls[0][0])).toContain(
      "/api/connections/requests/received",
    );
    expect(String(fetchMock.mock.calls[1][0])).toContain(
      "/api/connections/requests/connection-1/accept",
    );
    expect(fetchMock.mock.calls[1][1]?.method).toBe("PATCH");
  });
});
