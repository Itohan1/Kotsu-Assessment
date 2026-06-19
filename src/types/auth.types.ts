export type KycStatus =
  | "pending"
  | "verified"
  | "rejected"
  | (string & {});

export interface User {
  id: number;
  name: string;
  email: string;
  balanceNgn: number;
  kycStatus: KycStatus;
  verified?: boolean;
  /** Data/remote URL for the user's profile photo. */
  avatarUrl?: string;
}

/** Whether a user can sign in (login) or must onboard (create a PIN). */
export type AuthMode = "login" | "create";

/* ----------------------------- API contracts ----------------------------- */

export interface EmailCheckRequest {
  email: string;
}

export interface EmailCheckResponse {
  ok: boolean;
  exists: boolean;
}

export interface LoginRequest {
  email: string;
  pin: string;
}

export interface SetPinRequest {
  email: string;
  pin: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface MeResponse {
  user: User;
}

export interface LogoutResponse {
  success: boolean;
}
