import { Link } from 'react-router-dom';
import styles from './FloatingButtons.module.css';

export default function FloatingButtons() {
  return (
    <div className={styles.wrap}>
      <Link to="/notifications" className={`${styles.btn} ${styles.notifBtn}`} title="Notifications">
        🔔
        <span className={styles.badge}>3</span>
      </Link>
      <Link to="/plan-trip" className={`${styles.btn} ${styles.planBtn}`} title="Trip Planner">
        📅
      </Link>
    </div>
  );
}
