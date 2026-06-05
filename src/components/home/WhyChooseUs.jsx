import {
  Snowflake,
  BadgeCheck,
  Globe2,
  Handshake,
  SearchCheck,
  Ship,
} from "lucide-react";
import { whyChooseUs } from "../../data/homeContent";

const icons = [Globe2, SearchCheck, BadgeCheck, Snowflake, Handshake, Ship];

export default function WhyChooseUs() {
  return (
    <section className="corp-section why-choose" aria-labelledby="why-choose-heading">
      <div className="corp-section__inner">
        <h2 id="why-choose-heading" className="corp-section__title">
          Why Global Buyers Choose Faina
        </h2>

        <div className="why-choose__grid">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.title} className="why-choose__card">
                <div className="why-choose__icon">
                  <Icon strokeWidth={1.75} />
                </div>
                <h3 className="why-choose__card-title">{item.title}</h3>
                <p className="why-choose__card-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
