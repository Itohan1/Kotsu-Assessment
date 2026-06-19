import { useState } from "react";
import toast from "react-hot-toast";
import { accountNumber, formatNgn } from "@/utils";
import {
  ChevronDownIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
} from "@/components/icons";
import CurrencyModal from "@/components/dashboard/CurrencyModal";

interface BalanceCardProps {
  balanceNgn: number;
  accountSeed: string | number;
  /** When true the balance is locked to 0 and shown in a muted, inactive state. */
  inactive?: boolean;
}

const BalanceCard = ({
  balanceNgn,
  accountSeed,
  inactive = false,
}: BalanceCardProps) => {
  const [visible, setVisible] = useState(true);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const account = accountNumber(accountSeed);
  const displayBalance = inactive ? 0 : balanceNgn;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(account);
      toast.success("Account number copied");
    } catch {
      toast.error("Couldn't copy account number");
    }
  };

  return (
    <section
      className={`balance${inactive ? " balance--inactive" : ""}`}
      aria-label="Account balance"
    >
      <div className="balance__top">
        <div className="balance__head">
          <span className="balance__label">Total Available Balance</span>
          <button
            type="button"
            className="balance__account"
            onClick={handleCopy}
          >
            <span>{account}</span>
            <CopyIcon size={15} />
          </button>
        </div>
        <button
          type="button"
          className="balance__eye"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide balance" : "Show balance"}
          aria-pressed={!visible}
          disabled={inactive}
        >
          {visible ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
        </button>
      </div>

      <p className="balance__amount">
        {visible || inactive ? formatNgn(displayBalance) : "********"}
      </p>

      {inactive ? (
        <p className="balance__locked">Complete KYC to activate your balance</p>
      ) : (
        <button
          type="button"
          className="balance__currency"
          onClick={() => setCurrencyOpen(true)}
        >
          <span>Check balance in other currency</span>
          <ChevronDownIcon size={18} />
        </button>
      )}

      <CurrencyModal
        open={currencyOpen}
        onClose={() => setCurrencyOpen(false)}
        balanceNgn={displayBalance}
      />
    </section>
  );
};

export default BalanceCard;
