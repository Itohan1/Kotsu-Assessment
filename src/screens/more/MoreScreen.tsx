import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import ProfileForm from "@/components/more/ProfileForm";
import Switch from "@/components/Switch";
import ConfirmDialog from "@/components/ConfirmDialog";
import { BellIcon, LogoutIcon, UserIcon } from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectCurrentUser,
  selectNotificationsEnabled,
  setNotifications,
} from "@/store/features/authSlice";
import { useSignOut } from "@/hooks";

const MoreScreen = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const notifications = useAppSelector(selectNotificationsEnabled);
  const { promptSignOut, cancelSignOut, confirmSignOut, confirming, signingOut } =
    useSignOut();

  if (!user) return null;

  return (
    <div className="dash">
      <div className="dash__shell">
        <BottomNav />

        <div className="dash__body">
          <Header user={user} />

          <main className="dash__main dash__main--single">
            <div className="more">
              <h1 className="more__title">More</h1>

              <section className="more__card">
                <div className="more__head">
                  <span className="more__head-icon">
                    <UserIcon size={18} />
                  </span>
                  <div>
                    <h2 className="more__section-title">Profile</h2>
                    <p className="more__section-sub">
                      Update your photo and name
                    </p>
                  </div>
                </div>
                <ProfileForm />
              </section>

              <section className="more__card">
                <div className="more__head">
                  <span className="more__head-icon">
                    <BellIcon size={18} />
                  </span>
                  <div>
                    <h2 className="more__section-title">Settings</h2>
                    <p className="more__section-sub">Manage your preferences</p>
                  </div>
                </div>
                <div className="more__row">
                  <div className="more__row-text">
                    <span className="more__row-title">Notifications</span>
                    <span className="more__row-sub">
                      Receive updates and alerts
                    </span>
                  </div>
                  <Switch
                    checked={notifications}
                    onChange={(v) => dispatch(setNotifications(v))}
                    ariaLabel="Toggle notifications"
                  />
                </div>
              </section>

              <button
                type="button"
                className="more__signout"
                onClick={promptSignOut}
                disabled={signingOut}
              >
                <LogoutIcon size={20} />
                <span>Sign out</span>
              </button>
            </div>
          </main>
        </div>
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
    </div>
  );
};

export default MoreScreen;
