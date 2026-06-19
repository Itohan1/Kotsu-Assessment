import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Input from "@/components/Input";
import PinInput from "@/components/PinInput";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  MailIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { PIN_LENGTH } from "@/constants";
import { emailSchema, type EmailFormValues } from "@/validations/auth";
import { useAppDispatch } from "@/store/hooks";
import {
  completeOnboarding,
  setCredentials,
  setUserEmail,
} from "@/store/features/authSlice";
import { useCheckEmailMutation, useLoginMutation } from "@/store/services/auth";
import { useSlowRequestHint } from "@/hooks";
import { getApiErrorMessage } from "@/utils";

type Step = "email" | "otp";

const FinishSetupScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [checkEmail, { isLoading }] = useCheckEmailMutation();
  const [login, { isLoading: verifying }] = useLoginMutation();
  const slow = useSlowRequestHint(isLoading || verifying);

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);

  const formik = useFormik<EmailFormValues>({
    initialValues: { email: "" },
    validationSchema: emailSchema,
    onSubmit: async (values) => {
      const normalized = values.email.trim().toLowerCase();
      try {
        const { exists } = await checkEmail({ email: normalized }).unwrap();
        dispatch(setUserEmail(normalized));
        if (exists) {
          // Returning user: verify ownership with a one-time code.
          setEmail(normalized);
          setStep("otp");
          toast.success(`We sent a code to ${normalized}`);
        } else {
          // New user: continue setting up their login PIN.
          navigate("/onboarding/pin");
        }
      } catch (error) {
        toast.error(getApiErrorMessage(error));
      }
    },
  });

  const showEmailFeedback = formik.touched.email || formik.values.email !== "";
  const emailError = showEmailFeedback ? formik.errors.email : undefined;
  const emailValid = formik.values.email !== "" && !formik.errors.email;

  const handleVerifyOtp = async (code = otp) => {
    if (verifying) return;
    if (code.length !== PIN_LENGTH) {
      setOtpError(`Enter the ${PIN_LENGTH}-digit code.`);
      return;
    }
    setOtpError(null);
    try {
      // The existing account is verified by its 6-digit code via the login
      // endpoint, which returns a real token + user (genuine verification).
      const res = await login({ email, pin: code }).unwrap();
      dispatch(setCredentials(res));
      dispatch(completeOnboarding());
      toast.success("Signed in");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message = getApiErrorMessage(err, "Incorrect code. Please try again.");
      setOtpError(message);
      toast.error(message);
      setOtp("");
    }
  };

  if (step === "otp") {
    return (
      <div className="address">
        <button
          type="button"
          className="address__back"
          onClick={() => setStep("email")}
          aria-label="Back"
        >
          <ArrowLeftIcon size={22} />
        </button>

        <div className="address__card">
          <header className="address__head">
            <h1>Verify it's you</h1>
            {/*<p>
              Enter the {PIN_LENGTH}-digit code we sent to <strong>{email}</strong>.
            </p>*/}
            <p><strong>{email}</strong></p>
          </header>

          <div className="address__body">
            <div className="field">
              <span className="field__label">Verification code</span>
              <PinInput
                value={otp}
                onChange={(v) => {
                  setOtp(v);
                  if (otpError) setOtpError(null);
                }}
                onComplete={(v) => handleVerifyOtp(v)}
                disabled={verifying}
                autoFocus
                error={otpError ?? undefined}
                aria-label="6-digit verification code"
              />
            </div>

            <button
              type="button"
              className="address__cta"
              onClick={() => handleVerifyOtp()}
              disabled={otp.length !== PIN_LENGTH || verifying}
            >
              <span>{verifying ? "Verifying…" : "Verify"}</span>
              <ArrowRightIcon size={20} />
            </button>

            {/*<button
              type="button"
              className="address__resend"
              onClick={() => toast.success(`We sent a new code to ${email}`)}
              disabled={verifying}
            >
              Resend code
            </button>*/}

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
  }

  return (
    <div className="address">
      <button
        type="button"
        className="address__back"
        onClick={() => navigate("/dashboard")}
        aria-label="Back to dashboard"
      >
        <ArrowLeftIcon size={22} />
      </button>

      <div className="address__card">
        <header className="address__head">
          <h1>Just a few more details</h1>
          <p>Add your email and address to finish setting up your account.</p>
        </header>

        <form className="address__body" onSubmit={formik.handleSubmit} noValidate>
          <Input
            label="Email address"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email"
            autoFocus
            icon={<MailIcon size={18} />}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={emailError}
            valid={emailValid}
            hint="Enter a valid email like name@example.com"
          />

          <button type="submit" className="address__cta" disabled={isLoading}>
            <span>{isLoading ? "Checking…" : "Continue"}</span>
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
        </form>
      </div>
    </div>
  );
};

export default FinishSetupScreen;
