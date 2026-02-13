import styles from "./Testimonials.module.css";
import { testimonials } from "../../data/site";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>What Clients Say</p>
          <h2 className={styles.heading}>Testimonials</h2>
        </div>

        <div className={styles.card}>
          <span className={styles.quoteOpen}>&ldquo;</span>

          <div className={styles.slides}>
            {testimonials.map((t) => (
              <blockquote key={t.id} className={styles.quote}>
                <p className={styles.quoteText}>{t.text}</p>
                <footer className={styles.author}>
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <span className={styles.quoteClose}>&rdquo;</span>
        </div>
      </div>
    </section>
  );
}
