interface SpinnerProps {
  size?: number;
  label?: string;
}

const Spinner = ({ size = 20, label }: SpinnerProps) => (
  <span
    className="spinner"
    style={{ width: size, height: size }}
    role="status"
    aria-label={label ?? "Loading"}
  />
);

export default Spinner;
