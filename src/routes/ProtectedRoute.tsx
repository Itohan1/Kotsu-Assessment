import { Navigate, Outlet } from "react-router-dom";
import Loader from "@/components/Loader";
import { useAppSelector } from "@/store/hooks";
import { selectAuthStatus } from "@/store/features/authSlice";

/** Gate for authenticated-only pages. Sends signed-out users to the start. */
const ProtectedRoute = () => {
  const status = useAppSelector(selectAuthStatus);

  if (status === "booting") {
    return <Loader fullScreen text="Restoring your session…" />;
  }
  if (status === "unauthenticated") {
    return <Navigate to="/auth" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
