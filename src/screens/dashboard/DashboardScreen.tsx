import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import BalanceCard from "@/components/dashboard/BalanceCard";
import QuickActions from "@/components/dashboard/QuickActions";
import MarketRate from "@/components/dashboard/MarketRate";
import KycBanner from "@/components/dashboard/KycBanner";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/features/authSlice";

const DashboardScreen = () => {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  // Anyone whose KYC isn't approved is prompted to complete it.
  const kycApproved = user.kycStatus === "verified";
  const showKycBanner = !kycApproved;

  return (
    <div className="dash">
      <div className="dash__shell">
        <BottomNav />

        <div className="dash__body">
          <Header user={user} />

          <main className="dash__main">
            <div className="dash__col">
              <BalanceCard
                balanceNgn={user.balanceNgn}
                accountSeed={user.id || user.email}
                inactive={!kycApproved}
              />
              <QuickActions />
            </div>
            <div className="dash__col">
              <MarketRate />
              {showKycBanner && <KycBanner />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
