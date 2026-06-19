import { useState } from "react";
import Modal from "@/components/Modal";
import { SearchIcon } from "@/components/icons";

interface CurrencyModalProps {
  open: boolean;
  onClose: () => void;
  balanceNgn: number;
}

interface Currency {
  code: string;
  country: string;
  symbol: string;
  flag: string;
  /** Multiplier applied to the NGN balance to get this currency's amount. */
  factor: number;
}

// Demo-only conversion factors (the test API has no FX endpoint).
const CURRENCIES: Currency[] = [
  { code: "NGN", country: "Nigeria", symbol: "₦", flag: "ng", factor: 1 },
  { code: "USD", country: "United States", symbol: "$", flag: "us", factor: 0.0005882 },
  { code: "GBP", country: "United Kingdom", symbol: "£", flag: "gb", factor: 0.0002941 },
  { code: "EUR", country: "Euro", symbol: "€", flag: "eu", factor: 0.0005294 },
  { code: "CAD", country: "Canada", symbol: "C$", flag: "ca", factor: 0.0007647 },
  { code: "GHS", country: "Ghana", symbol: "₵", flag: "gh", factor: 0.0047647 },
];

const formatAmount = (currency: Currency, balanceNgn: number) => {
  const value = balanceNgn * currency.factor;
  return `${currency.symbol}${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const CurrencyModal = ({ open, onClose, balanceNgn }: CurrencyModalProps) => {
  const [query, setQuery] = useState("");

  const results = CURRENCIES.filter((c) =>
    `${c.country} ${c.code}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Modal open={open} onClose={onClose} ariaLabel="Select currency">
      <h2 className="modal__title">Select Currency</h2>

      <div className="currency__search">
        <SearchIcon size={18} />
        <input
          type="text"
          placeholder="Search currency..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search currency"
        />
      </div>

      {results.length === 0 ? (
        <p className="currency__empty">No currency found.</p>
      ) : (
        <ul className="currency__list">
          {results.map((c) => (
            <li key={c.code} className="currency__row">
              <img
                className="currency__flag"
                src={`https://flagcdn.com/w80/${c.flag}.png`}
                alt=""
                loading="lazy"
              />
              <span className="currency__name">
                {c.country} ({c.code})
              </span>
              <span className="currency__amount">
                {formatAmount(c, balanceNgn)}
              </span>
            </li>
          ))}
        </ul>
      )}

      <button type="button" className="currency__close" onClick={onClose}>
        Close
      </button>
    </Modal>
  );
};

export default CurrencyModal;
