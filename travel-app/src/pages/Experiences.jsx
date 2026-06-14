import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { experiences } from '../data/experiences';
import styles from './Experiences.module.css';

const DIFF_COLOR = { Easy: '#22C55E', Moderate: '#F59E0B', Hard: '#EF4444' };

export default function Experiences() {
  const { t, lang } = useLang();
  const ex = t.experiences;
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState('All');

  const filterKeys = ['All', 'Adventure', 'Cultural', 'Luxury', 'Experience'];
  const filtered = filter === 'All' ? experiences : experiences.filter(e => e.category === filter);

  return (
    <>
      <div className={styles.hero}>
        <div className="container">
          <span className="sec-label">{ex.eyebrow}</span>
          <h1 className={styles.title}>{ex.title}</h1>
          <p>{ex.subtitle}</p>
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
              {ex.filters[i] || f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(e => (
            <div key={e.id} className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={e.image} alt={isAr ? e.nameAr : e.name} loading="lazy" />
                <span className={styles.catTag}>{isAr ? e.categoryAr : e.category}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{isAr ? e.nameAr : e.name}</h3>
                <p className={styles.desc}>{isAr ? e.descriptionAr : e.description}</p>
                <div className={styles.meta}>
                  <div className={styles.metaItem}>
                    <span>⏱</span>
                    <span>{isAr ? e.durationAr : e.duration}</span>
                  </div>
                  <span className={styles.price}>${e.price}</span>
                </div>
                <div className={styles.diffRow}>
                  <span>↗ {ex.difficulty}</span>
                  <span style={{ display:'flex', alignItems:'center', gap:5 }}>
                    <span style={{ width:8, height:8, borderRadius:'50%', background: DIFF_COLOR[e.difficulty], display:'inline-block' }} />
                    {isAr ? e.difficultyAr : e.difficulty}
                  </span>
                </div>
                <button className={styles.bookBtn}>{ex.bookNow}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
