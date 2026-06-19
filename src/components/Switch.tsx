interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
}

const Switch = ({ checked, onChange, ariaLabel }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    className={`switch${checked ? " switch--on" : ""}`}
    onClick={() => onChange(!checked)}
  >
    <span className="switch__thumb" />
  </button>
);

export default Switch;
