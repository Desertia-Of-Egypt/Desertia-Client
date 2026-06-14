import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { deserts } from '../data/deserts';
import styles from './Explore.module.css';

const DIFF_DOT = { Easy: '#22C55E', Moderate: '#F59E0B', Hard: '#EF4444' };

export default function Explore() {
  const { t, lang } = useLang();
  const ex = t.explore;
  const isAr = lang === 'ar';

  const [region, setRegion] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [mood, setMood] = useState('All');

  const regions = ['All', ...new Set(deserts.map(d => d.region))];
  const diffs   = ['All', 'Easy', 'Moderate', 'Hard'];
  const moods   = ['All', 'Adventure', 'Peace', 'Luxury', 'Spiritual'];

  const filtered = useMemo(() => deserts.filter(d =>
    (region === 'All' || d.region === region) &&
    (difficulty === 'All' || d.difficulty === difficulty) &&
    (mood === 'All' || d.mood === mood)
  ), [region, difficulty, mood]);

  return (
    <>
      <div className={styles.hero}>
        <div className="container">
          <h1>{ex.title}</h1>
          <p>{ex.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 12px 80px' }}>
        {/* Filter Box */}
        <div className={styles.filterBox}>
          <span className={styles.filterTitle}>
            <span style={{ marginRight: 6 }}>🔽</span>{ex.filterTitle}
          </span>
          <div className={styles.filterRow}>
            <div className={styles.filterGroup}>
              <label>{ex.region}</label>
              <select value={region} onChange={e => setRegion(e.target.value)}>
                {regions.map(r => <option key={r}>{r === 'All' ? ex.all : r}</option>)}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>{ex.difficulty}</label>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
                {diffs.map(d => <option key={d}>{d === 'All' ? ex.all : d}</option>)}
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>{ex.mood}</label>
              <select value={mood} onChange={e => setMood(e.target.value)}>
                {moods.map(m => <option key={m}>{m === 'All' ? ex.all : m}</option>)}
              </select>
            </div>
          </div>
          <p className={styles.showing}>{ex.showing} {filtered.length} {ex.deserts}</p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map(d => (
            <Link key={d.id} to={`/desert/${d.slug}`} className={styles.card} style={{ textDecoration: 'none' }}>
              <div className={styles.cardImg}>
                <img src={d.image} alt={isAr ? d.nameAr : d.name} loading="lazy" />
                <span className={styles.ratingBadge}>
                  ★ {d.rating}
                </span>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.region}>
                  <span>📍</span> {isAr ? d.regionAr : d.region}
                </p>
                <h3 className={styles.name}>{isAr ? d.nameAr : d.name}</h3>
                <p className={styles.desc}>{isAr ? d.descriptionAr : d.description}</p>
                <div className={styles.cardFoot}>
                  <span className={styles.diffPill}>{isAr ? d.difficultyAr : d.difficulty}</span>
                  <span className={styles.moodText} style={{ color: 'var(--gold)' }}>
                    {isAr ? d.moodAr : d.mood}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
