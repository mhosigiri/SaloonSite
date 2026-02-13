import { Link } from "react-router-dom";
import styles from "./PriceList.module.css";
import { serviceCategories } from "../../data/services";

export default function PriceList() {
  return (
    <section id="pricing" className={styles.section}>
      {/* Section header — left-aligned */}
      <div className={styles.header}>
        <p className={styles.eyebrow}>Our Pricing</p>
        <h2 className={styles.heading}>Treatments &amp; Prices</h2>
        <p className={styles.intro}>
          Select a service category to view detailed pricing and book your
          appointment.
        </p>
      </div>

      {/* Category cards — 2-col grid */}
      <div className={styles.grid}>
        {serviceCategories.map((cat) => {
          const lowestPrice = cat.services.reduce(
            (min, s) =>
              Math.min(min, Number(s.price.replace("$", ""))),
            Infinity
          );

          return (
            <Link
              key={cat.id}
              to={`/${cat.id}`}
              className={styles.card}
            >
              <div className={styles.cardImage}>
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
                <p className={styles.cardDesc}>{cat.description}</p>

                <div className={styles.cardFooter}>
                  <span className={styles.cardPrice}>
                    From ${lowestPrice}
                  </span>
                  <span className={styles.cardCta}>
                    View treatments &rarr;
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
