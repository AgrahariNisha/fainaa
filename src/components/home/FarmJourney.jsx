import { PackageCheck, Ship, ShoppingBasket, Snowflake, Sprout, Tractor, Wheat } from "lucide-react";
import { farmJourneySteps } from "../../data/homeContent";

const journeyIcons = {
  "Farm Selection": Sprout,
  Cultivation: Tractor,
  Harvest: Wheat,
  Packing: PackageCheck,
  "Cold Chain": Snowflake,
  Export: Ship,
  "Retail Shelf": ShoppingBasket,
};

export default function FarmJourney() {
  return (
    <section className="corp-section farm-journey" aria-labelledby="farm-journey-heading">
      <div className="corp-section__inner">
        <h2 id="farm-journey-heading" className="corp-section__title">
          Farm to Consumer Journey
        </h2>

        <div className="farm-journey__track">
          <div className="farm-journey__line" aria-hidden="true" />
          <ol className="farm-journey__steps">
            {farmJourneySteps.map((step, i) => (
              <li key={step.label} className="farm-journey__step">
                <div className="farm-journey__node">
                  {(() => {
                    const Icon = journeyIcons[step.label] ?? Sprout;
                    return <Icon className="farm-journey__icon" strokeWidth={1.8} aria-hidden="true" />;
                  })()}
                  <span className="farm-journey__num">{i + 1}</span>
                </div>
                <p className="farm-journey__label">{step.label}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
