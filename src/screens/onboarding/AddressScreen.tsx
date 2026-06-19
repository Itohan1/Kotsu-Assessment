import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  LocationPinIcon,
  MapIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { useAppDispatch } from "@/store/hooks";
import { completeOnboarding } from "@/store/features/authSlice";

const AddressScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const notReady = () => toast("This is a demo step — coming soon.");

  const goToDashboard = () => {
    dispatch(completeOnboarding());
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="address">
      <div className="address__card">
        <header className="address__head">
          <h1>Just a few more details</h1>
          <p>Add your address</p>
        </header>

        <div className="address__body">
          <div className="address__row">
            <span className="address__label">Residential Address</span>
            <button type="button" className="address__link" onClick={notReady}>
              Manual input
            </button>
          </div>

          <button type="button" className="address__loc" onClick={notReady}>
            <span className="address__loc-icon" aria-hidden="true">
              <LocationPinIcon size={22} />
            </span>
            <span className="address__loc-text">
              <span className="address__loc-title">Use Current Location</span>
              <span className="address__loc-sub">
                We'll auto-fill your address using GPS
              </span>
            </span>
            <ChevronRightIcon size={18} />
          </button>

          <button
            type="button"
            className="address__map"
            onClick={notReady}
            aria-label="View map"
          >
            <span className="address__map-pill">
              <MapIcon size={16} />
              Tap to view map
            </span>
          </button>

          <button type="button" className="address__cta" onClick={goToDashboard}>
            <span>Go to dashboard</span>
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

export default AddressScreen;
