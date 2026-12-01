import type { UserSex } from "../../auth/types/auth.types";

export interface ProfileLocation {
  country: string;
  region: string;
  city: string;
}

export interface OwnProfile {
  id: string;
  firstName: string;
  lastName: string;
  sex: UserSex;
  bio: string | null;
  age: number;
  location: ProfileLocation | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  sex?: UserSex;
  bio?: string;
}
