export interface AuthUser {
  id: string;
  email: string | null;
  role: "user" | "admin";
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export type UserSex = "FEMALE" | "MALE";

export interface SignupCredentials {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  sex: UserSex;
}

export interface AuthResponse {
  user: AuthUser;
  session: AuthSession;
}
