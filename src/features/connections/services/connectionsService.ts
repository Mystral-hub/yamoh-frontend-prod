import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";

export interface ConnectionProfile {
  id: string;
  firstName: string;
  lastName: string;
}

export interface ConnectionMember {
  id: string;
  profile: ConnectionProfile | null;
}

export interface ConnectionRecord {
  id: string;
  requesterId: string;
  receiverId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  createdAt: string;
  respondedAt: string | null;
  requester: ConnectionMember;
  receiver: ConnectionMember;
}

interface ConnectionListResponse {
  data: ConnectionRecord[];
}

export const connectionsService = {
  listReceived() {
    return apiClient.get<ConnectionListResponse>(
      endpoints.connections.requestsReceived,
    );
  },

  listSent() {
    return apiClient.get<ConnectionListResponse>(
      endpoints.connections.requestsSent,
    );
  },

  listAccepted() {
    return apiClient.get<ConnectionListResponse>(endpoints.connections.root);
  },

  acceptRequest(connectionId: string) {
    return apiClient.patch<ConnectionRecord>(
      endpoints.connections.acceptRequest(connectionId),
    );
  },

  rejectRequest(connectionId: string) {
    return apiClient.patch<ConnectionRecord>(
      endpoints.connections.rejectRequest(connectionId),
    );
  },

  cancelRequest(connectionId: string) {
    return apiClient.delete<{ id: string; cancelled: boolean }>(
      endpoints.connections.cancelRequest(connectionId),
    );
  },
};
