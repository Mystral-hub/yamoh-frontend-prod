// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import type { Socket } from "socket.io-client";
import ConnectionsPage from "./ConnectionsPage";
import {
  connectionsService,
  type ConnectionRecord,
} from "../services/connectionsService";
import { createMessagingSocket } from "../services/realtimeService";

vi.mock("../../../components/layout/AppHeader", () => ({
  default: () => <header />,
}));

vi.mock("../services/connectionsService", () => ({
  connectionsService: {
    listReceived: vi.fn(),
    listSent: vi.fn(),
    listAccepted: vi.fn(),
    acceptRequest: vi.fn(),
    rejectRequest: vi.fn(),
    cancelRequest: vi.fn(),
  },
}));

vi.mock("../services/realtimeService", () => ({
  createMessagingSocket: vi.fn(),
}));

const request: ConnectionRecord = {
  id: "connection-1",
  requesterId: "new-contact",
  receiverId: "current-user",
  status: "PENDING",
  createdAt: "2026-12-10T10:00:00.000Z",
  respondedAt: null,
  requester: {
    id: "new-contact",
    profile: {
      id: "profile-contact",
      firstName: "Amina",
      lastName: "Diallo",
    },
  },
  receiver: {
    id: "current-user",
    profile: {
      id: "profile-current",
      firstName: "Mystral",
      lastName: "Wanabi",
    },
  },
};

const acceptedConnection: ConnectionRecord = {
  ...request,
  status: "ACCEPTED",
  respondedAt: "2026-12-10T10:05:00.000Z",
};

function renderConnectionsPage() {
  return render(
    <MemoryRouter>
      <ConnectionsPage />
    </MemoryRouter>,
  );
}

describe("ConnectionsPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem(
      "auth_user",
      JSON.stringify({ id: "current-user", email: "member@example.com" }),
    );
    vi.mocked(connectionsService.listReceived).mockResolvedValue({
      data: [request],
    });
    vi.mocked(connectionsService.listSent).mockResolvedValue({ data: [] });
    vi.mocked(connectionsService.listAccepted).mockResolvedValue({
      data: [],
    });
    vi.mocked(connectionsService.acceptRequest).mockResolvedValue(
      acceptedConnection,
    );
    vi.mocked(connectionsService.rejectRequest).mockResolvedValue(request);
    vi.mocked(connectionsService.cancelRequest).mockResolvedValue({
      id: request.id,
      cancelled: true,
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

  it("loads real requests, accepts one and links to that contact's conversation", async () => {
    const user = userEvent.setup();
    renderConnectionsPage();

    expect(
      await screen.findByText("Amina Diallo"),
    ).toBeTruthy();
    expect(screen.queryByText("Alain · 28 ans")).toBeNull();

    await user.click(
      screen.getByRole("button", { name: "Accepter la demande de Amina Diallo" }),
    );

    expect(connectionsService.acceptRequest).toHaveBeenCalledWith(
      request.id,
    );
    const messageLink = await screen.findByRole("link", {
      name: /Envoyer un message/,
    });
    expect(messageLink.getAttribute("href")).toBe(
      "/messages?contact=new-contact",
    );
  });
});
