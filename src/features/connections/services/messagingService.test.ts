// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { messagingService } from "./messagingService";

describe("messagingService", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("sends images as multipart form data without overriding the boundary header", async () => {
    localStorage.setItem("auth_token", "access-token");
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "message-1",
          conversationId: "conversation-1",
          senderId: "user-1",
          content: "Bonjour",
          hasImage: true,
          imageUrl: "https://storage.example/signed-image",
          createdAt: "2026-12-10T12:00:00.000Z",
        }),
        { headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    const image = new File(["image-bytes"], "photo.png", { type: "image/png" });

    await messagingService.sendImage("conversation-1", image, " Bonjour ");

    const request = fetchMock.mock.calls[0][1];
    const body = request?.body as FormData;
    expect(new Headers(request?.headers).get("Authorization")).toBe(
      "Bearer access-token",
    );
    expect(new Headers(request?.headers).get("Content-Type")).toBeNull();
    expect(body.get("file")).toBe(image);
    expect(body.get("caption")).toBe("Bonjour");
  });

  it("requests a stable page of conversation history", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          data: [],
          meta: { page: 2, limit: 50, total: 0, totalPages: 0 },
        }),
        { headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    await messagingService.getMessages("conversation-1", 2);

    const requestUrl = new URL(String(fetchMock.mock.calls[0][0]));
    expect(requestUrl.pathname).toBe(
      "/api/messaging/conversations/conversation-1/messages",
    );
    expect(requestUrl.searchParams.get("page")).toBe("2");
    expect(requestUrl.searchParams.get("limit")).toBe("50");
  });
});
