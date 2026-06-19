import { useNavigate } from "react-router-dom";
import { ArrowRightIcon } from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectIsGuest, setKycVerified } from "@/store/features/authSlice";
import verifiedBadge from "@/assets/verified-badge.png";
import verifiedArt from "@/assets/account-verified.png";

const VerifiedScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const isGuest = useAppSelector(selectIsGuest);

  const handleContinue = () => {
    if (isGuest) {
      // Guests haven't really signed up — send them to finish setting up.
      // KYC stays unverified until they submit their details (then it's pending).
      navigate("/onboarding/finish");
      return;
    }
    // Real users are verified immediately — hide KYC prompts on the dashboard.
    dispatch(setKycVerified());
    navigate("/dashboard");
  };

  return (
    <div className="verified">
      <div className="verified__content">
        <img
          className="verified__badge"
          src={verifiedBadge}
          alt=""
          aria-hidden="true"
        />

        <h1 className="verified__title">Account Verified</h1>
        <p className="verified__subtitle">
          Your account has been successfully verified.
        </p>

        <img
          className="verified__art"
          src={verifiedArt}
          alt="Account verified illustration"
        />
      </div>

      <div className="verified__foot">
        <button
          type="button"
          className="verified__cta"
          onClick={handleContinue}
        >
          <span>Continue</span>
          <ArrowRightIcon size={20} />
        </button>
      </div>
    </div>
  );
};

export default VerifiedScreen;
