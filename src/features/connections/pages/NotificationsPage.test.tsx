// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import NotificationsPage from "./NotificationsPage";
import {
  notificationsService,
  type AppNotification,
} from "../services/notificationsService";
import { createMessagingSocket } from "../services/realtimeService";
import type { Socket } from "socket.io-client";

vi.mock("../../../components/layout/AppHeader", () => ({
  default: () => <header />,
}));

vi.mock("../services/notificationsService", () => ({
  notificationsService: {
    list: vi.fn(),
    getUnreadCount: vi.fn(),
    markRead: vi.fn(),
  },
}));

vi.mock("../services/realtimeService", () => ({
  createMessagingSocket: vi.fn(),
}));

function LocationProbe() {
  const location = useLocation();
  return <output aria-label="Current route">{location.pathname}</output>;
}

const notification: AppNotification = {
  id: "notification-1",
  type: "CONNECTION_ACCEPTED",
  entityType: "CONNECTION",
  entityId: "connection-1",
  readAt: null,
  createdAt: "2026-12-10T10:00:00.000Z",
  actor: { userId: "other-user", firstName: "Amina", photoUrl: null },
};

function renderNotificationsPage() {
  return render(
    <MemoryRouter initialEntries={["/notifications"]}>
      <NotificationsPage />
      <LocationProbe />
    </MemoryRouter>,
  );
}

describe("NotificationsPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(notificationsService.list).mockResolvedValue({
      data: [notification],
      meta: {
        page: 1,
        limit: 20,
        total: 1,
        totalPages: 1,
        unreadCount: 1,
      },
    });
    vi.mocked(notificationsService.getUnreadCount).mockResolvedValue({
      unreadCount: 0,
    });
    vi.mocked(notificationsService.markRead).mockResolvedValue({
      id: notification.id,
      readAt: "2026-12-10T10:05:00.000Z",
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

  afterEach(() => cleanup());

  it("shows backend notifications and opens them after marking unread items as read", async () => {
    const user = userEvent.setup();
    renderNotificationsPage();

    expect(
      await screen.findByRole("heading", {
        name: "Votre demande a été acceptée",
      }),
    ).toBeTruthy();
    expect(screen.getByText("Amina a accepté votre demande. Votre conversation peut commencer.")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Ouvrir" }));

    expect(notificationsService.markRead).toHaveBeenCalledWith(notification.id);
    await waitFor(() =>
      expect(screen.getByLabelText("Current route")).toHaveProperty(
        "textContent",
        "/connections",
      ),
    );
  });
});
