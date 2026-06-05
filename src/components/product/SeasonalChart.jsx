import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const MONTH_ORDER = [
  "Nov",
  "Dec",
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
];

function buildGradient(availableMonths) {
  const set = new Set(availableMonths);
  const slice = 100 / 12;
  const stops = MONTH_ORDER.map((key, i) => {
    const color = set.has(key) ? "#541e61" : "#e8e4ea";
    return `${color} ${i * slice}% ${(i + 1) * slice}%`;
  });
  return `conic-gradient(from 0deg, ${stops.join(", ")})`;
}

export default function SeasonalChart({ availableMonths, summary }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const gradient = buildGradient(availableMonths);
  const isAllYear = availableMonths.length === 12;

  return (
    <div className="seasonal-chart" ref={ref}>
      <h3 className="product-detail__chart-heading">Seasonal availability</h3>
      {summary && <p className="seasonal-chart__summary">{summary}</p>}

      <motion.div
        className={`seasonal-chart__donut${isAllYear ? " seasonal-chart__donut--all-year" : ""}`}
        style={{ background: gradient }}
        role="img"
        aria-label={`Season: ${summary}`}
        initial={{ opacity: 0, scale: 0.82, rotate: -18 }}
        animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.82, rotate: -18 }}
        transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <motion.div
          className="seasonal-chart__donut-hole"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <ul className="seasonal-chart__months" aria-hidden="true">
          {MONTH_ORDER.map((key, i) => (
            <motion.li
              key={key}
              className={`seasonal-chart__month seasonal-chart__month--${i + 1} ${
                availableMonths.includes(key) ? "seasonal-chart__month--on" : ""
              }`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.35, delay: 0.35 + i * 0.04 }}
            >
              {key}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <div className="seasonal-chart__legend">
        <span>
          <i className="seasonal-chart__dot seasonal-chart__dot--on" /> Available
        </span>
        <span>
          <i className="seasonal-chart__dot" /> Unavailable
        </span>
      </div>
    </div>
  );
}
