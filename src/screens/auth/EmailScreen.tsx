import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "@/components/auth/AuthLayout";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { MailIcon } from "@/components/icons";
import { useAppDispatch } from "@/store/hooks";
import { continueAsGuest, setAuthIntent } from "@/store/features/authSlice";
import { useCheckEmailMutation } from "@/store/services/auth";
import { useSlowRequestHint } from "@/hooks";
import { getApiErrorMessage } from "@/utils";
import { emailSchema, type EmailFormValues } from "@/validations/auth";

const EmailScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [checkEmail, { isLoading }] = useCheckEmailMutation();
  const slow = useSlowRequestHint(isLoading);

  const formik = useFormik<EmailFormValues>({
    initialValues: { email: "" },
    validationSchema: emailSchema,
    // One action for both: existing accounts sign in, new ones create a PIN.
    onSubmit: async ({ email }) => {
      const normalized = email.trim().toLowerCase();
      try {
        const { exists } = await checkEmail({ email: normalized }).unwrap();
        const mode = exists ? "login" : "create";
        dispatch(setAuthIntent({ email: normalized, mode }));
        navigate(mode === "login" ? "/auth/login" : "/auth/create-pin");
      } catch (error) {
        toast.error(getApiErrorMessage(error));
      }
    },
  });

  // Guide the user live: surface the error as soon as they've typed, and show
  // a success check once the address is valid.
  const showEmailFeedback = formik.touched.email || formik.values.email !== "";
  const emailError = showEmailFeedback ? formik.errors.email : undefined;
  const emailValid = formik.values.email !== "" && !formik.errors.email;

  const handleGuest = () => {
    dispatch(continueAsGuest());
    navigate("/onboarding/address");
  };

  return (
    <AuthLayout>
      <form className="auth__form" onSubmit={formik.handleSubmit} noValidate>
        <header className="auth__heading">
          <h2>Welcome</h2>
          <p>Enter your email to sign in or create an account.</p>
        </header>

        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          autoFocus
          icon={<MailIcon size={18} />}
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={emailError}
          valid={emailValid}
          hint="We'll use this to sign you in."
        />

        <Button type="submit" fullWidth loading={isLoading}>
          {isLoading ? "Checking…" : "Sign in / Create account"}
        </Button>

        {slow && (
          <p className="auth__hint">
            The test server is waking up — this can take up to 30 seconds.
          </p>
        )}

        <div className="auth__divider">
          <span>or</span>
        </div>

        <Button
          type="button"
          variant="ghost"
          fullWidth
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleGuest}
          disabled={isLoading}
        >
          Continue as a guest
        </Button>
      </form>
    </AuthLayout>
  );
};

export default EmailScreen;
