import { useNavigate } from "react-router-dom";
import { ShieldCheckIcon } from "@/components/icons";
import { useAppSelector } from "@/store/hooks";
import {
  selectCurrentUser,
  selectIsGuest,
  selectSignedUp,
} from "@/store/features/authSlice";

const KycBanner = () => {
  const navigate = useNavigate();
  const user = useAppSelector(selectCurrentUser);
  const isGuest = useAppSelector(selectIsGuest);
  const signedUp = useAppSelector(selectSignedUp);

  // KYC has been requested and is awaiting review.
  if (user?.kycStatus === "pending") {
    return (
      <section className="kyc kyc--pending" role="note">
        <div className="kyc__info">
          <ShieldCheckIcon size={22} />
          <span>Your KYC request is under review</span>
        </div>
        <span className="kyc__status">Pending</span>
      </section>
    );
  }

  // Has an account (signed in, or a guest who finished email + PIN) but hasn't
  // completed KYC: prompt them to complete their profile/address details.
  const hasAccount = !isGuest || signedUp;
  if (hasAccount) {
    return (
      <section className="kyc" role="note">
        <div className="kyc__info">
          <ShieldCheckIcon size={22} />
          <span>Complete Address details to successfully request for kyc</span>
        </div>
        <button
          type="button"
          className="kyc__verify"
          onClick={() => navigate("/onboarding/address-manual")}
        >
          Complete
        </button>
      </section>
    );
  }

  // Guest who hasn't created an account yet — prompt to start the sign-up flow.
  return (
    <section className="kyc" role="note">
      <div className="kyc__info">
        <ShieldCheckIcon size={22} />
        <span>Complete KYC to unlock full limits</span>
      </div>
      <button
        type="button"
        className="kyc__verify"
        onClick={() => navigate("/onboarding/finish")}
      >
        Verify
      </button>
    </section>
  );
};

export default KycBanner;
