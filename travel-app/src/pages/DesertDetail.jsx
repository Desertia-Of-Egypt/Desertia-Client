import { useParams, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { deserts } from '../data/deserts';
import { stays } from '../data/stays';
import styles from './DesertDetail.module.css';

export default function DesertDetail() {
  const { slug } = useParams();
  const { lang } = useLang();
  const navigate = useNavigate();
  const ar = lang === 'ar';

  const desert = deserts.find(d => d.slug === slug);
  if (!desert) {
    return (
      <div className={styles.wrap}>
        <div className="container">
          <p style={{ color: 'var(--text-500)', padding: '60px 0', textAlign: 'center' }}>
            Desert not found.
          </p>
        </div>
      </div>
    );
  }

  const name = ar ? desert.nameAr : desert.name;
  const region = ar ? desert.regionAr : desert.region;
  const longDesc = desert.longDesc;
  const highlights = desert.highlights;

  // Pack items by desert difficulty
  const packItems = desert.difficulty === 'Hard'
    ? ['Warm layers for cold nights', 'Sun protection (hat, sunglasses, sunscreen)', 'Comfortable walking shoes', 'Camera equipment', 'Flashlight', 'Reusable water bottle']
    : desert.difficulty === 'Moderate'
    ? ['Light jacket', 'Sun protection', 'Camera with extra batteries', 'Snacks and water', 'Backpack']
    : ['Sunscreen & hat', 'Water bottle', 'Comfortable shoes', 'Camera'];

  // Photo spots
  const photoSpots = { sunrise: '6:00 AM', sunset: '6:30 PM' };

  // Nearby stays (first 3)
  const nearbyStays = stays.slice(0, 3);

  return (
    <div className={styles.wrap}>
      <div className="container">
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← {ar ? 'العودة' : 'Back'}
        </button>

        {/* Hero */}
        <div className={styles.hero}>
          <img src={desert.image} alt={name} loading="lazy" />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <div className={styles.heroRegion}>
              📍 {region}
            </div>
            <h1 className={styles.heroTitle}>{name}</h1>
            <div className={styles.heroBadges}>
              <span className={styles.heroPill}>⭐ {desert.rating}</span>
              <span className={`${styles.heroPill} ${styles.heroPillGold}`}>{ar ? desert.difficultyAr : desert.difficulty}</span>
              <span className={styles.heroPill}>{ar ? desert.moodAr : desert.mood}</span>
            </div>
          </div>
        </div>

        {/* Content layout */}
        <div className={styles.layout}>
          {/* Main */}
          <div className={styles.main}>
            <p className={styles.desc}>{longDesc}</p>

            {/* Highlights */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>{ar ? 'أبرز المعالم' : 'Highlights'}</h2>
              <div className={styles.highlightGrid}>
                {highlights.map((h, i) => (
                  <div key={i} className={styles.highlightItem}>
                    <span className={styles.highlightDot} />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>{ar ? 'الأنشطة' : 'Activities'}</h2>
              <div className={styles.activityList}>
                {desert.activities.map((a, i) => (
                  <div key={i} className={styles.activityCard}>
                    <div className={styles.activityLeft}>
                      <div className={styles.activityName}>{a.name}</div>
                      <div className={styles.activityDur}>⏱ {a.duration}</div>
                    </div>
                    <div className={styles.activityPrice}>${a.price}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Stays */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>{ar ? 'الإقامات القريبة' : 'Nearby Stays'}</h2>
              <div className={styles.nearbyList}>
                {nearbyStays.map((s, i) => (
                  <div key={i} className={styles.nearbyCard}>
                    <div>
                      <div className={styles.nearbyName}>{s.name}</div>
                      <div className={styles.nearbyType}>{s.type}</div>
                    </div>
                    <div className={styles.nearbyRight}>
                      <div className={styles.nearbyPrice}>${s.price}</div>
                      <div className={styles.nearbyPer}>{ar ? 'في الليلة' : 'per night'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.sideCard}>
              <div className={styles.sideSection}>
                <div className={styles.sideLabel}>📅 {ar ? 'أفضل وقت للزيارة' : 'Best Time to Visit'}</div>
                <div className={styles.sideValue}>{desert.bestTime}</div>
              </div>

              <div className={styles.sideSection}>
                <div className={styles.sideLabel}>📸 {ar ? 'أماكن التصوير' : 'Photo Spots'}</div>
                <div className={styles.sideRow}>🌅 {ar ? 'شروق الشمس:' : 'Sunrise:'} {photoSpots.sunrise}</div>
                <div className={styles.sideRow}>🌇 {ar ? 'غروب الشمس:' : 'Sunset:'} {photoSpots.sunset}</div>
              </div>

              <div className={styles.sideSection}>
                <div className={styles.sideLabel}>🎒 {ar ? 'ما تحتاجه' : 'What to Pack'}</div>
                <ul className={styles.packList}>
                  {packItems.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <button className={styles.addBtn}>
                {ar ? 'أضف إلى مخطط الرحلة' : 'Add to Trip Planner'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
