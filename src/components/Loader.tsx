import Logo from "./Logo";
import Spinner from "./Spinner";

interface LoaderProps {
  /** When true, renders a centered full-screen loader with branding. */
  fullScreen?: boolean;
  text?: string;
}

const Loader = ({ fullScreen = false, text = "Loading…" }: LoaderProps) => {
  if (fullScreen) {
    return (
      <div className="full-loader">
        <Logo size={40} />
        <Spinner size={26} label={text} />
        <p>{text}</p>
      </div>
    );
  }

  return (
    <div className="loader-inline">
      <Spinner size={22} label={text} />
    </div>
  );
};

export default Loader;
