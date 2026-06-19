import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import EmailScreen from "@/screens/auth/EmailScreen";
import LoginScreen from "@/screens/auth/LoginScreen";
import CreatePinScreen from "@/screens/auth/CreatePinScreen";
import DashboardScreen from "@/screens/dashboard/DashboardScreen";
import TransactionsScreen from "@/screens/transactions/TransactionsScreen";
import MoreScreen from "@/screens/more/MoreScreen";
import ProfileScreen from "@/screens/profile/ProfileScreen";
import VerifiedScreen from "@/screens/kyc/VerifiedScreen";
import AddressScreen from "@/screens/onboarding/AddressScreen";
import FinishSetupScreen from "@/screens/onboarding/FinishSetupScreen";
import CreateLoginPinScreen from "@/screens/onboarding/CreateLoginPinScreen";
import EnterAddressScreen from "@/screens/onboarding/EnterAddressScreen";
import { useSessionBootstrap } from "@/hooks";

const AppRoutes = () => {
  // Rehydrate the session before the guards make their decision.
  useSessionBootstrap();

  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path="/auth" element={<EmailScreen />} />
        <Route path="/auth/login" element={<LoginScreen />} />
        <Route path="/auth/create-pin" element={<CreatePinScreen />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/onboarding/address" element={<AddressScreen />} />
        <Route path="/onboarding/finish" element={<FinishSetupScreen />} />
        <Route path="/onboarding/pin" element={<CreateLoginPinScreen />} />
        <Route
          path="/onboarding/address-manual"
          element={<EnterAddressScreen />}
        />
        <Route path="/dashboard" element={<DashboardScreen />} />
        <Route path="/transactions" element={<TransactionsScreen />} />
        <Route path="/more" element={<MoreScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/kyc/verified" element={<VerifiedScreen />} />
      </Route>

      <Route path="/" element={<Navigate to="/auth" replace />} />
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
};

export default AppRoutes;
