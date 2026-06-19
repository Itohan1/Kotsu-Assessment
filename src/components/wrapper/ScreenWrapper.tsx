import type { ReactNode } from "react";

interface ScreenWrapperProps {
  children: ReactNode;
  className?: string;
}

/** Constrains page content to a readable, centered column. */
const ScreenWrapper = ({ children, className = "" }: ScreenWrapperProps) => (
  <div className={`screen ${className}`}>{children}</div>
);

export default ScreenWrapper;
