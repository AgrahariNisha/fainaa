import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero1.png";
import "../styles/story-pages.css";

export default function MediaPage() {
  return (
    <main className="story-page media-page">
      <section className="story-hero story-hero--compact">
        <img src={heroImg} alt="Faina produce story" className="story-hero__image" />
        <div className="story-hero__content">
          <p className="story-eyebrow">Media</p>
          <h1 className="story-hero__title">Watch Our Story</h1>
          <p className="story-hero__text">
            See how Faina Universal Co. connects Indian agriculture with global markets through quality,
            care and reliable export practices.
          </p>
        </div>
      </section>

      <section className="story-section story-section--soft">
        <div className="story-section__inner">
          <div className="media-video">
            <div className="media-video__head">
              <div className="media-video__icon">
                <Play size={22} fill="currentColor" />
              </div>
              <div>
                <p className="story-eyebrow">Featured Video</p>
                <h2>Faina Universal Co. Journey</h2>
              </div>
            </div>
            <div className="media-video__frame">
              <iframe
                src="https://www.youtube.com/embed/pioRc1Dipjs"
                title="Faina Universal Co. story video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <Link to="/request-quote" className="story-button">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
