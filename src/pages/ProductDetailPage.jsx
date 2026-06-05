import { Link, useParams } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import { allProducts } from "../data/products";

import { productDetails } from "../data/productDetails";

import ProductDetailView from "../components/product/ProductDetailView";

import "../styles/product-detail.css";



export default function ProductDetailPage() {

  const { slug } = useParams();

  const product = allProducts.find((p) => p.id === slug);
  const isImport = slug === "apple" || slug === "orange";

  const detail = productDetails[slug];



  if (!product || !detail) {

    return (

      <main className="page-shell product-detail-page">

        <p>Product not found.</p>

        <Link to="/products">Back to products</Link>

      </main>

    );

  }



  return (

    <main className="product-detail-page">

      <div className="product-detail-page__top">

        <Link to={isImport ? "/products/import" : "/products/export"} className="product-detail-page__back">
          <ArrowLeft size={18} />
          Back to Products
        </Link>

      </div>

      <ProductDetailView product={product} detail={detail} />

    </main>

  );

}

