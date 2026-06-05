import { useState } from "react";
import { Link } from "react-router-dom";
import heroVideo from "../assets/HOME PAGE VIDEO.mp4";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__media">
        <video
          className={`hero__video ${videoReady ? "hero__video--ready" : ""}`}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoReady(true)}
        />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">FROM OUR FARMS TO THE WORLD —</p>

        <h1 className="hero__title">
          Connecting Indian Agriculture to{" "}
          <span className="hero__title-accent">Global Markets</span>
        </h1>

        <p className="hero__subtitle">
          Premium quality produce. Global standards. Delivering freshness, reliability &amp; trust
          worldwide.
        </p>

        <div className="hero__actions">
          <Link to="/products" className="hero__btn hero__btn--primary">
            Explore Products
            <ArrowRight size={18} />
          </Link>
          <Link to="/request-quote" className="hero__btn hero__btn--outline">
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>

        <Link to="/media" className="hero__watch">
          <span className="hero__play" aria-hidden="true">
            <Play size={14} fill="currentColor" />
          </span>
          Watch Our Story
        </Link>
      </div>
    </section>
  );
}
