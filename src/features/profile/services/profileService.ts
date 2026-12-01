import { apiClient } from "../../../services/api/apiClient";
import { endpoints } from "../../../services/api/endpoints";
import type {
  OwnProfile,
  UpdateProfileRequest,
} from "../types/profile.types";

export const profileService = {
  getMe(): Promise<OwnProfile> {
    return apiClient.get<OwnProfile>(endpoints.profile.root);
  },

  updateMe(profile: UpdateProfileRequest): Promise<void> {
    return apiClient.patch<void>(endpoints.profile.root, profile);
  },
};
