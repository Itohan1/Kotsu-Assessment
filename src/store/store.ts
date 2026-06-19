import {
  combineReducers,
  configureStore,
  type Action,
} from "@reduxjs/toolkit";
import { tokenStorage } from "@/utils/storage";
import authReducer, { logout, restoreSession } from "./features/authSlice";
import { listenerMiddleware } from "./listeners";
import { authApi } from "./services/auth";

const combinedReducer = combineReducers({
  auth: authReducer,
  [authApi.reducerPath]: authApi.reducer,
});

type CombinedState = ReturnType<typeof combinedReducer>;

// On logout, wipe all slices (including cached API data) back to initial state.
const rootReducer = (
  state: CombinedState | undefined,
  action: Action,
): CombinedState => {
  if (action.type === logout.type) {
    return combinedReducer(undefined, action);
  }
  return combinedReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware),
});

// Restore a persisted session once at startup; `/me` then validates it.
const persistedToken = tokenStorage.get();
if (persistedToken) {
  store.dispatch(restoreSession(persistedToken));
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
