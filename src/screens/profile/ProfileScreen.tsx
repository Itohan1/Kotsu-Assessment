import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import ProfileForm from "@/components/more/ProfileForm";
import { ArrowLeftIcon, UserIcon } from "@/components/icons";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/features/authSlice";

const ProfileScreen = () => {
  const navigate = useNavigate();
  const user = useAppSelector(selectCurrentUser);

  if (!user) return null;

  return (
    <div className="dash">
      <div className="dash__shell">
        <BottomNav />

        <div className="dash__body">
          <Header user={user} />

          <main className="dash__main dash__main--single">
            <div className="more">
              <button
                type="button"
                className="more__back"
                onClick={() => navigate("/dashboard")}
                aria-label="Back to dashboard"
              >
                <ArrowLeftIcon size={22} />
                
              </button>

              <h1 className="more__title">Profile</h1>

              <section className="more__card">
                <div className="more__head">
                  <span className="more__head-icon">
                    <UserIcon size={18} />
                  </span>
                  <div>
                    <h2 className="more__section-title">Profile</h2>
                    <p className="more__section-sub">Update your photo and name</p>
                  </div>
                </div>
                <ProfileForm onSaved={() => navigate("/dashboard")} />
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
