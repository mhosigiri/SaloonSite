import styles from "./Features.module.css";

const features = [
  {
    icon: "✦",
    title: "Professional Care",
    description: "Expert stylists with 10+ years of industry experience",
  },
  {
    icon: "✧",
    title: "Premium Products",
    description: "Only the finest salon-grade brands for lasting results",
  },
  {
    icon: "❋",
    title: "Natural Beauty",
    description: "Treatments that enhance your unique, natural beauty",
  },
];

export default function Features() {
  return (
    <section id="about" className={styles.section}>
      {/* Video / image banner */}
      <div className={styles.videoBanner}>
        <img
          src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1440&h=500&fit=crop&q=80"
          alt="Salon experience"
          className={styles.videoImg}
        />
        <div className={styles.videoOverlay} />
        <div className={styles.videoContent}>
          <p className={styles.videoEyebrow}>Experience the Difference</p>
          <h2 className={styles.videoTitle}>
            Where Beauty
            <br />
            Meets Expertise
          </h2>
        </div>
      </div>

      {/* Feature cards */}
      <div className={styles.featureStrip}>
        {features.map((f) => (
          <div key={f.title} className={styles.feature}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureDesc}>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
