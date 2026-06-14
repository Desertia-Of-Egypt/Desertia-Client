import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLang } from '../../context/LangContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/explore', label: t.nav.explore },
    { to: '/plan-trip', label: t.nav.planTrip },
    { to: '/hidden-gems', label: t.nav.hiddenGems },
    { to: '/stays', label: t.nav.stays },
    { to: '/experiences', label: t.nav.experiences, badge: 3 },
    { to: '/payments', label: t.nav.payments },
  ];

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>☀️</span>
          <span className={styles.logoText}>Desertia</span>
        </Link>

        {/* Nav Links */}
        <ul className={styles.links}>
          {navItems.map(item => (
            <li key={item.to} style={{ position: 'relative' }}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => isActive ? styles.active : ''}
              >
                {item.label}
                {item.badge && (
                  <span className={styles.navBadge}>{item.badge}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className={styles.right}>
          <button className={styles.langBtn} onClick={toggleLang}>
            🌐 {lang === 'en' ? 'EN' : 'AR'}
          </button>
          <Link to="/notifications" className={styles.notifBtn}>
            🔔
            <span className={styles.notifBadge}>3</span>
          </Link>
          <Link to="/signin" className={styles.signInBtn}>{t.nav.signIn}</Link>
          <Link to="/signup" className={styles.getStartedBtn}>{t.nav.getStarted}</Link>
          <button className={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {isDark ? '☀️' : '🌙'}
          </button>
          <button
            className={styles.hamburger}
            onClick={() => setOpen(p => !p)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className={`${styles.mobileMenu} ${open ? styles.open : ''}`}>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
            {item.label}
          </NavLink>
        ))}
        <div className={styles.mobileRow}>
          <button className={styles.langBtn} onClick={toggleLang}>🌐 {lang === 'en' ? 'EN' : 'AR'}</button>
          <button className={styles.themeBtn} onClick={toggleTheme}>{isDark ? '☀️' : '🌙'}</button>
          <Link to="/explore" className={styles.getStartedBtn} onClick={() => setOpen(false)}>{t.nav.getStarted}</Link>
        </div>
      </div>
    </header>
  );
}
