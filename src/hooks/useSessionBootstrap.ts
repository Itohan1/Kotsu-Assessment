import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout, setSessionUser } from "@/store/features/authSlice";
import { useGetMeQuery } from "@/store/services/auth";

/**
 * Rehydrates the session on load: if a token was restored from storage, it
 * validates it against `/me`, populating the user or signing out on failure.
 * Keeps the user logged in across refreshes.
 */
export const useSessionBootstrap = () => {
  const dispatch = useAppDispatch();
  const { token, status } = useAppSelector((state) => state.auth);

  const { data, isSuccess, isError } = useGetMeQuery(undefined, {
    skip: !token || status !== "booting",
  });

  useEffect(() => {
    if (isSuccess && data) dispatch(setSessionUser(data.user));
  }, [isSuccess, data, dispatch]);

  useEffect(() => {
    if (isError) dispatch(logout());
  }, [isError, dispatch]);
};
