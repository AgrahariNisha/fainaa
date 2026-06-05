import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { exportProducts } from "../data/products";
import { downloadAllBrochures } from "../utils/downloadBrochures";
import "../styles/products-page.css";

function ProductCatalogCard({ product, index }) {
  return (
    <article
      className="catalog-card"
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      <Link to={`/products/${product.id}`} className="catalog-card__link">
        <div className="catalog-card__media catalog-card__media--cut">
          <img src={product.image} alt={product.title} className="catalog-card__img" loading="lazy" />
          <div className="catalog-card__overlay">
            <p className="catalog-card__desc">{product.description}</p>
            <span className="catalog-card__cta">
              View product details
              <ArrowRight size={16} />
            </span>
          </div>
        </div>
        <h3 className="catalog-card__title">{product.title}</h3>
      </Link>
    </article>
  );
}

export default function ProductsPage() {
  return (
    <section className="products-page" aria-labelledby="products-page-heading">
      <div className="products-page__inner">
        <Link to="/products" className="products-page__back">
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <header className="products-page__header">
          <h1 id="products-page-heading" className="products-page__heading">
            Our Products <span className="products-page__accent">(Export)</span>
          </h1>
          <p className="products-page__intro">
            Explore our export range. Hover a card to preview details, or open the full product page.
          </p>
        </header>

        <div className="products-page__grid">
          {exportProducts.map((product, i) => (
            <ProductCatalogCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="products-page__actions">
          <button
            type="button"
            onClick={downloadAllBrochures}
            className="products-page__btn products-page__btn--outline"
          >
            <Download size={18} />
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}
