import { useState } from "react";
import { Globe, Leaf, Share2, Handshake } from "lucide-react";
import { useCountUp, useInViewOnce } from "../hooks/useCountUp";
import CountryModal from "./CountryModal";
import "../styles/product-detail.css";
import mapImage from "../assets/map.png";
import grapesProduct from "../assets/GRAPES.png";
import pomegranateProduct from "../assets/POMEGRANATES.png";
import bananaProduct from "../assets/BANANA.png";
import riceProduct from "../assets/RICE.png";

const featureCards = [
  {
    id: "network",
    title: "Strong Global Network",
    description: "Seamless supply chain across continents.",
    icon: Globe,
  },
  {
    id: "trust",
    title: "Trusted Worldwide",
    description: "Long-term partnerships with global importers.",
    icon: Handshake,
  },
];

const presenceStats = [
  { id: "countries", end: 50, suffix: "+", label: "Countries Served", icon: Globe },
  { id: "volume", end: 100, suffix: "K+ MT", label: "Annual Export Volume", icon: Leaf },
  { id: "network", text: "Global", label: "Distribution Network", icon: Share2 },
  { id: "partners", end: 100, suffix: "+", label: "Global Partners", icon: Handshake },
];

export const countryData = [
  {
    id: "uae",
    name: "United Arab Emirates",
    mapLabel: "UAE",
    volume: "12,500 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Pomegranate", src: pomegranateProduct },
      { name: "Banana", src: bananaProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "45%",
    left: "59%",
  },
  {
    id: "usa",
    name: "United States",
    mapLabel: "USA",
    volume: "18,000 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Banana", src: bananaProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "37%",
    left: "16%",
  },
  {
    id: "canada",
    name: "Canada",
    mapLabel: "Canada",
    volume: "8,200 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Pomegranate", src: pomegranateProduct },
    ],
    top: "19%",
    left: "13%",
  },
  {
    id: "uk",
    name: "United Kingdom",
    mapLabel: "UK",
    volume: "6,500 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Banana", src: bananaProduct },
    ],
    top: "21%",
    left: "43%",
  },
  {
    id: "germany",
    name: "Germany",
    mapLabel: "Germany",
    volume: "7,100 MT",
    topProducts: [
      { name: "Pomegranate", src: pomegranateProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "31%",
    left: "45%",
  },
  {
    id: "china",
    name: "China",
    mapLabel: "China",
    volume: "16,800 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Banana", src: bananaProduct },
    ],
    top: "33%",
    left: "80%",
  },
  {
    id: "japan",
    name: "Japan",
    mapLabel: "Japan",
    volume: "5,700 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "41%",
    left: "89%",
  },
  {
    id: "brazil",
    name: "Brazil",
    mapLabel: "Brazil",
    volume: "11,200 MT",
    topProducts: [
      { name: "Banana", src: bananaProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "66%",
    left: "28%",
  },
  {
    id: "spain",
    name: "Spain",
    mapLabel: "Spain",
    volume: "4,600 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Pomegranate", src: pomegranateProduct },
    ],
    top: "43%",
    left: "43%",
  },
  {
    id: "south-africa",
    name: "South Africa",
    mapLabel: "South Africa",
    volume: "9,000 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Banana", src: bananaProduct },
    ],
    top: "84%",
    left: "51%",
  },
  {
    id: "netherlands",
    name: "Netherlands",
    mapLabel: "Netherlands",
    volume: "4,100 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Pomegranate", src: pomegranateProduct },
    ],
    top: "18%",
    left: "50%",
  },
  {
    id: "russia",
    name: "Russia",
    mapLabel: "Russia",
    volume: "5,900 MT",
    topProducts: [
      { name: "Grapes", src: grapesProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "15%",
    left: "69%",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    mapLabel: "Malaysia",
    volume: "4,800 MT",
    topProducts: [
      { name: "Banana", src: bananaProduct },
      { name: "Rice", src: riceProduct },
    ],
    top: "58%",
    left: "80%",
  },
];

function PresenceStat({ stat, animate }) {
  const count = useCountUp(stat.end, { enabled: animate && stat.end != null });
  const Icon = stat.icon;

  const displayValue = stat.text
    ? animate
      ? stat.text
      : "—"
    : animate
      ? `${count}${stat.suffix}`
      : `0${stat.suffix}`;

  return (
    <div className="global-presence__stat">
      <div className="global-presence__stat-icon">
        <Icon strokeWidth={1.75} />
      </div>
      <div>
        <p className="global-presence__stat-value">{displayValue}</p>
        <p className="global-presence__stat-label">{stat.label}</p>
      </div>
    </div>
  );
}

export default function GlobalPresence() {
  const [ref, inView] = useInViewOnce({ threshold: 0.3, rootMargin: "0px 0px -8% 0px" });
  const [selectedCountry, setSelectedCountry] = useState(null);
  const activeCountry = countryData.find((c) => c.id === selectedCountry);

  return (
    <section className="global-presence" id="global-presence" ref={ref} aria-labelledby="global-presence-heading">
      <div className="global-presence__inner">
        <div className="global-presence__split">
          <div className="global-presence__content">
            <div className="global-presence__intro">
              <p className="global-presence__eyebrow">Global Presence</p>
              <h2 id="global-presence-heading" className="global-presence__title">
                Delivering Excellence Across the World
              </h2>
              <p className="global-presence__subtitle">
                From India to the world — we connect premium agricultural produce to global markets with
                trust, quality and reliability.
              </p>
            </div>

            <div className="global-presence__feature-list">
              {featureCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.id} className="global-presence__feature">
                    <div className="global-presence__feature-icon">
                      <Icon strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="global-presence__feature-title">{card.title}</p>
                      <p className="global-presence__feature-desc">{card.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="global-presence__map-wrap">
            <img src={mapImage} alt="Global export routes from India" className="global-presence__map-img" />
            <div className="global-presence__map-hotspots">
              {countryData.map((country) => (
                <button
                  key={country.id}
                  type="button"
                  className={`global-presence__map-hotspot ${selectedCountry === country.id ? "global-presence__map-hotspot--active" : ""}`}
                  style={{ top: country.top, left: country.left }}
                  onClick={() => setSelectedCountry(country.id)}
                  aria-label={`${country.name} — click for export details`}
                >
                  <span className="global-presence__map-pin" />
                  <span className="global-presence__map-pin-label">{country.mapLabel ?? country.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="global-presence__stats">
          {presenceStats.map((stat) => (
            <PresenceStat key={stat.id} stat={stat} animate={inView} />
          ))}
        </div>

        <div className="global-presence__country-marquee">
          <div className="global-presence__country-track">
            {[...countryData, ...countryData].map((country, index) => (
              <button
                key={`${country.id}-${index}`}
                type="button"
                className="global-presence__country-item"
                onClick={() => setSelectedCountry(country.id)}
              >
                {country.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CountryModal country={activeCountry} onClose={() => setSelectedCountry(null)} />
    </section>
  );
}
