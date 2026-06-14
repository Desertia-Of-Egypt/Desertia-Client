import styles from './DesertNights.module.css';

const ITEMS = [
  { icon: '☆', name: 'Stargazing', desc: 'Witness constellations invisible from cities, guided by Bedouin astronomers' },
  { icon: '⛺', name: 'Desert Camping', desc: 'Sleep under billions of stars in luxury eco-camps or traditional Bedouin tents' },
  { icon: '🌬', name: 'Night Safari', desc: "Experience the desert's nocturnal life and the peaceful silence of endless dunes" },
];

export default function DesertNights() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.icon}>⭐</div>
          <h2 className={styles.heading}>Desert Nights</h2>
          <p className={styles.sub}>
            Experience the magic of Egypt's night sky, where the Milky Way stretches across the horizon and ancient stories come alive around the campfire
          </p>
        </div>
        <div className={styles.grid}>
          {ITEMS.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardIconBox}>{item.icon}</div>
              <h3 className={styles.cardName}>{item.name}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
