import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthMode, AuthResponse, User } from "@/types/auth.types";
import { nameFromEmail } from "@/utils";
import type { RootState } from "../store";

/**
 * - `booting`: we have a stored token and are validating it via `/me`.
 * - `authenticated`: session is active.
 * - `unauthenticated`: no/invalid session.
 */
export type AuthStatus = "booting" | "authenticated" | "unauthenticated";

interface AuthState {
  user: User | null;
  token: string | null;
  status: AuthStatus;
  /** Email captured on the first step, carried into the PIN step. */
  pendingEmail: string | null;
  /** Whether the pending email should log in or onboard. */
  authMode: AuthMode | null;
  /** True when browsing without an account (no token, demo data only). */
  isGuest: boolean;
  /** True right after authenticating, until the address step is completed. */
  pendingOnboarding: boolean;
  /** User preference: receive push/email notifications. */
  notificationsEnabled: boolean;
  /** True once a guest has provided an email + PIN (finished sign-up). */
  signedUp: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: "unauthenticated",
  pendingEmail: null,
  authMode: null,
  isGuest: false,
  pendingOnboarding: false,
  notificationsEnabled: true,
  signedUp: false,
};

/** Accounts that should always appear KYC-approved (demo/test accounts). */
const ALWAYS_VERIFIED_EMAILS = new Set(["ada@kotsu.test"]);

/** Force KYC approval for known test accounts, otherwise return as-is. */
const applyKycOverride = (user: User): User =>
  ALWAYS_VERIFIED_EMAILS.has(user.email.trim().toLowerCase())
    ? { ...user, kycStatus: "verified", verified: true }
    : user;

/**
 * Normalise a user returned by the API. The test backend returns a fixed
 * "Ada" placeholder (name + a bogus "pending"/verified KYC) for every account,
 * so only the real Ada test account keeps it. Everyone else gets a name
 * derived from their email and an unverified KYC status (they haven't actually
 * requested verification yet), which drives the "complete your KYC" prompts.
 */
const normalizeUser = (user: User): User => {
  if (ALWAYS_VERIFIED_EMAILS.has(user.email.trim().toLowerCase())) {
    return applyKycOverride(user);
  }
  const derived = nameFromEmail(user.email);
  return {
    ...user,
    name: derived || user.name,
    kycStatus: "unverified",
    verified: false,
  };
};

/** Demo user shown when exploring the app as a guest. */
const GUEST_USER: User = {
  id: 0,
  name: "Guest",
  email: "guest@kotsu.test",
  balanceNgn: 4250000,
  kycStatus: "unverified",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Restore a token from storage at startup and validate it via `/me`. */
    restoreSession: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      state.status = "booting";
    },
    /** Store the email + intent before navigating to the PIN step. */
    setAuthIntent: (
      state,
      action: PayloadAction<{ email: string; mode: AuthMode }>,
    ) => {
      state.pendingEmail = action.payload.email;
      state.authMode = action.payload.mode;
    },
    clearAuthIntent: (state) => {
      state.pendingEmail = null;
      state.authMode = null;
    },
    /** Apply a successful login/onboarding response. */
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      state.token = action.payload.token;
      state.user = normalizeUser(action.payload.user);
      state.status = "authenticated";
      state.pendingEmail = null;
      state.authMode = null;
      state.isGuest = false;
      state.pendingOnboarding = true;
    },
    /** Set the user after a successful `/me` rehydration. */
    setSessionUser: (state, action: PayloadAction<User>) => {
      state.user = normalizeUser(action.payload);
      state.status = "authenticated";
      state.isGuest = false;
      // A restored session skips the post-auth onboarding step.
      state.pendingOnboarding = false;
    },
    /** Enter the app as a guest with demo data and no token. */
    continueAsGuest: (state) => {
      state.user = GUEST_USER;
      state.token = null;
      state.status = "authenticated";
      state.pendingEmail = null;
      state.authMode = null;
      state.isGuest = true;
      state.pendingOnboarding = true;
      state.signedUp = false;
    },
    /** Mark the post-auth address step as completed. */
    completeOnboarding: (state) => {
      state.pendingOnboarding = false;
    },
    /** Toggle the notifications preference. */
    setNotifications: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload;
    },
    /** Store the email a guest enters while finishing sign-up. */
    setUserEmail: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user = { ...state.user, email: action.payload };
      }
    },
    /** Mark that the guest has provided email + PIN (finished sign-up). */
    markSignedUp: (state) => {
      state.signedUp = true;
    },
    /**
     * Promote a verified guest (existing email confirmed via OTP) into a
     * signed-in user: drop the guest flag and finish onboarding so the
     * dashboard renders the full signed-in experience.
     */
    markSignedIn: (state) => {
      state.isGuest = false;
      state.status = "authenticated";
      state.pendingOnboarding = false;
      state.signedUp = true;
      // No /me data without a token, so derive a display name from the email
      // (e.g. "john.doe@x.com" -> "John Doe") instead of leaving it as "Guest".
      if (state.user && (!state.user.name || state.user.name === "Guest")) {
        const derived = nameFromEmail(state.user.email);
        if (derived) state.user = { ...state.user, name: derived };
      }
    },
    /** Update editable profile fields (name and avatar) from the More page. */
    updateProfile: (
      state,
      action: PayloadAction<{
        firstName: string;
        lastName: string;
        avatarUrl?: string;
      }>,
    ) => {
      if (state.user) {
        const fullName = `${action.payload.firstName} ${action.payload.lastName}`.trim();
        state.user = {
          ...state.user,
          name: fullName || state.user.name,
          ...(action.payload.avatarUrl !== undefined
            ? { avatarUrl: action.payload.avatarUrl }
            : {}),
        };
      }
    },
    /** Flag the current user as KYC-verified (hides the KYC prompts). */
    setKycVerified: (state) => {
      if (state.user) {
        state.user = {
          ...state.user,
          kycStatus: "verified",
          verified: true,
        };
      }
    },
    /**
     * Apply the details captured during the guest sign-up flow: set the user's
     * real name, start them with a zero balance, and flag KYC as requested
     * (pending review) since they just submitted their verification details.
     */
    finalizeSignup: (
      state,
      action: PayloadAction<{ firstName: string; lastName: string }>,
    ) => {
      if (state.user) {
        const fullName = `${action.payload.firstName} ${action.payload.lastName}`.trim();
        state.user = {
          ...state.user,
          name: fullName,
          balanceNgn: 0,
          kycStatus: "pending",
          verified: false,
        };
      }
    },
    /** Clear the session (also reset by the root reducer). */
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "unauthenticated";
      state.pendingEmail = null;
      state.authMode = null;
      state.isGuest = false;
      state.pendingOnboarding = false;
      state.signedUp = false;
    },
  },
});

export const {
  restoreSession,
  setAuthIntent,
  clearAuthIntent,
  setCredentials,
  setSessionUser,
  continueAsGuest,
  completeOnboarding,
  setNotifications,
  setUserEmail,
  markSignedUp,
  markSignedIn,
  updateProfile,
  setKycVerified,
  finalizeSignup,
  logout,
} = authSlice.actions;

export default authSlice.reducer;

export const selectAuth = (state: RootState) => state.auth;
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectAuthStatus = (state: RootState) => state.auth.status;
export const selectIsGuest = (state: RootState) => state.auth.isGuest;
export const selectPendingOnboarding = (state: RootState) =>
  state.auth.pendingOnboarding;
export const selectNotificationsEnabled = (state: RootState) =>
  state.auth.notificationsEnabled;
export const selectSignedUp = (state: RootState) => state.auth.signedUp;
