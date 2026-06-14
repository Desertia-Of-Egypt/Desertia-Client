import { useLang } from '../../context/LangContext';
import styles from './DesertMood.module.css';

export default function DesertMood() {
  const { t } = useLang();
  const m = t.mood;

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="sec-label">{m.eyebrow}</span>
          <h2 className="display-heading">{m.title}</h2>
          <p style={{ color: 'var(--text-500)', marginTop: 12, fontSize: '1rem' }}>{m.subtitle}</p>
        </div>
        <div className={styles.grid}>
          {m.items.map((item, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.icon}>{item.icon}</span>
              <p className={styles.cardTitle}>{item.title}</p>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
