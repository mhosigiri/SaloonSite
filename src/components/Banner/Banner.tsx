import styles from "./Banner.module.css";

interface BannerProps {
  message?: string;
}

export default function Banner({
  message = "This month only — 20% off all first-visit services",
}: BannerProps) {
  return (
    <div className={styles.banner}>
      <span className={styles.icon}>&#10047;</span>
      <span className={styles.text}>{message}</span>
      <span className={styles.icon}>&#10047;</span>
    </div>
  );
}
