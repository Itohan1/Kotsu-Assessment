import type { ComponentType } from "react";
import {
  ConvertIcon,
  ScanIcon,
  TopUpIcon,
  UtilityIcon,
} from "@/components/icons";

interface QuickAction {
  id: string;
  label: string;
  Icon: ComponentType<{ size?: number }>;
}

const QUICK_ACTIONS: QuickAction[] = [
  { id: "scan", label: "Scan to pay", Icon: ScanIcon },
  { id: "topup", label: "Top up", Icon: TopUpIcon },
  { id: "convert", label: "Convert", Icon: ConvertIcon },
  { id: "utility", label: "Utility", Icon: UtilityIcon },
];

const QuickActions = () => (
  <section className="quick-actions" aria-label="Quick actions">
    {QUICK_ACTIONS.map(({ id, label, Icon }) => (
      <button key={id} type="button" className="quick-action">
        <span className="quick-action__icon" aria-hidden="true">
          <Icon size={24} />
        </span>
        <span className="quick-action__label">{label}</span>
      </button>
    ))}
  </section>
);

export default QuickActions;
