import { STORAGE_KEYS } from "@/constants";

/**
 * Safe localStorage helpers for the auth token. All access is wrapped so the
 * app never crashes in environments where storage is unavailable.
 */
export const tokenStorage = {
  get(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch {
      return null;
    }
  },
  set(token: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    } catch {
      /* ignore write failures */
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch {
      /* ignore */
    }
  },
};
