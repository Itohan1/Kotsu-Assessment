import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PinInput from "@/components/PinInput";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { PIN_LENGTH } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearAuthIntent, setCredentials } from "@/store/features/authSlice";
import { useSetPinMutation } from "@/store/services/auth";
import { useSlowRequestHint } from "@/hooks";
import { getApiErrorMessage } from "@/utils";

const CreatePinScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { pendingEmail, authMode } = useAppSelector((state) => state.auth);

  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [setPinRequest, { isLoading }] = useSetPinMutation();
  const slow = useSlowRequestHint(isLoading);

  if (!pendingEmail || authMode !== "create") {
    return <Navigate to="/auth" replace />;
  }

  const mismatch =
    confirmPin.length === PIN_LENGTH && confirmPin !== pin
      ? "Those PINs don't match."
      : null;
  const confirmError = error ?? mismatch ?? undefined;
  const canSubmit =
    pin.length === PIN_LENGTH && confirmPin === pin && !isLoading;

  const handleSubmit = async () => {
    if (pin.length !== PIN_LENGTH) {
      setError("Enter your 6-digit PIN.");
      return;
    }
    if (confirmPin !== pin) {
      setError("Those PINs don't match.");
      return;
    }
    if (isLoading) return;
    setError(null);
    try {
      // New account: set the PIN, then follow the normal signed-in flow. The
      // test API echoes a fixed demo balance, so a fresh account starts at 0.
      const res = await setPinRequest({ email: pendingEmail, pin }).unwrap();
      dispatch(
        setCredentials({
          ...res,
          user: { ...res.user, balanceNgn: 0 },
        }),
      );
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message = getApiErrorMessage(err);
      setError(message);
      toast.error(message);
    }
  };

  const handleBack = () => {
    dispatch(clearAuthIntent());
    navigate("/auth", { replace: true });
  };

  return (
    <div className="address">
      <button
        type="button"
        className="address__back"
        onClick={handleBack}
        aria-label="Use a different email"
      >
        <ArrowLeftIcon size={22} />
      </button>

      <div className="address__card">
        <header className="address__head">
          <h1>Create your PIN</h1>
          <p>
            Set a 6-digit PIN you'll use to sign in as{" "}
            <strong>{pendingEmail}</strong>.
          </p>
        </header>

        <div className="address__body">
          <div className="field">
            <span className="field__label">PIN</span>
            <PinInput
              value={pin}
              onChange={(v) => {
                setPin(v);
                if (error) setError(null);
              }}
              disabled={isLoading}
              autoFocus
              aria-label="Create 6-digit PIN"
            />
          </div>

          <div className="field">
            <span className="field__label">Confirm PIN</span>
            <PinInput
              value={confirmPin}
              onChange={(v) => {
                setConfirmPin(v);
                if (error) setError(null);
              }}
              disabled={isLoading}
              error={confirmError}
              aria-label="Confirm 6-digit PIN"
            />
          </div>

          <button
            type="button"
            className="address__cta"
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            <span>{isLoading ? "Creating account…" : "Create account"}</span>
            <ArrowRightIcon size={20} />
          </button>

          {slow && (
            <p className="address__hint">
              The test server is waking up — this can take up to 30 seconds.
            </p>
          )}

          <p className="address__secure">
            <ShieldCheckIcon size={16} />
            Your data is encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreatePinScreen;
