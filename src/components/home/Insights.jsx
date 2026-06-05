import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { insights } from "../../data/homeContent";

export default function Insights() {
  return (
    <section className="corp-section insights" id="insights" aria-labelledby="insights-heading">
      <div className="corp-section__inner">
        <h2 id="insights-heading" className="corp-section__title">
          Insights &amp; Knowledge Center
        </h2>

        <div className="insights__grid">
          {insights.map((item) => (
            <article key={item.title} className="insights__card">
              <img src={item.image} alt="" className="insights__img" loading="lazy" />
              <div className="insights__body">
                <h3 className="insights__card-title">{item.title}</h3>
                <p className="insights__card-desc">{item.desc}</p>
                <Link to="/markets" className="insights__link">
                  Read More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
