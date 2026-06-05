import { Users, Handshake, Leaf } from "lucide-react";
import { sustainabilityItems } from "../../data/homeContent";

const icons = [Users, Handshake, Leaf];

export default function Sustainability() {
  return (
    <section className="corp-section sustainability" aria-labelledby="sustain-heading">
      <div className="corp-section__inner">
        <h2 id="sustain-heading" className="corp-section__title">
          Sustainability
        </h2>

        <div className="sustainability__grid">
          {sustainabilityItems.map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.title} className="sustainability__card">
                <div className="sustainability__icon">
                  <Icon strokeWidth={1.75} />
                </div>
                <h3 className="sustainability__title">{item.title}</h3>
                <p className="sustainability__desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
