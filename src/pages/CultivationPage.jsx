import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Globe2, Leaf, Sprout, Trees, Users } from "lucide-react";
import cultivationHero from "../assets/cultivation.png";
import farmImg from "../assets/farm.png";
import farmingImg from "../assets/farming.png";
import grapesImg from "../assets/GRAPES.png";
import harvestImg from "../assets/harvesting.png";
import qualityImg from "../assets/Quality Inspection.png";
import packingImg from "../assets/packing.png";
import "../styles/story-pages.css";

const cultivationSteps = [
  { title: "Farm Selection", text: "Careful selection of ideal locations and healthy plants.", image: farmImg },
  { title: "Soil Management", text: "Maintaining soil health and fertility for optimal growth.", image: farmingImg },
  { title: "Pruning & Training", text: "Structured pruning and training for better yield and quality.", image: grapesImg },
  { title: "Irrigation Management", text: "Efficient irrigation techniques for consistent moisture.", image: cultivationHero },
  { title: "Crop Protection", text: "Sustainable protection against pests and diseases.", image: farmImg },
  { title: "Residue Monitoring", text: "Regular monitoring to ensure safe produce.", image: farmingImg },
  { title: "Harvesting", text: "Harvesting at the right time for maximum quality.", image: harvestImg },
  { title: "Quality Inspection", text: "Checks for size, color and freshness.", image: qualityImg },
  { title: "Packing & Export", text: "Careful packing and timely export to global markets.", image: packingImg },
];

const sustainableCards = [
  {
    title: "Water Conservation",
    text: "Efficient irrigation techniques and water-saving practices for a sustainable future.",
    icon: Droplets,
  },
  {
    title: "Farmer Development",
    text: "Training, resources and support to empower farmers and rural communities.",
    icon: Users,
  },
  {
    title: "Responsible Farming",
    text: "Eco-friendly practices that support soil health, biodiversity and food safety.",
    icon: Leaf,
  },
  {
    title: "Carbon Reduction",
    text: "Cleaner practices that reduce footprint through energy, planting and handling improvements.",
    icon: Globe2,
  },
];

export default function CultivationPage() {
  return (
    <main className="story-page story-page--footer-gap">
      <section className="story-hero">
        <img src={cultivationHero} alt="Cultivated grape farm" className="story-hero__image" />
        <div className="story-hero__content">
          <p className="story-eyebrow">Our Cultivation</p>
          <h1 className="story-hero__title">Cultivating Quality From The Roots</h1>
          <p className="story-hero__text">
            Our cultivation practices focus on producing fresh, high-quality agricultural products through
            careful farming methods, sustainable practices and quality-focused processes.
          </p>
          <Link to="/products" className="story-button">
            Explore Our Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="story-section">
        <div className="story-section__inner">
          <div className="story-section__head">
            <h2>Committed To Sustainable Growth</h2>
          </div>
          <div className="process-line">
            {cultivationSteps.map((step, index) => (
              <article className="process-card" key={step.title}>
                <img src={step.image} alt="" className="process-card__image" loading="lazy" />
                <span className="process-card__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section story-section--soft">
        <div className="story-section__inner">
          <div className="feature-grid">
            {sustainableCards.map((card) => {
              const Icon = card.icon;
              return (
                <article className="feature-card" key={card.title}>
                  <div className="feature-card__icon">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="story-cta">
        <div className="story-cta__inner">
          <p className="story-eyebrow">Quality Begins At The Roots</p>
          <h2>Every Stage Is Monitored With Care</h2>
          <p>
            From farm selection to packing, our cultivation process is built to help produce meet global
            quality expectations with consistency.
          </p>
          <Link to="/request-quote" className="story-button story-button--gold">
            Partner With Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
