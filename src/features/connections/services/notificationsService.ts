import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";

export type NotificationType =
  | "NEW_LIKE"
  | "CONNECTION_REQUEST"
  | "CONNECTION_ACCEPTED"
  | "NEW_MESSAGE";

export interface AppNotification {
  id: string;
  type: NotificationType;
  entityType: "USER" | "MATCH_ACTION" | "CONNECTION" | "MESSAGE";
  entityId: string;
  readAt: string | null;
  createdAt: string;
  actor: {
    userId: string;
    firstName: string | null;
    photoUrl: string | null;
  } | null;
}

export interface NotificationListResponse {
  data: AppNotification[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadCount: number;
  };
}

export const notificationsService = {
  list(page = 1, limit = 20) {
    return apiClient.get<NotificationListResponse>(endpoints.notifications.root, {
      params: { page, limit },
    });
  },

  getUnreadCount() {
    return apiClient.get<{ unreadCount: number }>(
      endpoints.notifications.unreadCount,
    );
  },

  markRead(notificationId: string) {
    return apiClient.patch<{ id: string; readAt: string }>(
      endpoints.notifications.markRead(notificationId),
    );
  },
};
