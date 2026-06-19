import { useEffect, useRef } from "react";
import { PIN_LENGTH } from "@/constants";

interface PinInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  error?: string;
  autoFocus?: boolean;
  /** Fired when the final digit is entered. */
  onComplete?: (value: string) => void;
  "aria-label"?: string;
}

const ONLY_DIGITS = /\d/g;

/**
 * Accessible segmented PIN input: per-digit typing, backspace, arrow keys and
 * full-code paste. Digits are masked for privacy.
 */
const PinInput = ({
  value,
  onChange,
  length = PIN_LENGTH,
  disabled = false,
  error,
  autoFocus = false,
  onComplete,
  "aria-label": ariaLabel = "PIN",
}: PinInputProps) => {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (autoFocus) inputs.current[0]?.focus();
  }, [autoFocus]);

  const setDigit = (index: number, digit: string) => {
    const next = value.split("");
    next[index] = digit;
    const joined = next.join("").slice(0, length);
    onChange(joined);
    return joined;
  };

  const focusInput = (index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index));
    inputs.current[clamped]?.focus();
    inputs.current[clamped]?.select();
  };

  const handleChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    if (!digit) return;
    const joined = setDigit(index, digit);
    if (index < length - 1) focusInput(index + 1);
    if (joined.length === length && !joined.includes("")) onComplete?.(joined);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index]) {
        setDigit(index, "");
      } else if (index > 0) {
        setDigit(index - 1, "");
        focusInput(index - 1);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusInput(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = (e.clipboardData.getData("text").match(ONLY_DIGITS) ?? [])
      .join("")
      .slice(0, length);
    if (!pasted) return;
    onChange(pasted);
    focusInput(pasted.length - 1);
    if (pasted.length === length) onComplete?.(pasted);
  };

  return (
    <div>
      <div
        className={`pin-input${error ? " pin-input--invalid" : ""}`}
        role="group"
        aria-label={ariaLabel}
      >
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            className="pin-input__cell"
            type="password"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            pattern="\d*"
            maxLength={1}
            value={value[i] ?? ""}
            disabled={disabled}
            aria-label={`Digit ${i + 1}`}
            aria-invalid={Boolean(error)}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default PinInput;
