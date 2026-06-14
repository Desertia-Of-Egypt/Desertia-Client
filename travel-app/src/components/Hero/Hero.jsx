import { useLang } from '../../context/LangContext';
import styles from './Hero.module.css';

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section className={styles.hero}>
      <div className={styles.stars} />
      <div className={styles.silhouette} />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <span className={styles.eyebrow}>{h.eyebrow}</span>

        <h1 className={styles.title}>
          {h.title1}
          <span className={styles.titleGold}>{h.title2}</span>
        </h1>

        <p className={styles.subtitle}>{h.subtitle}</p>

        <div className={styles.ctaRow}>
          <button className="btn-gold">
            {h.btnPrimary} →
          </button>
          <button className="btn-dark">
            📅 {h.btnSecondary}
          </button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{h.stat1Val}</span>
            <span className={styles.statLabel}>{h.stat1Label}</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statVal}>{h.stat2Val}</span>
            <span className={styles.statLabel}>{h.stat2Label}</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statVal}>{h.stat3Val}</span>
            <span className={styles.statLabel}>{h.stat3Label}</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollDown}>
        <span className={styles.scrollArrow}>↓</span>
      </div>
    </section>
  );
}
