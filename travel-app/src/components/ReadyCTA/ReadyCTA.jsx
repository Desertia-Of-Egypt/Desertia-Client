import { Link } from 'react-router-dom';
import styles from './ReadyCTA.module.css';

export default function ReadyCTA() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.heading}>
          Ready for Your<br />Desert Journey?
        </h2>
        <p className={styles.sub}>
          Let our intelligent trip planner create the perfect itinerary tailored to your dreams, budget, and travel style
        </p>
        <Link to="/plan-trip" className={styles.btn}>
          📅 Start Planning Your Adventure →
        </Link>
      </div>
    </section>
  );
}
