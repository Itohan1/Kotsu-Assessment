import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
import { WalletIcon } from "@/components/icons";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/features/authSlice";

const TransactionsScreen = () => {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  return (
    <div className="dash">
      <div className="dash__shell">
        <BottomNav />

        <div className="dash__body">
          <Header user={user} />

          <main className="dash__main dash__main--single">
            <section className="empty" aria-label="Transactions">
              <span className="empty__art" aria-hidden="true">
                <WalletIcon size={52} />
              </span>
              <h2 className="empty__title">No transactions yet</h2>
              <p className="empty__subtitle">
                When you start sending, receiving, or converting money, your
                activity will appear here.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TransactionsScreen;
