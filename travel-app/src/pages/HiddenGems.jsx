import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { hiddenGems } from '../data/deserts';
import styles from './HiddenGems.module.css';

export default function HiddenGems() {
  const { t, lang } = useLang();
  const hg = t.hiddenGems;
  const isAr = lang === 'ar';
  const [loved, setLoved] = useState({});

  return (
    <>
      <div className={styles.hero}>
        <div className="container">
          <span className="sec-label">{hg.eyebrow}</span>
          <h1 className={styles.title}>{hg.title}</h1>
          <p>{hg.subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 12px 96px' }}>
        {hiddenGems.map((gem, i) => (
          <div
            key={gem.id}
            className={`${styles.item} ${i % 2 === 1 ? styles.reversed : ''}`}
          >
            <div className={styles.imgSide}>
              <div className={styles.imgWrap}>
                <img src={gem.image} alt={isAr ? gem.nameAr : gem.name} loading="lazy" />
                {gem.quote && (
                  <div className={styles.quoteOverlay}>
                    <span className={styles.catTag}>{gem.category}</span>
                    <p className={styles.quoteText}>{gem.quote}</p>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.textSide}>
              <p className={styles.region}>
                <span>📍</span> {isAr ? gem.regionAr : gem.region}
              </p>
              <h2 className={styles.gemName}>{isAr ? gem.nameAr : gem.name}</h2>
              {gem.description && (
                <p className={styles.desc}>{isAr ? gem.descriptionAr : gem.description}</p>
              )}
              <div className={styles.actions}>
                <button
                  className={styles.wishBtn}
                  onClick={() => setLoved(p => ({ ...p, [gem.id]: !p[gem.id] }))}
                >
                  {loved[gem.id] ? '❤️' : '🤍'} {hg.wishlist}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
