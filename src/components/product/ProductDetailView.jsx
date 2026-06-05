import SeasonalChart from "./SeasonalChart";
import GrapeProductionSchedule from "./GrapeProductionSchedule";

function SpecBlock({ spec }) {
  return (
    <>
      <h3 className="product-detail__chart-heading">{spec.heading}</h3>
      {spec.type === "list" && (
        <ul>
          {spec.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {spec.type === "text" && <p>{spec.text}</p>}
      {spec.type === "lines" && (
        <div className="product-detail__packaging-text">
          {spec.lines.map((line, i) => (
            <p key={i}>
              {line.strong && <strong>{line.strong} </strong>}
              {line.text}
            </p>
          ))}
        </div>
      )}
      {spec.type === "placeholder" && (
        <p className="product-detail__placeholder">{spec.text}</p>
      )}
    </>
  );
}

export default function ProductDetailView({ product, detail }) {
  const { title, heroCaption, paragraphs, specs, seasonal, showProductionSchedule } = detail;
  const heroImage = detail.heroImage ?? product.image;

  return (
    <article className="product-detail">
      <div className="product-detail__hero">
        <div className="product-detail__hero-media">
          <div className="product-detail__hero-frame" />
          <img src={heroImage} alt={title} className="product-detail__hero-img" />
          {heroCaption && <p className="product-detail__hero-caption">{heroCaption}</p>}
        </div>
        <div className="product-detail__hero-copy">
          <p className="product-detail__eyebrow">FAINA UNIVERSAL CO.</p>
          <h1 className="product-detail__title">{title}</h1>
          {paragraphs.map((text, i) => (
            <p key={i} className="product-detail__text">
              {text}
            </p>
          ))}
        </div>
      </div>

      <div className="product-detail__info-grid">
        <div className="product-detail__specs">
          {specs.map((spec) => (
            <SpecBlock key={spec.heading} spec={spec} />
          ))}
        </div>

        <SeasonalChart availableMonths={seasonal.months} summary={seasonal.summary} />
      </div>

      {showProductionSchedule && <GrapeProductionSchedule />}
    </article>
  );
}
