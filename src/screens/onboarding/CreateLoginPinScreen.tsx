import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PinInput from "@/components/PinInput";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { PIN_LENGTH } from "@/constants";
import { useAppDispatch } from "@/store/hooks";
import { markSignedUp } from "@/store/features/authSlice";

const CreateLoginPinScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  const mismatch =
    confirmPin.length === PIN_LENGTH && confirmPin !== pin
      ? "Pin does not match"
      : null;
  const confirmError = error ?? mismatch ?? undefined;
  const canSubmit = pin.length === PIN_LENGTH && confirmPin === pin;

  const handleSubmit = () => {
    if (pin.length !== PIN_LENGTH) {
      setError("Enter your 6-digit PIN.");
      return;
    }
    if (confirmPin !== pin) {
      setError("Pin does not match");
      return;
    }
    // Email + PIN captured — the guest has now finished signing up.
    dispatch(markSignedUp());
    navigate("/onboarding/address-manual");
  };

  return (
    <div className="address">
      <button
        type="button"
        className="address__back"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <ArrowLeftIcon size={22} />
      </button>

      <div className="address__card">
        <header className="address__head">
          <h1>Just a few more details</h1>
          <p>Set up your login pin.</p>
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
            <span>Continue</span>
            <ArrowRightIcon size={20} />
          </button>

          <p className="address__secure">
            <ShieldCheckIcon size={16} />
            Your data is encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CreateLoginPinScreen;
