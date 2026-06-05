import packingImg from "../../assets/packing.jpg";
import { useCountUp, useInViewOnce } from "../../hooks/useCountUp";
import { infrastructureStats } from "../../data/homeContent";

function InfraStat({ stat, animate }) {
  const count = useCountUp(stat.end, { enabled: animate });
  return (
    <div className="infra__stat">
      <p className="infra__stat-value">
        {animate ? `${count}${stat.suffix}` : `0${stat.suffix}`}
      </p>
      <p className="infra__stat-label">{stat.label}</p>
    </div>
  );
}

export default function Infrastructure() {
  const [ref, inView] = useInViewOnce({ threshold: 0.35 });

  return (
    <section
      className="infra"
      id="infrastructure"
      ref={ref}
      aria-labelledby="infra-heading"
      style={{ backgroundImage: `url(${packingImg})` }}
    >
      <div className="infra__overlay" />
      <div className="corp-section__inner infra__inner">
        <h2 id="infra-heading" className="infra__title">
          Our Infrastructure
        </h2>
        <div className="infra__stats">
          {infrastructureStats.map((stat) => (
            <InfraStat key={stat.label} stat={stat} animate={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
