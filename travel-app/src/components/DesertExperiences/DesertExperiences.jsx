import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import styles from './DesertExperiences.module.css';

const ITEMS = [
  { icon: '🚙', name: '4x4 Safari', nameAr: 'سفاري 4×4', desc: 'Conquer towering dunes in premium 4x4 vehicles', descAr: 'اقتحم الكثبان الشاهقة في مركبات 4×4 الفاخرة', dur: 'Half Day', durAr: 'نصف يوم' },
  { icon: '⛺', name: 'Luxury Camping', nameAr: 'تخييم فاخر', desc: 'Sleep under stars in eco-friendly desert camps', descAr: 'نم تحت النجوم في مخيمات صحراوية صديقة للبيئة', dur: 'Overnight', durAr: 'طوال الليل' },
  { icon: '⭐', name: 'Stargazing', nameAr: 'مراقبة النجوم', desc: 'Witness the Milky Way with Bedouin astronomers', descAr: 'شاهد درب التبانة مع علماء الفلك البدو', dur: 'Evening', durAr: 'مساءً' },
  { icon: '🥾', name: 'Desert Hiking', nameAr: 'المشي في الصحراء', desc: 'Trek through ancient valleys and mountains', descAr: 'تجول في الوديان والجبال القديمة', dur: 'Full Day', durAr: 'يوم كامل' },
  { icon: '🏂', name: 'Sandboarding', nameAr: 'التزلج على الرمال', desc: 'Surf down massive sand dunes', descAr: 'تزلق على كثبان رملية ضخمة', dur: '2-3 Hours', durAr: '2-3 ساعات' },
  { icon: '📷', name: 'Photography', nameAr: 'التصوير', desc: 'Capture stunning desert landscapes', descAr: 'التقط مناظر طبيعية صحراوية مذهلة', dur: 'Flexible', durAr: 'مرن' },
];

export default function DesertExperiences() {
  const { t, lang } = useLang();
  const ar = lang === 'ar';

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.icon}>🧭</div>
          <h2 className={styles.heading}>
            Desert <span>Experiences</span>
          </h2>
          <p className={styles.sub}>From adrenaline-pumping adventures to peaceful spiritual journeys</p>
        </div>

        <div className={styles.grid}>
          {ITEMS.map((item, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.cardIcon}>{item.icon}</span>
              <h3 className={styles.cardName}>{ar ? item.nameAr : item.name}</h3>
              <p className={styles.cardDesc}>{ar ? item.descAr : item.desc}</p>
              <div className={styles.cardFoot}>
                <span className={styles.cardDur}>{ar ? item.durAr : item.dur}</span>
                <span className={styles.cardArrow}>→</span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link to="/experiences" className={styles.ctaBtn}>
            Explore All Experiences →
          </Link>
        </div>
      </div>
    </section>
  );
}
