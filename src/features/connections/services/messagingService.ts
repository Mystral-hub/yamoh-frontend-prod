import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";

export type MessageReactionType =
  | "THUMBS_UP"
  | "HEART"
  | "LAUGH"
  | "WOW"
  | "SAD"
  | "PRAY";

export interface MessageReaction {
  userId: string;
  type: MessageReactionType;
}

export interface ConversationMessage {
  id: string;
  conversationId: string;
  senderId: string;
  content: string | null;
  hasImage: boolean;
  imageUrl: string | null;
  imageMimeType?: string | null;
  imageSizeBytes?: number | null;
  createdAt: string;
  reactions?: MessageReaction[];
}

export interface ConversationSummary {
  id: string;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  participant: {
    userId: string;
    profile: {
      firstName: string;
      lastName: string;
      photoUrl: string | null;
    } | null;
  } | null;
  lastReadAt: string | null;
  unreadCount: number;
  lastMessage: Pick<
    ConversationMessage,
    "id" | "senderId" | "content" | "hasImage" | "imageUrl" | "createdAt"
  > | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadCount?: number;
  };
}

export const messagingService = {
  listConversations(page = 1, limit = 50) {
    return apiClient.get<PaginatedResponse<ConversationSummary>>(
      endpoints.messaging.conversations,
      { params: { page, limit } },
    );
  },

  getMessages(conversationId: string, page = 1, limit = 50) {
    return apiClient.get<PaginatedResponse<ConversationMessage>>(
      endpoints.messaging.messages(conversationId),
      { params: { page, limit } },
    );
  },

  sendText(conversationId: string, content: string) {
    return apiClient.post<ConversationMessage>(
      endpoints.messaging.messages(conversationId),
      { content },
    );
  },

  sendImage(conversationId: string, file: File, caption: string) {
    const formData = new FormData();
    formData.append("file", file);
    if (caption.trim()) formData.append("caption", caption.trim());
    return apiClient.post<ConversationMessage>(
      endpoints.messaging.images(conversationId),
      formData,
    );
  },

  markRead(conversationId: string) {
    return apiClient.patch<{ conversationId: string; lastReadAt: string }>(
      endpoints.messaging.markRead(conversationId),
    );
  },

  setReaction(messageId: string, type: MessageReactionType) {
    return apiClient.put<MessageReaction & { messageId: string }>(
      endpoints.messaging.reaction(messageId),
      { type },
    );
  },

  removeReaction(messageId: string) {
    return apiClient.delete<{ messageId: string; removed: boolean }>(
      endpoints.messaging.reaction(messageId),
    );
  },
};
