import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";
import type {
  DiscoverResponse,
  MatchAction,
  ReceivedLike,
} from "../types/discovery.types";

export const discoveryService = {
  discover(page = 1, limit = 9, name = ""): Promise<DiscoverResponse> {
    return apiClient.get<DiscoverResponse>(endpoints.matching.discover, {
      params: { page, limit, ...(name.trim() ? { name: name.trim() } : {}) },
    });
  },

  receivedLikes(): Promise<{ data: ReceivedLike[] }> {
    return apiClient.get<{ data: ReceivedLike[] }>(
      endpoints.matching.likesReceived,
    );
  },

  setAction(targetUserId: string, action: MatchAction): Promise<unknown> {
    return apiClient.post(endpoints.matching.actions, {
      targetUserId,
      action,
    });
  },

  sendConnectionRequest(receiverId: string): Promise<unknown> {
    return apiClient.post(endpoints.connections.requests, { receiverId });
  },
};
