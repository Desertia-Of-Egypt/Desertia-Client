import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { deserts } from '../../data/deserts';
import styles from './EgyptWonders.module.css';

const DIFF_COLOR = { Easy: '#22C55E', Moderate: '#F59E0B', Hard: '#EF4444' };

export default function EgyptWonders() {
  const { t, lang } = useLang();
  const w = t.wonders;
  const isAr = lang === 'ar';
  const featured = deserts.filter(d => d.featured).slice(0, 4);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="sec-label">{w.eyebrow}</span>
          <h2 className={styles.heading}>
            {w.title1} <span className={styles.gold}>{w.title2}</span> {w.title3}
          </h2>
          <p style={{ color: 'var(--text-500)', fontSize: '1rem' }}>{w.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {featured.map(d => (
            <Link key={d.id} to={`/desert/${d.slug}`} className={styles.card} style={{ textDecoration: 'none' }}>
              <img
                src={d.image}
                alt={isAr ? d.nameAr : d.name}
                className={styles.cardImg}
                loading="lazy"
              />
              <div className={styles.cardOverlay}>
                <div className={styles.cardTags}>
                  <span className={styles.tagPill}>{isAr ? d.regionAr : d.region}</span>
                  <span className={styles.tagPill} style={{ color: DIFF_COLOR[d.difficulty] }}>
                    ↗ {isAr ? d.difficultyAr : d.difficulty}
                  </span>
                  <span className={styles.tagPill}>★ {d.rating}</span>
                </div>
                <h3 className={styles.cardName}>{isAr ? d.nameAr : d.name}</h3>
                <p className={styles.cardTagline}>{isAr ? d.taglineAr : d.tagline}</p>
                <p className={styles.cardDesc}>{isAr ? d.longDesc : d.longDesc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.viewAllWrap}>
          <Link to="/explore" className="btn-outline-gold">{w.viewAll} →</Link>
        </div>
      </div>
    </section>
  );
}
