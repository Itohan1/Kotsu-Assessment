import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/features/authSlice";
import { useLogoutMutation } from "@/store/services/auth";

/**
 * Shared sign-out flow with a confirmation step. Call `promptSignOut` to ask
 * for confirmation; `confirmSignOut` performs the best-effort server logout
 * and clears the session.
 */
export const useSignOut = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [logoutRequest, { isLoading }] = useLogoutMutation();
  const [confirming, setConfirming] = useState(false);

  const promptSignOut = () => setConfirming(true);
  const cancelSignOut = () => setConfirming(false);

  const confirmSignOut = async () => {
    try {
      await logoutRequest().unwrap();
    } catch {
      /* sign out locally regardless */
    } finally {
      dispatch(logout());
      setConfirming(false);
      toast.success("Signed out");
      navigate("/auth", { replace: true });
    }
  };

  return {
    promptSignOut,
    cancelSignOut,
    confirmSignOut,
    confirming,
    signingOut: isLoading,
  };
};
