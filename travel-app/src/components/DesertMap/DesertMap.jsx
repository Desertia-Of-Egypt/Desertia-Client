import styles from './DesertMap.module.css';

// Simplified Egypt map with location pins
const PINS = [
  { x: '28%', y: '38%', type: 'blue', label: 'Siwa' },
  { x: '44%', y: '52%', type: 'red', label: 'Bahariya' },
  { x: '48%', y: '60%', type: 'red', label: 'White/Black' },
  { x: '70%', y: '22%', type: 'gold', label: 'Sinai' },
  { x: '52%', y: '40%', type: 'blue', label: 'Wadi El Rayan' },
];

export default function DesertMap() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.mapBox}>
          {/* Stylized Egypt map using SVG */}
          <svg className={styles.mapSvg} viewBox="0 0 800 320" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Egypt outline — simplified */}
            <path
              d="M 120 40 L 480 30 L 520 60 L 560 50 L 640 80 L 700 150 L 680 240 L 580 280 L 480 290 L 100 280 L 80 200 L 100 100 Z"
              fill="#C8A870" stroke="#A8883A" strokeWidth="2" opacity="0.7"
            />
            {/* Nile River */}
            <path
              d="M 420 290 Q 430 220 450 170 Q 460 140 490 100 Q 510 80 530 55"
              stroke="#4A80C4" strokeWidth="3" strokeLinecap="round" opacity="0.7"
              fill="none"
            />
            {/* Desert texture lines */}
            {[60,80,100,120,140].map(y => (
              <line key={y} x1="100" y1={y} x2="650" y2={y+20}
                stroke="rgba(160,128,70,.3)" strokeWidth="1" />
            ))}
          </svg>

          {/* Pins */}
          {PINS.map((pin, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: pin.x, top: pin.y,
                transform: 'translate(-50%,-100%)',
              }}
            >
              <div style={{
                width: 24, height: 24, borderRadius: '50% 50% 50% 0',
                transform: 'rotate(-45deg)',
                background: pin.type === 'blue' ? '#4A80C4' : pin.type === 'red' ? '#C84A42' : '#C9A84C',
                border: '2px solid rgba(255,255,255,.6)',
                boxShadow: '0 2px 8px rgba(0,0,0,.3)',
              }} />
            </div>
          ))}

          {/* Legend */}
          <div className={styles.legend}>
            <div className={styles.legendTitle}>Map Legend</div>
            <div className={styles.legendItem}>
              <span className={`${styles.dot} ${styles.dotRed}`} />
              Desert Locations
            </div>
            <div className={styles.legendItem}>
              <span className={`${styles.dot} ${styles.dotBlue}`} />
              Oasis
            </div>
            <div className={styles.legendItem}>
              <span className={`${styles.dot} ${styles.dotGold}`} />
              Landmarks
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
