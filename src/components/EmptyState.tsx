import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
}

const EmptyState = ({ icon, title, description }: EmptyStateProps) => (
  <div className="empty-state">
    {icon && (
      <span className="empty-state__icon" aria-hidden="true">
        {icon}
      </span>
    )}
    <p className="empty-state__title">{title}</p>
    {description && <span className="empty-state__desc">{description}</span>}
  </div>
);

export default EmptyState;
