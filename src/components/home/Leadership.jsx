import ourValuesImg from "../../assets/our-values.jpg";

export default function Leadership() {
  return (
    <section className="corp-section leadership" id="leadership" aria-labelledby="leadership-heading">
      <div className="corp-section__inner leadership__inner">
        <div className="leadership__photo-wrap">
          <img
            src={ourValuesImg}
            alt="Faina leadership"
            className="leadership__photo"
            loading="lazy"
          />
        </div>
        <div className="leadership__content">
          <h2 id="leadership-heading" className="leadership__title">
            Leadership Message
          </h2>
          <p className="leadership__text">
            At Faina Universal Co., we connect Indian agriculture to global markets with integrity,
            quality and long-term partnerships. Our mission is to deliver premium produce while
            uplifting farmers and meeting the highest international standards — from farm selection
            to the retail shelf worldwide.
          </p>
          <p className="leadership__sign">— Leadership, Faina Universal Co.</p>
        </div>
      </div>
    </section>
  );
}
