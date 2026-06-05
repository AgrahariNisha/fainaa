import { certifications } from "../../data/homeContent";

export default function CertificationsWall() {
  return (
    <section className="corp-section certifications" id="certifications" aria-labelledby="certs-heading">
      <div className="corp-section__inner">
        <h2 id="certs-heading" className="corp-section__title">
          Certifications
        </h2>
        <p className="corp-section__subtitle">
          Internationally recognised standards that give importers confidence in every shipment.
        </p>

        <div className="certifications__marquee">
          <div className="certifications__track">
            {[...certifications, ...certifications].map((cert, i) => (
              <div key={`${cert.name}-${i}`} className="certifications__item">
                <img src={cert.image} alt={cert.name} className="certifications__logo" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
