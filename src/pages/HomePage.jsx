import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import ProductsExport from "../components/ProductsExport";
import GlobalPresence from "../components/GlobalPresence";
import FarmJourney from "../components/home/FarmJourney";
import Infrastructure from "../components/home/Infrastructure";
import WhyChooseUs from "../components/home/WhyChooseUs";
import CertificationsWall from "../components/home/CertificationsWall";
import Sustainability from "../components/home/Sustainability";
import Leadership from "../components/home/Leadership";
import Insights from "../components/home/Insights";
import "../components/home-sections.css";
import "../styles/corporate-sections.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ProductsExport />
      <Infrastructure />
      <GlobalPresence />
      <FarmJourney />
      <WhyChooseUs />
      <CertificationsWall />
      <Sustainability />
      <Leadership />
      <Insights />
    </>
  );
}
