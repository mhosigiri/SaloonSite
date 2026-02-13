import { useParams, Navigate, Link } from "react-router-dom";
import styles from "./TreatmentPage.module.css";
import { getCategoryBySlug } from "../data/services";
import { brand } from "../data/site";

export default function TreatmentPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;

  if (!category) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className={styles.page}>
      {/* ================================================================
          Hero — left-aligned, editorial
          ================================================================ */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Link to="/" className={styles.breadcrumb}>
            {brand.name}
          </Link>
          <h1 className={styles.heroTitle}>{category.title}</h1>
          <p className={styles.heroDesc}>{category.description}</p>
          <div className={styles.heroMeta}>
            <span>{category.services.length} treatments</span>
            <span className={styles.metaDot} />
            <span>
              From $
              {Math.min(
                ...category.services.map((s) =>
                  Number(s.price.replace("$", ""))
                )
              )}
            </span>
          </div>
        </div>
        <div className={styles.heroImage}>
          <img
            src={category.heroImage}
            alt={category.title}
          />
        </div>
      </section>

      {/* ================================================================
          Treatments Grid — 2-col desktop, 1-col mobile
          ================================================================ */}
      <section className={styles.treatments}>
        <div className={styles.treatmentsHeader}>
          <h2 className={styles.treatmentsTitle}>
            {category.title} Treatments
          </h2>
        </div>

        <div className={styles.grid}>
          {category.services.map((svc) => (
            <article key={svc.id} className={styles.card}>
              <div className={styles.cardImage}>
                <img
                  src={svc.image}
                  alt={svc.name}
                  loading="lazy"
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{svc.name}</h3>
                <p className={styles.cardDesc}>{svc.description}</p>

                <div className={styles.cardMeta}>
                  <span className={styles.cardPrice}>{svc.price}</span>
                  <span className={styles.cardDuration}>{svc.duration}</span>
                </div>

                {svc.bookable && (
                  <a href="#contact" className={styles.cardCta}>
                    Book Now
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================================================================
          Back link
          ================================================================ */}
      <div className={styles.backRow}>
        <Link to="/" className={styles.backLink}>
          &larr; Back to all services
        </Link>
      </div>
    </main>
  );
}
