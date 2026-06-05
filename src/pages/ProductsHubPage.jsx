import { Link } from "react-router-dom";
import { ArrowRight, Download, Package } from "lucide-react";
import { downloadAllBrochures } from "../utils/downloadBrochures";
import "../styles/products-hub.css";

export default function ProductsHubPage() {
  return (
    <section className="products-hub" aria-labelledby="products-hub-heading">
      <div className="products-hub__inner">
        <header className="products-hub__header">
          <h1 id="products-hub-heading" className="products-hub__title">
            Our Products
          </h1>
          <p className="products-hub__intro">
            Choose export or import range to explore our full product catalogue.
          </p>
        </header>

        <div className="products-hub__options">
          <Link to="/products/export" className="products-hub__card">
            <span className="products-hub__card-icon" aria-hidden="true">
              <Package strokeWidth={1.75} />
            </span>
            <h2>Export</h2>
            <p>Table grapes, banana, pomegranate, rice, tea, corn, coffee and more.</p>
            <span className="products-hub__card-link">
              View export products
              <ArrowRight size={18} />
            </span>
          </Link>

          <Link to="/products/import" className="products-hub__card products-hub__card--import">
            <span className="products-hub__card-icon" aria-hidden="true">
              <Package strokeWidth={1.75} />
            </span>
            <h2>Import</h2>
            <p>Apple and orange — premium import fruits for your market.</p>
            <span className="products-hub__card-link">
              View import products
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>

        <div className="products-hub__actions">
          <button type="button" onClick={downloadAllBrochures} className="products-hub__brochure">
            <Download size={18} />
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}
