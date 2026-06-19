import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckCircleIcon } from "@/components/icons";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  /** Optional leading adornment (e.g. an icon). */
  icon?: ReactNode;
  /** Shows a success check + green outline when the value passes validation. */
  valid?: boolean;
}

const Input = ({ label, error, hint, icon, valid, id, ...rest }: InputProps) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const controlState = error
    ? " field__control--error"
    : valid
      ? " field__control--valid"
      : "";
  return (
    <div className="field">
      {label && (
        <label className="field__label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      <div className={`field__control${controlState}`}>
        {icon && <span className="field__icon">{icon}</span>}
        <input
          className="field__input"
          id={fieldId}
          aria-invalid={Boolean(error)}
          {...rest}
        />
        {valid && !error && (
          <span className="field__icon field__icon--valid" aria-hidden="true">
            <CheckCircleIcon size={18} />
          </span>
        )}
      </div>
      {error ? (
        <p className="field__error" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="field__hint">{hint}</p>
      )}
    </div>
  );
};

export default Input;
