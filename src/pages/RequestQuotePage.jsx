import { motion } from "framer-motion";
import { Download, Mail, MapPin, MessageCircle } from "lucide-react";
import addressMap from "../assets/address.png";
import { downloadAllBrochures } from "../utils/downloadBrochures";
import "../styles/request-quote-page.css";

const PHONE = "+91 9320005152";
const EMAIL = "sales@fainauniversal.com";
const OFFICE = "Vijaya Bhavan, Santacruz (E), Mumbai – 400055";
const POSTAL =
  "GRD/2 Vijaya Bhavan, CTS – 61, Prabhat Colony Road No.7, Santacruz (East), Opp. Albert Mension, Mumbai – 400 056. India";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE)}`;

export default function RequestQuotePage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Trade inquiry from website")}`;
  };

  return (
    <main className="quote-page">
      <motion.div
        className="quote-page__inner"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="quote-page__grid">
          <motion.section
            className="quote-page__address"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h1 className="quote-page__title">Our Postal Address</h1>
            <p className="quote-page__address-text">{POSTAL}</p>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="quote-page__map-link"
              aria-label="Open location on Google Maps"
            >
              <motion.img
                src={addressMap}
                alt="Map showing Vijaya Bhavan, Santacruz East, Mumbai"
                className="quote-page__map-img"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          </motion.section>

          <motion.section
            className="quote-page__form-wrap"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <h2 className="quote-page__form-title">Don&apos;t Hesitate</h2>
            <p className="quote-page__form-sub">
              Don&apos;t hesitate to contact us for any kind of information
            </p>

            <form className="quote-page__form" onSubmit={handleSubmit}>
              <label className="quote-page__field">
                <span className="sr-only">Your name</span>
                <input type="text" name="name" placeholder="Enter your name" required />
              </label>
              <label className="quote-page__field">
                <span className="sr-only">Email</span>
                <input type="email" name="email" placeholder="Your email address" required />
              </label>
              <label className="quote-page__field">
                <span className="sr-only">Subject</span>
                <input type="text" name="subject" placeholder="What's your email about?" />
              </label>
              <label className="quote-page__field">
                <span className="sr-only">Message</span>
                <textarea name="message" rows={5} placeholder="How can we help?" required />
              </label>
              <motion.button
                type="submit"
                className="quote-page__submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>

            <motion.button
              type="button"
              className="quote-page__brochure"
              onClick={downloadAllBrochures}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={18} />
              Download Brochure
            </motion.button>
          </motion.section>
        </div>

        <motion.footer
          className="quote-page__bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <a href="tel:+919320005152" className="quote-page__bar-item">
            <MessageCircle size={22} strokeWidth={1.75} />
            <div>
              <strong>Drop Us A Call</strong>
              <span>{PHONE}</span>
            </div>
          </a>
          <a href={`mailto:${EMAIL}`} className="quote-page__bar-item">
            <Mail size={22} strokeWidth={1.75} />
            <div>
              <strong>Or Email Us</strong>
              <span>{EMAIL}</span>
            </div>
          </a>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="quote-page__bar-item">
            <MapPin size={22} strokeWidth={1.75} />
            <div>
              <strong>Head Office</strong>
              <span>{OFFICE}</span>
            </div>
          </a>
        </motion.footer>
      </motion.div>
    </main>
  );
}
