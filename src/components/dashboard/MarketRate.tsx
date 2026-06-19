import { useId, useState } from "react";
import { ChevronDownIcon, TrendUpIcon } from "@/components/icons";
import CurrencyPairModal from "@/components/dashboard/CurrencyPairModal";

const WIDTH = 320;
const HEIGHT = 130;

// Sample series shaped to mirror the design's two-hump curve.
const POINTS: Array<[number, number]> = [
  [0, 95],
  [30, 88],
  [58, 66],
  [82, 78],
  [112, 38],
  [142, 54],
  [172, 86],
  [202, 74],
  [232, 52],
  [262, 60],
  [292, 72],
  [320, 68],
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Build a smooth (Catmull-Rom → cubic bézier) path through the points. */
const smoothPath = (points: Array<[number, number]>): string => {
  if (points.length < 2) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
};

const MarketRate = () => {
  const gradientId = useId();
  const [pairOpen, setPairOpen] = useState(false);
  const line = smoothPath(POINTS);
  const area = `${line} L ${WIDTH} ${HEIGHT} L 0 ${HEIGHT} Z`;

  return (
    <section className="market" aria-label="Market rate">
      <div className="market__head">
        <div>
          <p className="market__label">Market Rate</p>
          <button
            type="button"
            className="market__pair"
            onClick={() => setPairOpen(true)}
          >
            <span>USD/NGN 1,450.25</span>
            <ChevronDownIcon size={18} />
          </button>
        </div>
        <span className="market__delta">
          <TrendUpIcon size={14} />
          +1.2%
        </span>
      </div>

      <div className="market__chart">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="USD to NGN trend over the year"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-500)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent-500)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gradientId})`} />
          <path
            d={line}
            fill="none"
            stroke="var(--accent-500)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="market__months" aria-hidden="true">
          {MONTHS.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>

      <CurrencyPairModal open={pairOpen} onClose={() => setPairOpen(false)} />
    </section>
  );
};

export default MarketRate;
