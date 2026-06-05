import { useEffect } from "react";
import { X } from "lucide-react";

export default function CountryModal({ country, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  if (!country) return null;

  return (
    <div className="country-modal" role="dialog" aria-modal="true" aria-labelledby="country-modal-title">
      <button type="button" className="country-modal__backdrop" onClick={onClose} aria-label="Close" />
      <div className="country-modal__box">
        <button type="button" className="country-modal__close" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>

        <h3 id="country-modal-title" className="country-modal__name">
          {country.name}
        </h3>
        <p className="country-modal__label">Annual Export Volume</p>
        <p className="country-modal__volume">{country.volume}</p>

        <div className="country-modal__products">
          <p className="country-modal__section">Top Products</p>
          <div className="country-modal__product-grid">
            {country.topProducts.map((product) => (
              <div key={product.name} className="country-modal__product">
                <img src={product.src} alt={product.name} />
                <span>{product.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
