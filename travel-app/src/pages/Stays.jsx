import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { stays } from '../data/stays';
import styles from './Stays.module.css';

export default function Stays() {
  const { t, lang } = useLang();
  const st = t.stays;
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState('All');

  const filterKeys = ['All', 'Luxury Camp', 'Eco Lodge', 'Traditional Camp', 'Hotel'];
  const filtered = filter === 'All' ? stays : stays.filter(s => s.type === filter);

  return (
    <>
      <div className={styles.hero}>
        <div className="container">
          <h1>{st.title}</h1>
          <p>{st.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 12px 80px' }}>
        <div className={styles.filters}>
          {filterKeys.map((f, i) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {st.filters[i] || f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(s => (
            <div key={s.id} className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={s.image} alt={isAr ? s.nameAr : s.name} loading="lazy" />
                <div className={styles.imgBadges}>
                  {s.verified && <span className="badge-verified">✓ Verified</span>}
                  {s.ecoFriendly && <span className="badge-eco">Eco-Friendly</span>}
                </div>
                <span className={`${styles.priceBadge} badge-price`}>
                  ${s.price}<span style={{ fontWeight: 400, fontSize: '0.72rem' }}>{st.perNight}</span>
                </span>
              </div>
              <div className={styles.body}>
                <p className={styles.location}><span>📍</span> {isAr ? s.locationAr : s.location}</p>
                <h3 className={styles.name}>{isAr ? s.nameAr : s.name}</h3>
                <p className={styles.type}>{isAr ? s.typeAr : s.type}</p>
                <div className={styles.rating}>
                  <span>★</span>
                  <span>{s.rating}</span>
                  <span style={{ color: 'var(--text-300)', fontWeight: 400 }}>({s.reviews} reviews)</span>
                </div>
                <ul className={styles.features}>
                  {(isAr ? s.featuresAr : s.features).map((f, i) => (
                    <li key={i}><span>●</span> {f}</li>
                  ))}
                </ul>
                <button className={styles.viewBtn}>{st.viewDetails}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
