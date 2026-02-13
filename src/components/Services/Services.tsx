import { Link } from "react-router-dom";
import styles from "./Services.module.css";
import { serviceCategories } from "../../data/services";

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>What We Offer</p>
        <h2 className={styles.heading}>Our Services</h2>
      </div>

      <div className={styles.grid}>
        {serviceCategories.map((cat) => (
          <article key={cat.id} className={styles.card}>
            <div className={styles.imageWrap}>
              <img src={cat.image} alt={cat.title} className={styles.image} />
              <div className={styles.imageOverlay} />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{cat.title}</h3>
              <p className={styles.cardDesc}>{cat.description}</p>
              <Link to={`/${cat.id}`} className={styles.cardLink}>
                View Pricing &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
