import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

/** Format an amount in Naira (₦) with grouped thousands. */
export const formatNgn = (amount: number): string =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount);

/** First name, for friendly greetings. */
export const firstName = (fullName: string): string =>
  fullName.trim().split(/\s+/)[0] ?? fullName;

/** Initial letter for avatars. */
export const initials = (fullName: string): string =>
  firstName(fullName).charAt(0).toUpperCase();

/**
 * Derive a friendly display name from an email local-part, e.g.
 * `john.doe@x.com` -> "John Doe". Returns an empty string if nothing usable.
 */
export const nameFromEmail = (email: string): string => {
  const local = email.split("@")[0] ?? "";
  return local
    .split(/[._\-+]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

/** Mask an email for display, e.g. `ad****@kotsu.test`. */
export const maskEmail = (email: string): string => {
  const [local, domain] = email.split("@");
  if (!domain || local.length <= 2) return email;
  return `${local.slice(0, 2)}****@${domain}`;
};

/**
 * Derive a stable, display-only 10-digit account number from a seed
 * (the API doesn't return one, so we generate a deterministic placeholder).
 */
export const accountNumber = (seed: string | number): string => {
  const base = String(seed);
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) >>> 0;
  }
  return hash.toString().padStart(10, "0").slice(0, 10);
};

type ApiError = FetchBaseQueryError | SerializedError;

/**
 * Normalise an RTK Query error into a human-readable message, preferring the
 * server-provided `message` (e.g. "Incorrect PIN").
 */
export const getApiErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  if (!error || typeof error !== "object") return fallback;

  const apiError = error as ApiError;
  if ("status" in apiError) {
    if (apiError.status === "FETCH_ERROR") {
      return "Couldn't reach the server. Please check your connection and try again.";
    }
    const data = apiError.data;
    if (data && typeof data === "object" && "message" in data) {
      const message = (data as { message?: unknown }).message;
      if (typeof message === "string" && message.trim()) return message;
    }
    return fallback;
  }

  return apiError.message ?? fallback;
};
