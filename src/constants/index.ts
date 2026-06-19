const fallbackApiUrl = "https://frontend-dev-test-o99c.onrender.com";

/** Base URL of the API. Configurable via `VITE_API_BASE_URL`. */
export const API_URL = (
  import.meta.env.VITE_API_BASE_URL ?? fallbackApiUrl
).replace(/\/$/, "");

export const APP_NAME = "Kotsu";

/** Length of the account PIN. */
export const PIN_LENGTH = 6;

/** Keys used for persisted values in localStorage. */
export const STORAGE_KEYS = {
  TOKEN: "kotsu.auth.token",
} as const;
