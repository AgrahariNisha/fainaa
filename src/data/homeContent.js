import grapesImg from "../assets/GRAPES.png";
import packingImg from "../assets/packing.jpg";
import distributionImg from "../assets/distribution-network.jpg";
import ourValuesImg from "../assets/our-values.jpg";
import heroImg from "../assets/hero.png";
import grapeSeasonImg from "../assets/grapes export season.png";
import marketTrendImg from "../assets/market trend.png";
import packagingSolutionImg from "../assets/packaging solution.png";
import supplyChainImg from "../assets/supply chain.png";

import certGlobalgap from "../assets/certs/globalgap.png";
import certBrcgs from "../assets/certs/brcgs.jpg";
import certGrasp from "../assets/certs/grasp.png";
import certSedex from "../assets/certs/sedex.jpg";
import certApeda from "../assets/certs/apeda.png";
import certAgmark from "../assets/certs/agmark.png";
import certAeo from "../assets/certs/aeo.jpg";

export const farmJourneySteps = [
  { label: "Farm Selection", image: ourValuesImg },
  { label: "Cultivation", image: heroImg },
  { label: "Harvest", image: grapesImg },
  { label: "Packing", image: packingImg },
  { label: "Cold Chain", image: distributionImg },
  { label: "Export", image: distributionImg },
  { label: "Retail Shelf", image: grapesImg },
];

export const infrastructureStats = [
  { end: 25, suffix: "+", label: "Farms" },
  { end: 10, suffix: "+", label: "Packhouses" },
  { end: 8, suffix: "+", label: "Cold Storage" },
  { end: 100, suffix: "+", label: "Reefer Containers" },
  { end: 15, suffix: "+", label: "Warehouses" },
];

export const whyChooseUs = [
  {
    title: "🌍 Global Market Expertise",
    desc: "Serving diverse international markets with an understanding of varying quality, packaging, and compliance requirements.",
  },
  {
    title: "🔍 End-to-End Traceability",
    desc: "Complete visibility throughout the supply chain, from cultivation and sourcing to final delivery.",
  },
  {
    title: "🏆 Consistent Quality",
    desc: "Strict quality monitoring and standardized processes ensure product consistency across every shipment.",
  },
  {
    title: "❄️ Cold Chain Excellence",
    desc: "Advanced handling, storage, and transportation practices designed to preserve freshness and product integrity.",
  },
  {
    title: "🤝 Customer-Centric Approach",
    desc: "Building long-term partnerships through responsiveness, flexibility, and reliable service.",
  },
  {
    title: "🚢 Efficient Global Logistics",
    desc: "Strong logistics coordination and shipping expertise to ensure smooth and timely international deliveries.",
  },
];

export const certifications = [
  { name: "GlobalG.A.P", image: certGlobalgap },
  { name: "BRCGS", image: certBrcgs },
  { name: "GRASP", image: certGrasp },
  { name: "SEDEX SMETA", image: certSedex },
  { name: "Star Export House", image: certApeda },
  { name: "AGMARK", image: certAgmark },
  { name: "AEO", image: certAeo },
];

export const sustainabilityItems = [
  {
    title: "Farmer Development",
    desc: "Training and fair partnerships that help grower communities thrive.",
  },
  {
    title: "Ethical Sourcing",
    desc: "Responsible supply chains built on transparency, fairness and trust.",
  },
  {
    title: "Environmental Commitment",
    desc: "Sustainable practices that protect soil, water and long-term farm health.",
  },
];

export const insights = [
  {
    title: "Grape Export Season",
    desc: "Key windows, varieties and market demand for Indian table grapes.",
    image: grapeSeasonImg,
  },
  {
    title: "Market Trends",
    desc: "How global buyers are sourcing premium fresh produce from India.",
    image: marketTrendImg,
  },
  {
    title: "Packaging Solutions",
    desc: "Carton specs, cold-chain packing and shelf-ready formats.",
    image: packagingSolutionImg,
  },
  {
    title: "Supply Chain Updates",
    desc: "Port logistics, reefer planning and on-time export delivery.",
    image: supplyChainImg,
  },
];

export const footerLinks = {
  about: [
    { label: "Our Story", path: "/about" },
    { label: "Leadership", path: "/about#leadership" },
    { label: "Global Presence", path: "/#global-presence" },
  ],
  products: [
    { label: "Table Grapes", path: "/products" },
    { label: "Fresh Fruits", path: "/products" },
  ],
  infrastructure: [
    { label: "Packhouses", path: "/infrastructure" },
    { label: "Cold Storage", path: "/infrastructure" },
    { label: "Logistics", path: "/infrastructure" },
  ],
  resources: [
    { label: "Brochures", path: "/brochures/faina-grapes.pdf", external: true },
    { label: "Certifications", path: "/certifications" },
    { label: "Media", path: "/media" },
  ],
};
