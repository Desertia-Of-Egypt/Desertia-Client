import styles from './PlanTrip.module.css';

export default function PlanTrip() {
  return (
    <div className={styles.wrap}>
      <div className="container">
        <h1 className={styles.title}>Plan Your Desert Journey</h1>
        <p className={styles.sub}>Design a personalized multi-day desert expedition.</p>
        <div className={styles.card}>
          <p style={{ color: 'var(--text-300)', textAlign:'center', padding:'60px 0' }}>
            🗺 Trip planner coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
