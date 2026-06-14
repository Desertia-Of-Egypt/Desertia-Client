import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>☀️</div>
              <span className={styles.logoText}>Desertia</span>
            </Link>
            <p className={styles.brandDesc}>
              Egypt's premier digital platform for desert exploration, eco-tourism, and immersive travel experiences
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialBtn} title="Facebook">f</a>
              <a href="#" className={styles.socialBtn} title="Instagram">📸</a>
              <a href="#" className={styles.socialBtn} title="Twitter">𝕏</a>
            </div>
          </div>

          {/* Explore */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Explore</div>
            <ul className={styles.colLinks}>
              <li><Link to="/explore">All Deserts</Link></li>
              <li><Link to="/hidden-gems">Hidden Gems</Link></li>
              <li><Link to="/experiences">Activities</Link></li>
              <li><Link to="/stays">Accommodations</Link></li>
            </ul>
          </div>

          {/* Plan */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Plan</div>
            <ul className={styles.colLinks}>
              <li><Link to="/plan-trip">Trip Planner</Link></li>
              <li><Link to="/plan-trip">Travel Tips</Link></li>
              <li><Link to="/plan-trip">Best Times to Visit</Link></li>
              <li><Link to="/plan-trip">Safety Guide</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <div className={styles.colTitle}>Contact</div>
            <div className={styles.contactItem}>
              <span>✉</span> hello@desertia.com
            </div>
            <div className={styles.contactItem}>
              <span>📞</span> +20 123 456 7890
            </div>
            <div className={styles.contactItem}>
              <span>📍</span> Cairo, Egypt
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © 2026 Desertia. All rights reserved. Crafted with passion for desert exploration.
          </span>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
