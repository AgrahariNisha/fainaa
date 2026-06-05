import { useLocation } from "react-router-dom";
import ProductsPage from "../components/ProductsPage";
import ProductsHubPage from "./ProductsHubPage";
import ImportProductsPage from "./ImportProductsPage";
import CertificationsPage from "../pages/CertificationsPage";
import "../components/home-sections.css";

const titles = {
  "/about": "About Us",
  "/cultivation": "Cultivation",
  "/media": "Media",
  "/infrastructure": "Infrastructure",
  "/markets": "Global Markets",
};

export default function ContentPage() {
  const { pathname } = useLocation();

  if (pathname === "/products") {
    return <ProductsHubPage />;
  }

  if (pathname === "/products/export") {
    return <ProductsPage />;
  }

  if (pathname === "/products/import") {
    return <ImportProductsPage />;
  }

  if (pathname === "/certifications") {
    return <CertificationsPage />;
  }

  const title = titles[pathname] ?? "Page";

  return (
    <main className="page-shell">
      <h1 className="page-shell__title">{title}</h1>
      <p className="page-shell__text">Content coming soon.</p>
    </main>
  );
}
