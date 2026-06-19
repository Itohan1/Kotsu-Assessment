import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import Switch from "@/components/Switch";
import ProfileForm from "@/components/more/ProfileForm";
import ConfirmDialog from "@/components/ConfirmDialog";
import {
  BellIcon,
  LogoutIcon,
  UserIcon,
} from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectNotificationsEnabled,
  setNotifications,
} from "@/store/features/authSlice";
import { useSignOut } from "@/hooks";

interface MoreMenuProps {
  onClose: () => void;
}

const MoreMenu = ({ onClose }: MoreMenuProps) => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector(selectNotificationsEnabled);
  const { promptSignOut, cancelSignOut, confirmSignOut, confirming, signingOut } =
    useSignOut();
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      // Keep open while interacting with the trigger or the menu itself.
      if (!target.closest(".bottomnav__more")) onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <div className="more-menu" role="menu">
        <button
          type="button"
          className="more-menu__item"
          role="menuitem"
          onClick={() => setProfileOpen(true)}
        >
          <span className="more-menu__icon">
            <UserIcon size={18} />
          </span>
          <span className="more-menu__label">
            <span>Profile</span>
            <span className="more-menu__sub">Edit your name and photo</span>
          </span>
        </button>

        <div className="more-menu__item more-menu__item--static">
          <span className="more-menu__icon">
            <BellIcon size={18} />
          </span>
          <span className="more-menu__label">
            <span>Notifications</span>
            <span className="more-menu__sub">Updates and alerts</span>
          </span>
          <Switch
            checked={notifications}
            onChange={(v) => dispatch(setNotifications(v))}
            ariaLabel="Toggle notifications"
          />
        </div>

        <button
          type="button"
          className="more-menu__item more-menu__item--danger"
          role="menuitem"
          onClick={promptSignOut}
          disabled={signingOut}
        >
          <span className="more-menu__icon">
            <LogoutIcon size={18} />
          </span>
          <span className="more-menu__label">
            <span>Sign out</span>
          </span>
        </button>
      </div>

      <Modal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        ariaLabel="Edit profile"
      >
        <h2 className="modal__title">Profile</h2>
        <ProfileForm onSaved={() => setProfileOpen(false)} />
      </Modal>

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
    </>
  );
};

export default MoreMenu;
