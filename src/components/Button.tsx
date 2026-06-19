import type { ButtonHTMLAttributes, ReactNode } from "react";
import Spinner from "./Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const Button = ({
  variant = "primary",
  loading = false,
  fullWidth = false,
  disabled,
  children,
  className = "",
  ...rest
}: ButtonProps) => (
  <button
    className={`btn btn--${variant}${fullWidth ? " btn--block" : ""} ${className}`}
    disabled={disabled || loading}
    {...rest}
  >
    {loading && <Spinner size={18} />}
    <span>{children}</span>
  </button>
);

export default Button;
