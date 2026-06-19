import { useState, type ComponentType } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import KycPendingModal from "@/components/dashboard/KycPendingModal";
import KycRequiredModal from "@/components/dashboard/KycRequiredModal";
import PaymentProviderModal from "@/components/dashboard/PaymentProviderModal";
import MoreMenu from "@/components/more/MoreMenu";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser, selectIsGuest } from "@/store/features/authSlice";
import {
  HomeIcon,
  MoreIcon,
  SendIcon,
  TransactionIcon,
} from "@/components/icons";

interface NavItem {
  id: string;
  label: string;
  Icon: ComponentType<{ size?: number }>;
  /** Route used by signed-in users. */
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", Icon: HomeIcon, path: "/dashboard" },
  { id: "send", label: "Send", Icon: SendIcon, path: "/dashboard" },
  {
    id: "transaction",
    label: "Transaction",
    Icon: TransactionIcon,
    path: "/transactions",
  },
  { id: "more", label: "More", Icon: MoreIcon, path: "/more" },
];

// Guests must finish creating an account before using these actions.
const GUEST_GATED = new Set(["send", "transaction"]);

// Matches the breakpoint where the nav becomes a desktop sidebar.
const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 900px)").matches;

const BottomNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isGuest = useAppSelector(selectIsGuest);
  const user = useAppSelector(selectCurrentUser);
  const [kycModalOpen, setKycModalOpen] = useState(false);
  const [kycRequiredOpen, setKycRequiredOpen] = useState(false);
  const [providerOpen, setProviderOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  // A guest who hasn't requested KYC yet hasn't really signed up.
  const notSignedIn = isGuest && user?.kycStatus !== "pending";

  const handleNav = (item: NavItem) => {
    if (isGuest && GUEST_GATED.has(item.id)) {
      // KYC requested but not yet approved — these actions stay locked.
      if (user?.kycStatus === "pending") {
        setKycModalOpen(true);
        return;
      }
      // Guest hasn't finished creating an account yet.
      navigate("/onboarding/finish");
      return;
    }
    if (item.id === "more") {
      // Not signed in: "More" needs an account first.
      if (notSignedIn) {
        navigate("/onboarding/finish");
        return;
      }
      // Desktop shows a dropdown; mobile opens the full page.
      if (isDesktop()) {
        setMoreOpen((open) => !open);
        return;
      }
      navigate("/more");
      return;
    }
    // Send and Transaction are KYC-gated for signed-in users.
    if (item.id === "send" || item.id === "transaction") {
      if (user?.kycStatus === "verified") {
        if (item.id === "send") setProviderOpen(true);
        else navigate(item.path);
        return;
      }
      // KYC submitted and awaiting review.
      if (user?.kycStatus === "pending") {
        setKycModalOpen(true);
        return;
      }
      // Signed in but hasn't requested KYC yet — prompt to complete it.
      setKycRequiredOpen(true);
      return;
    }
    navigate(item.path);
  };

  // Only the screens that actually have a dedicated route own the active state.
  const activeId =
    pathname === "/transactions"
      ? "transaction"
      : pathname === "/more"
        ? "more"
        : "home";

  return (
    <nav className="bottomnav" aria-label="Primary">
      <div className="bottomnav__brand">
        <Logo size={30} />
      </div>
      {NAV_ITEMS.map((item) => {
        const active = item.id === activeId || (item.id === "more" && moreOpen);
        const button = (
          <button
            type="button"
            className={`bottomnav__item${active ? " is-active" : ""}`}
            aria-current={active ? "page" : undefined}
            aria-haspopup={item.id === "more" ? "menu" : undefined}
            aria-expanded={item.id === "more" ? moreOpen : undefined}
            onClick={() => handleNav(item)}
          >
            <span className="bottomnav__icon">
              <item.Icon size={22} />
            </span>
            <span className="bottomnav__label">{item.label}</span>
          </button>
        );

        if (item.id === "more") {
          return (
            <div className="bottomnav__more" key={item.id}>
              {button}
              {moreOpen && <MoreMenu onClose={() => setMoreOpen(false)} />}
            </div>
          );
        }

        return <span key={item.id} className="bottomnav__cell">{button}</span>;
      })}

      <KycPendingModal
        open={kycModalOpen}
        onClose={() => setKycModalOpen(false)}
      />

      <KycRequiredModal
        open={kycRequiredOpen}
        onClose={() => setKycRequiredOpen(false)}
        onComplete={() => {
          setKycRequiredOpen(false);
          navigate("/onboarding/address-manual");
        }}
      />

      <PaymentProviderModal
        open={providerOpen}
        onClose={() => setProviderOpen(false)}
      />
    </nav>
  );
};

export default BottomNav;
