import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Input from "@/components/Input";
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  LocationPinIcon,
} from "@/components/icons";
import { useAppDispatch } from "@/store/hooks";
import { finalizeSignup } from "@/store/features/authSlice";

const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "South Africa", "Egypt"];

const EnterAddressScreen = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [fileName, setFileName] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);

  const firstNameError =
    attempted && firstName.trim() === "" ? "First name is required." : undefined;
  const surnameError =
    attempted && surname.trim() === "" ? "Surname is required." : undefined;
  const streetError =
    attempted && street.trim() === "" ? "Address is required." : undefined;
  const cityError =
    attempted && city.trim() === "" ? "City is required." : undefined;
  const countryError =
    attempted && country.trim() === "" ? "Country is required." : undefined;
  const fileError =
    attempted && !fileName ? "Proof of address is required." : undefined;

  const isValid =
    firstName.trim() !== "" &&
    surname.trim() !== "" &&
    street.trim() !== "" &&
    city.trim() !== "" &&
    country.trim() !== "" &&
    Boolean(fileName);

  const handleSubmit = () => {
    if (!isValid) {
      setAttempted(true);
      toast.error("Please fill in all required fields.");
      return;
    }
    dispatch(
      finalizeSignup({
        firstName: firstName.trim(),
        lastName: surname.trim(),
      }),
    );
    toast.success("Address saved");
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="enter-addr">
      <button
        type="button"
        className="enter-addr__back"
        onClick={() => navigate("/dashboard")}
        aria-label="Back to dashboard"
      >
        <ArrowLeftIcon size={22} />
      </button>

      <h1 className="enter-addr__title">Enter your address</h1>
      <p className="enter-addr__subtitle">
        Please provide your residential address details manually.
      </p>

      <div className="enter-addr__form">
        <Input
          aria-label="First name"
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={firstNameError}
        />

        <Input
          aria-label="Surname"
          placeholder="Surname"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          error={surnameError}
        />

        <Input
          aria-label="Residential address"
          placeholder="No 21 Adewale street, Gbagada"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          error={streetError}
        />

        <Input
          aria-label="City"
          placeholder="Lagos"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={cityError}
        />

        <div className="field">
          <div
            className={`field__control${
              countryError ? " field__control--error" : ""
            }`}
          >
            <select
              className="field__input enter-addr__country"
              aria-label="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="">Select country</option>
              {COUNTRIES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <span className="field__icon">
              <ChevronDownIcon size={18} />
            </span>
          </div>
          {countryError && (
            <p className="field__error" role="alert">
              {countryError}
            </p>
          )}
        </div>

        <div className="field">
          <span className="field__label">Proof of address</span>
          <label
            className={`enter-addr__file${
              fileError ? " enter-addr__file--error" : ""
            }`}
          >
            <input
              type="file"
              hidden
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
            <span
              className={fileName ? "enter-addr__file-name" : "enter-addr__file-ph"}
            >
              {fileName ?? "Choose file"}
            </span>
          </label>
          {fileError && (
            <p className="field__error" role="alert">
              {fileError}
            </p>
          )}
        </div>

        <div className="enter-addr__info">
          <span className="enter-addr__info-icon" aria-hidden="true">
            <LocationPinIcon size={22} />
          </span>
          <div>
            <h3>Precision Security</h3>
            <p>
              Your address helps us verify your identity and secure your account
              according to global banking standards.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="enter-addr__cta"
          onClick={handleSubmit}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default EnterAddressScreen;
