import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import Button from "@/components/Button";
import PinInput from "@/components/PinInput";
import { PIN_LENGTH } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearAuthIntent, setCredentials } from "@/store/features/authSlice";
import { useLoginMutation } from "@/store/services/auth";
import { useSlowRequestHint } from "@/hooks";
import { getApiErrorMessage } from "@/utils";

const LoginScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { pendingEmail, authMode } = useAppSelector((state) => state.auth);

  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [login, { isLoading }] = useLoginMutation();
  const slow = useSlowRequestHint(isLoading);

  // Reached directly without choosing an email — start over.
  if (!pendingEmail || authMode !== "login") {
    return <Navigate to="/auth" replace />;
  }

  const submit = async (finalPin: string) => {
    if (isLoading) return;
    setError(null);
    try {
      const res = await login({ email: pendingEmail, pin: finalPin }).unwrap();
      dispatch(setCredentials(res));
      navigate("/onboarding/address", { replace: true });
    } catch (err) {
      const message = getApiErrorMessage(err, "Incorrect PIN. Please try again.");
      setError(message);
      toast.error(message);
      setPin("");
    }
  };

  const handleBack = () => {
    dispatch(clearAuthIntent());
    navigate("/auth", { replace: true });
  };

  return (
    <AuthLayout>
      <div className="auth__form">
        <header className="auth__heading">
          <h2>Enter your PIN</h2>
          <p>
            Signing in as <strong>{pendingEmail}</strong>
          </p>
        </header>

        <PinInput
          value={pin}
          onChange={(v) => {
            setPin(v);
            if (error) setError(null);
          }}
          disabled={isLoading}
          error={error ?? undefined}
          autoFocus
          onComplete={submit}
          aria-label="6-digit PIN"
        />

        <Button
          type="button"
          fullWidth
          loading={isLoading}
          disabled={pin.length !== PIN_LENGTH}
          onClick={() => submit(pin)}
        >
          {isLoading ? "Signing in…" : "Sign in"}
        </Button>

        <button type="button" className="auth__back" onClick={handleBack}>
          ← Use a different email
        </button>

        {slow && (
          <p className="auth__hint">
            The test server is waking up — this can take up to 30 seconds.
          </p>
        )}
      </div>
    </AuthLayout>
  );
};

export default LoginScreen;
