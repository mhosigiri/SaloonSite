import styles from "./Hero.module.css";
import { brand } from "../../data/site";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* Background image with overlay */}
      <div className={styles.imageWrap}>
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1440&h=700&fit=crop&q=80"
          alt="Salon interior"
          className={styles.image}
        />
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <p className={styles.eyebrow}>Welcome to</p>
        <h1 className={styles.title}>{brand.name}</h1>
        <p className={styles.subtitle}>{brand.tagline}</p>

        <div className={styles.actions}>
          <a href="#services" className={styles.primaryBtn}>
            Explore Services
          </a>
          <a href="#contact" className={styles.secondaryBtn}>
            Book Appointment
          </a>
        </div>

        {/* Stats strip */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>10+</span>
            <span className={styles.statLabel}>Years Experience</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>2k+</span>
            <span className={styles.statLabel}>Happy Clients</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>15+</span>
            <span className={styles.statLabel}>Expert Stylists</span>
          </div>
        </div>
      </div>

    </section>
  );
}
