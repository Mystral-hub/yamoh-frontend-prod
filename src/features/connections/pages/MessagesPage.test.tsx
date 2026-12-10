// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import MessagesPage from "./MessagesPage";
import {
  messagingService,
  type ConversationMessage,
  type ConversationSummary,
} from "../services/messagingService";
import { createMessagingSocket } from "../services/realtimeService";
import type { Socket } from "socket.io-client";

vi.mock("../../../components/layout/AppHeader", () => ({
  default: () => <header />,
}));

vi.mock("../services/messagingService", () => ({
  messagingService: {
    listConversations: vi.fn(),
    getMessages: vi.fn(),
    sendText: vi.fn(),
    sendImage: vi.fn(),
    markRead: vi.fn(),
    setReaction: vi.fn(),
    removeReaction: vi.fn(),
  },
}));

vi.mock("../services/realtimeService", () => ({
  createMessagingSocket: vi.fn(),
}));

const conversation: ConversationSummary = {
  id: "conversation-1",
  createdAt: "2026-12-10T10:00:00.000Z",
  updatedAt: "2026-12-10T10:00:00.000Z",
  closedAt: null,
  participant: {
    userId: "other-user",
    profile: {
      firstName: "Amina",
      lastName: "Example",
      photoUrl: null,
    },
  },
  lastReadAt: null,
  unreadCount: 0,
  lastMessage: null,
};

const secondConversation: ConversationSummary = {
  ...conversation,
  id: "conversation-2",
  participant: {
    userId: "new-contact",
    profile: {
      firstName: "Binta",
      lastName: "Example",
      photoUrl: null,
    },
  },
};

function renderMessagesPage(initialEntry = "/messages") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <MessagesPage />
    </MemoryRouter>,
  );
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

describe("MessagesPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem(
      "auth_user",
      JSON.stringify({ id: "current-user", email: "member@example.com" }),
    );
    vi.mocked(messagingService.listConversations).mockResolvedValue({
      data: [conversation],
      meta: { page: 1, limit: 50, total: 1, totalPages: 1 },
    });
    vi.mocked(messagingService.getMessages).mockResolvedValue({
      data: [],
      meta: { page: 1, limit: 50, total: 0, totalPages: 0 },
    });
    vi.mocked(messagingService.markRead).mockResolvedValue({
      conversationId: conversation.id,
      lastReadAt: "2026-12-10T10:00:00.000Z",
    });
    vi.mocked(createMessagingSocket).mockReturnValue({
      socket: {
        on: vi.fn(),
        off: vi.fn(),
        emit: vi.fn(),
        connected: false,
      } as unknown as Socket,
      disconnect: vi.fn(),
    });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("loads real conversations and sends a text message", async () => {
    const user = userEvent.setup();
    const sentMessage: ConversationMessage = {
      id: "message-1",
      conversationId: conversation.id,
      senderId: "current-user",
      content: "Bonjour Amina",
      hasImage: false,
      imageUrl: null,
      createdAt: "2026-12-10T10:01:00.000Z",
    };
    vi.mocked(messagingService.sendText).mockResolvedValue(sentMessage);

    renderMessagesPage();

    expect(await screen.findByRole("heading", { name: "Amina Example" })).toBeTruthy();
    expect(
      screen.queryByText("Ne partagez jamais d’informations sensibles ou d’argent."),
    ).toBeNull();
    await user.type(
      screen.getByRole("textbox", { name: "Écrire un message" }),
      "Bonjour Amina",
    );
    await user.click(screen.getByRole("button", { name: "Envoyer le message" }));

    expect(messagingService.sendText).toHaveBeenCalledWith(
      conversation.id,
      "Bonjour Amina",
    );
    expect(await screen.findAllByText("Bonjour Amina")).toHaveLength(2);
    await waitFor(() =>
      expect(messagingService.markRead).toHaveBeenCalledWith(conversation.id),
    );
  });

  it("opens the conversation requested by contact id in the URL", async () => {
    vi.mocked(messagingService.listConversations).mockResolvedValue({
      data: [conversation, secondConversation],
      meta: { page: 1, limit: 50, total: 2, totalPages: 1 },
    });

    renderMessagesPage("/messages?contact=new-contact");

    expect(
      await screen.findByRole("heading", { name: "Binta Example" }),
    ).toBeTruthy();
    await waitFor(() =>
      expect(messagingService.getMessages).toHaveBeenCalledWith(
        secondConversation.id,
      ),
    );
  });

  it("shows a pending message with a spinner before the API responds", async () => {
    const user = userEvent.setup();
    const request = deferred<ConversationMessage>();
    vi.mocked(messagingService.sendText).mockReturnValue(request.promise);
    renderMessagesPage();

    await screen.findByRole("heading", { name: "Amina Example" });
    const input = screen.getByRole("textbox", { name: "Écrire un message" });
    await user.type(input, "Envoyé immédiatement");
    await user.click(screen.getByRole("button", { name: "Envoyer le message" }));

    expect(await screen.findByText("Envoyé immédiatement")).toBeTruthy();
    expect(input).toHaveProperty("value", "");
    expect(
      screen.getByRole("status", { name: "Envoi du message" }),
    ).toBeTruthy();

    request.resolve({
      id: "message-pending",
      conversationId: conversation.id,
      senderId: "current-user",
      content: "Envoyé immédiatement",
      hasImage: false,
      imageUrl: null,
      createdAt: "2026-12-10T10:01:00.000Z",
    });

    await waitFor(() =>
      expect(
        screen.queryByRole("status", { name: "Envoi du message" }),
      ).toBeNull(),
    );
  });

  it("restores the draft when the message request fails", async () => {
    const user = userEvent.setup();
    vi.mocked(messagingService.sendText).mockRejectedValue(
      new Error("Échec de l’envoi"),
    );
    renderMessagesPage();

    await screen.findByRole("heading", { name: "Amina Example" });
    const input = screen.getByRole("textbox", { name: "Écrire un message" });
    await user.type(input, "À réessayer");
    await user.click(screen.getByRole("button", { name: "Envoyer le message" }));

    await waitFor(() => expect(input).toHaveProperty("value", "À réessayer"));
    expect(screen.queryByText("À réessayer")).toBeNull();
    expect(await screen.findByRole("alert")).toBeTruthy();
  });
});
