import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { firstName, initials } from "@/utils";
import { BellIcon, ClockIcon, LogoutIcon } from "@/components/icons";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useSignOut } from "@/hooks";
import { useAppSelector } from "@/store/hooks";
import { selectIsGuest } from "@/store/features/authSlice";
import type { User } from "@/types/auth.types";

interface HeaderProps {
  user: User;
}

interface Notification {
  id: string;
  title: string;
  body: string;
}

const Header = ({ user }: HeaderProps) => {
  const navigate = useNavigate();
  const isGuest = useAppSelector(selectIsGuest);
  const { promptSignOut, cancelSignOut, confirmSignOut, confirming, signingOut } =
    useSignOut();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen && !notifOpen) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target)) setMenuOpen(false);
      if (!notifRef.current?.contains(target)) setNotifOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, notifOpen]);

  const notifications: Notification[] =
    user.kycStatus === "pending"
      ? [
          {
            id: "kyc-pending",
            title: "KYC verification pending",
            body: "Your KYC request has been submitted and is under review.",
          },
        ]
      : [];

  return (
    <header className="topbar">
      <div className="topbar__profile" ref={menuRef}>
        <button
          type="button"
          className="topbar__trigger"
          onClick={
            isGuest
              ? () => navigate("/onboarding/finish")
              : () => {
                  setMenuOpen((open) => !open);
                  setNotifOpen(false);
                }
          }
          aria-haspopup={isGuest ? undefined : "menu"}
          aria-expanded={isGuest ? undefined : menuOpen}
        >
          <span className="topbar__avatar" aria-hidden="true">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt="" className="topbar__avatar-img" />
            ) : (
              initials(user.name)
            )}
          </span>
          <span className="topbar__hello">Hello, {firstName(user.name)}</span>
        </button>

        {!isGuest && menuOpen && (
          <div className="account-menu" role="menu">
            <button
              type="button"
              className="account-menu__head"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                navigate("/profile");
              }}
            >
              <p className="account-menu__name">{user.name}</p>
              <p className="account-menu__email">{user.email}</p>
            </button>
            <button
              type="button"
              className="account-menu__item"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                promptSignOut();
              }}
              disabled={signingOut}
            >
              <LogoutIcon size={18} />
              <span>Sign out</span>
            </button>
          </div>
        )}
      </div>

      <div className="topbar__notif" ref={notifRef}>
        <button
          type="button"
          className="topbar__bell"
          aria-label="Notifications"
          aria-haspopup="menu"
          aria-expanded={notifOpen}
          onClick={() => {
            setNotifOpen((open) => !open);
            setMenuOpen(false);
          }}
        >
          <BellIcon size={20} />
          {notifications.length > 0 && (
            <span className="topbar__bell-dot" aria-hidden="true" />
          )}
        </button>

        {notifOpen && (
          <div className="notif" role="menu">
            <div className="notif__head">
              <span>Notifications</span>
            </div>

            {notifications.length === 0 ? (
              <div className="notif__empty">
                <span className="notif__empty-icon" aria-hidden="true">
                  <BellIcon size={26} />
                </span>
                <p className="notif__empty-title">No notifications yet</p>
                <p className="notif__empty-sub">
                  You're all caught up. New updates will show up here.
                </p>
              </div>
            ) : (
              <ul className="notif__list">
                {notifications.map((item) => (
                  <li key={item.id} className="notif__item">
                    <span className="notif__item-icon" aria-hidden="true">
                      <ClockIcon size={18} />
                    </span>
                    <div className="notif__item-text">
                      <span className="notif__item-title">{item.title}</span>
                      <span className="notif__item-body">{item.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirming}
        title="Sign out"
        message="Are you sure you want to sign out?"
        confirmLabel={signingOut ? "Signing out…" : "Sign out"}
        cancelLabel="Cancel"
        loading={signingOut}
        danger
        onConfirm={confirmSignOut}
        onCancel={cancelSignOut}
      />
    </header>
  );
};

export default Header;
