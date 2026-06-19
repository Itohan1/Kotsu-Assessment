import type { ReactNode } from "react";
import Logo from "@/components/Logo";
import AuthBrandPanel from "./AuthBrandPanel";

interface AuthLayoutProps {
  children: ReactNode;
}

/** Two-column auth shell: brand panel (desktop) + centered card. */
const AuthLayout = ({ children }: AuthLayoutProps) => (
  <div className="auth">
    <AuthBrandPanel />
    <main className="auth__panel">
      <div className="auth__card">
        <div className="auth__card-head">
          <Logo size={34} />
        </div>
        {children}
      </div>
    </main>
  </div>
);

export default AuthLayout;
