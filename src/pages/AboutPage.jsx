import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroVideo from "../assets/about page vedio.mp4";
import overviewImage from "../assets/faina-transparent.png";
import novaLogo from "../assets/nova-transparent.png";
import farmImage from "../assets/farm.png";
import harvestingImage from "../assets/harvesting.png";
import qualityImage from "../assets/Quality Inspection.png";
import packagingImage from "../assets/packing.png";
import exportImage from "../assets/export.png";
import globalImage from "../assets/global.png";
import "../styles/about-page.css";

const journeySteps = [
  {
    title: "Farm Selection",
    text: "We work with selected farms that follow reliable growing practices and consistent crop care.",
    image: farmImage,
  },
  {
    title: "Harvesting",
    text: "Produce is harvested at the right maturity window to protect freshness, taste and shelf life.",
    image: harvestingImage,
  },
  {
    title: "Quality Inspection",
    text: "Every batch is checked for grade, size, appearance and export suitability before dispatch.",
    image: qualityImage,
  },
  {
    title: "Packaging",
    text: "Fruit is packed in market-ready formats with careful handling for cold-chain movement.",
    image: packagingImage,
  },
  {
    title: "Export",
    text: "Documentation, container planning and shipment coordination are handled with export precision.",
    image: exportImage,
  },
  {
    title: "Global Delivery",
    text: "Our network supports smooth delivery to international buyers with dependable timelines.",
    image: globalImage,
  },
];

const partnerBenefits = [
  {
    icon: "🌱",
    title: "Trusted Farming",
    text: "Working with selected farms following good agricultural practices.",
  },
  {
    icon: "📦",
    title: "Quality Packaging",
    text: "Ensuring freshness through advanced packaging solutions.",
  },
  {
    icon: "🌍",
    title: "Global Reach",
    text: "Serving international markets with reliable supply.",
  },
  {
    icon: "🚢",
    title: "Efficient Logistics",
    text: "Smooth movement from farms to customers.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero__video-wrap">
          <video
            className="about-hero__video"
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        <div className="about-hero__overlay" />

        <div className="about-hero__inner">
          <motion.div
            className="about-hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p className="about-hero__eyebrow">About Us</p>
            <h1 className="about-hero__title">Growing Excellence From Farm To World</h1>
            <p className="about-hero__subtitle">
              FAINA Universal Co. delivers fresh, safe and premium agricultural products through a trusted global supply chain that supports farmers, partners and customers.
            </p>
            <div className="about-hero__actions">
              <Link to="/media" className="about-hero__cta">
                Discover Our Journey
              </Link>
              <Link to="/request-quote" className="about-hero__secondary">
                Request A Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="about-overview">
        <div className="about-overview__grid">
          <motion.div
            className="about-overview__image"
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <img src={overviewImage} alt="FAINA brand logo" />
          </motion.div>

          <motion.div
            className="about-overview__content about-overview__content--dark"
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="about-overview__brand">
              <img src={novaLogo} alt="Nova Fresh logo" />
            </div>
            <span className="about-overview__eyebrow">Who We Are</span>
            <h2 className="about-overview__title">FAINA UNIVERSAL CO.</h2>
            <p className="about-overview__text">
              <strong>FAINA UNIVERSAL CO.</strong> is a general trading company specialized in the field of fresh fruits and vegetables. Faina Universal Co. has been constantly leveraging its diverse portfolio of fresh produce by some of the most successful growers in India. Our agriculture experts are in their businesses for decades, and are successfully implementing cutting edge technology with the best farm practices partnering with our growers.
            </p>
            <p className="about-overview__text">
              We take a great pride in assisting our partners all around the globe by delivering top quality produce in respectable timeframes. We believe in delivering the right quality product at the right time.
            </p>
            <ul className="about-overview__points">
              <li>Premium Quality Products</li>
              <li>Global Export Network</li>
              <li>Food Safety Focus</li>
              <li>Reliable Supply Chain</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="about-mission-vision">
        <div className="about-section-head">
          <span className="about-section-head__label">Our Purpose</span>
          <h2>Our Mission & Vision</h2>
        </div>

        <div className="mission-vision__cards">
          <motion.article
            className="vision-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h3>Our Mission</h3>
            <blockquote>
              Our mission is to deliver fresh, safe and high-quality agricultural products while creating value for farmers, partners and customers worldwide.
            </blockquote>
          </motion.article>

          <motion.article
            className="vision-card vision-card--accent"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h3>Our Vision</h3>
            <blockquote>
              Our vision is to become a globally trusted agricultural export company recognized for quality, innovation and sustainable growth.
            </blockquote>
          </motion.article>
        </div>

        <div className="about-journey">
          <h3 className="about-journey__title">From Farm To Global Delivery</h3>
          <ol className="about-journey__steps">
            {journeySteps.map((step, index) => (
              <motion.li
                key={step.title}
                className="about-journey__step"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="about-journey__copy">
                  <span className="about-journey__num">{index + 1}</span>
                  <div>
                    <h4 className="about-journey__label">{step.title}</h4>
                    <p className="about-journey__text">{step.text}</p>
                  </div>
                </div>
                <motion.div
                  className="about-journey__media"
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                >
                  <img src={step.image} alt={step.title} loading="lazy" />
                </motion.div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-why">
        <div className="about-section-head">
          <span className="about-section-head__label">Why Choose FAINA</span>
          <h2>Why Partner With Us</h2>
          <p className="about-section-head__copy">
            We bring premium quality, innovation and reliable service together to help your business grow internationally.
          </p>
        </div>

        <div className="why-cards">
          {partnerBenefits.map((item) => (
            <motion.article
              key={item.title}
              className="why-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="why-card__icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>

        <div className="about-cta-panel">
          <p className="about-cta-panel__eyebrow">Let&apos;s Grow Together Globally</p>
          <p className="about-cta-panel__text">
            Partner with Faina Universal Co. for dependable supply, certified quality and export expertise.
          </p>
          <Link to="/request-quote" className="about-cta-panel__button">
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
