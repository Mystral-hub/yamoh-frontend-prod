import type { UserSex } from "../../auth/types/auth.types";

export type RelationshipIntent =
  | "SERIOUS_RELATIONSHIP"
  | "LONG_TERM"
  | "MARRIAGE"
  | "CASUAL_DATING"
  | "FRIENDSHIP";

export interface DiscoveryLocation {
  country: string;
  region: string;
  city: string;
}

export interface DiscoveryPhoto {
  id: string;
  url: string;
  isPrimary?: boolean;
}

export interface SuggestedProfile {
  profileId: string;
  userId: string;
  firstName: string;
  age: number;
  sex: UserSex;
  profession: string | null;
  relationshipIntent: RelationshipIntent | null;
  languages: string[];
  location: DiscoveryLocation | null;
  ethnicOrigin: string | null;
  interests: string[];
  personalizedScore: number;
  mutualScore: number;
  photo: DiscoveryPhoto | null;
}

export interface ReceivedLike {
  profileId: string;
  userId: string;
  firstName: string;
  age: number;
  profession: string | null;
  location: DiscoveryLocation | null;
  photo: DiscoveryPhoto | null;
  likedAt: string;
}

export interface DiscoverResponse {
  data: SuggestedProfile[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

export type MatchAction = "LIKED" | "SKIPPED";
