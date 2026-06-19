import { APP_NAME } from "@/constants";

interface LogoProps {
  size?: number;
  withWordmark?: boolean;
  tone?: "light" | "dark";
}

const Logo = ({ size = 32, withWordmark = true, tone = "dark" }: LogoProps) => (
  <span className={`logo logo--${tone}`}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M11 8v16M11 16l8-8M11 16l8 8"
        stroke="var(--logo-mark, #fff)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {withWordmark && <span className="logo__word">{APP_NAME}</span>}
  </span>
);

export default Logo;
