import { motion } from "framer-motion";
import { certificationsPageData } from "../data/certificationsPage";
import "../styles/certifications-page.css";

function CertCard({ item, index }) {
  return (
    <motion.article
      className="cert-page__card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6, boxShadow: "0 18px 40px rgba(84, 30, 97, 0.16)" }}
    >
      <div className={`cert-page__card-logo-wrap${item.isPlaceholder ? " cert-page__card-logo-wrap--blank" : ""}`}>
        <img
          src={item.image}
          alt={item.isPlaceholder ? "" : item.name}
          className={`cert-page__card-logo${item.isPlaceholder ? " cert-page__card-logo--blank" : ""}`}
          loading="lazy"
        />
      </div>
      <h3 className="cert-page__card-name">{item.name}</h3>
      {item.description && <p className="cert-page__card-desc">{item.description}</p>}
      {item.subtitle && <p className="cert-page__card-sub">{item.subtitle}</p>}
    </motion.article>
  );
}

export default function CertificationsPage() {
  const { title, subtitle, categories } = certificationsPageData;

  return (
    <main className="cert-page">
      <motion.header
        className="cert-page__hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="cert-page__title">{title}</h1>
        <p className="cert-page__subtitle">{subtitle}</p>
      </motion.header>

      <div className="cert-page__grid">
        {categories.map((category, catIndex) => (
          <motion.section
            key={category.id}
            className="cert-page__category"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: catIndex * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h2 className="cert-page__category-title">{category.title}</h2>
            <div className="cert-page__cards">
              {category.items.map((item, i) => (
                <CertCard key={item.name} item={item} index={i} />
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </main>
  );
}
