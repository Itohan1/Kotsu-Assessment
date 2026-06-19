import Logo from "@/components/Logo";

const AuthBrandPanel = () => (
  <aside className="auth__brand">
    <Logo size={40} tone="light" />
    <div className="auth__brand-copy">
      <h1>Money that moves with you.</h1>
      <p>
        Send, save and spend in Naira — secured by a 6-digit PIN that only you
        know.
      </p>
    </div>
    <p className="auth__brand-foot">Kotsu · Front-end assessment</p>
  </aside>
);

export default AuthBrandPanel;
