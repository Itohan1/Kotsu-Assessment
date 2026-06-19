import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { tokenStorage } from "@/utils/storage";
import { logout, setCredentials } from "./features/authSlice";

/**
 * Side-effect layer that keeps the persisted token in sync with the auth
 * state, so components never touch storage directly.
 */
export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: setCredentials,
  effect: (action) => {
    tokenStorage.set(action.payload.token);
  },
});

listenerMiddleware.startListening({
  matcher: isAnyOf(logout),
  effect: () => {
    tokenStorage.clear();
  },
});
