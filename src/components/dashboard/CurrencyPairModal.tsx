import { useState } from "react";
import Modal from "@/components/Modal";
import { SearchIcon, TrendDownIcon, TrendUpIcon } from "@/components/icons";

interface CurrencyPairModalProps {
  open: boolean;
  onClose: () => void;
}

interface Pair {
  code: string;
  description: string;
  /** Base currency flag (quote is always NGN). */
  flag: string;
  rate: string;
  delta: number;
}

// Demo-only market data (the test API has no FX endpoint).
const PAIRS: Pair[] = [
  { code: "USD/NGN", description: "United States Dollar to Nigerian Naira", flag: "us", rate: "1,450.25", delta: 1.2 },
  { code: "EUR/NGN", description: "Euro to Nigerian Naira", flag: "eu", rate: "1,580.40", delta: 0.5 },
  { code: "GBP/NGN", description: "British Pound to Nigerian Naira", flag: "gb", rate: "1,840.15", delta: -0.2 },
  { code: "CAD/NGN", description: "Canadian Dollar to Nigerian Naira", flag: "ca", rate: "1,065.30", delta: 0.1 },
  { code: "GHS/NGN", description: "Ghanaian Cedi to Nigerian Naira", flag: "gh", rate: "114.20", delta: -0.5 },
];

const CurrencyPairModal = ({ open, onClose }: CurrencyPairModalProps) => {
  const [query, setQuery] = useState("");

  const results = PAIRS.filter((p) =>
    `${p.code} ${p.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <Modal open={open} onClose={onClose} ariaLabel="Select currency pair">
      <h2 className="modal__title">Select Currency Pair</h2>

      <div className="currency__search">
        <SearchIcon size={18} />
        <input
          type="text"
          placeholder="Search currency pairs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search currency pairs"
        />
      </div>

      {results.length === 0 ? (
        <p className="currency__empty">No currency pairs found.</p>
      ) : (
        <ul className="pair__list">
          {results.map((p, index) => {
            const up = p.delta >= 0;
            return (
              <li
                key={p.code}
                className={`pair__row${index === 0 ? " pair__row--active" : ""}`}
              >
                <span className="pair__flags" aria-hidden="true">
                  <img
                    className="pair__flag"
                    src={`https://flagcdn.com/w80/${p.flag}.png`}
                    alt=""
                    loading="lazy"
                  />
                  <img
                    className="pair__flag pair__flag--quote"
                    src="https://flagcdn.com/w80/ng.png"
                    alt=""
                    loading="lazy"
                  />
                </span>

                <div className="pair__text">
                  <span className="pair__code">{p.code}</span>
                  <span className="pair__desc">{p.description}</span>
                </div>

                <div className="pair__meta">
                  <span className="pair__rate">{p.rate}</span>
                  <span
                    className={`pair__delta${up ? " pair__delta--up" : " pair__delta--down"}`}
                  >
                    {up ? <TrendUpIcon size={13} /> : <TrendDownIcon size={13} />}
                    {up ? "+" : ""}
                    {p.delta}%
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" className="currency__close" onClick={onClose}>
        Close
      </button>
    </Modal>
  );
};

export default CurrencyPairModal;
