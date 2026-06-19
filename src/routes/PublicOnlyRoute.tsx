import { Navigate, Outlet } from "react-router-dom";
import Loader from "@/components/Loader";
import { useAppSelector } from "@/store/hooks";
import {
  selectAuthStatus,
  selectPendingOnboarding,
} from "@/store/features/authSlice";

/** Keeps already signed-in users out of the auth flow. */
const PublicOnlyRoute = () => {
  const status = useAppSelector(selectAuthStatus);
  const pendingOnboarding = useAppSelector(selectPendingOnboarding);

  if (status === "booting") {
    return <Loader fullScreen />;
  }
  if (status === "authenticated") {
    // Right after authenticating, route through the address step.
    return (
      <Navigate
        to={pendingOnboarding ? "/onboarding/address" : "/dashboard"}
        replace
      />
    );
  }
  return <Outlet />;
};

export default PublicOnlyRoute;
