import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { importProducts } from "../data/products";
import "../styles/products-page.css";

function ImportProductCard({ product, index }) {
  return (
    <article
      className="catalog-card catalog-card--import"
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

export default function ImportProductsPage() {
  const [apple, orange] = importProducts;

  return (
    <section className="products-page" aria-labelledby="import-products-heading">
      <div className="products-page__inner">
        <Link to="/products" className="products-page__back">
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <header className="products-page__header">
          <h1 id="import-products-heading" className="products-page__heading">
            Our Products <span className="products-page__accent">(Import)</span>
          </h1>
          <p className="products-page__intro">
            Premium import fruits — apple and orange — sourced and packed for international partners.
          </p>
        </header>

        <div className="products-page__import-row">
          <ImportProductCard product={apple} index={0} />

          <div className="products-page__import-inquiry">
            <Link to="/request-quote" className="products-page__inquiry-btn" aria-label="Trade inquiry — request a quote">
              Trade Inquiry
              <ArrowRight size={18} />
            </Link>
            <p className="products-page__inquiry-hint">Request a custom quote for import volumes</p>
          </div>

          <ImportProductCard product={orange} index={1} />
        </div>
      </div>
    </section>
  );
}
