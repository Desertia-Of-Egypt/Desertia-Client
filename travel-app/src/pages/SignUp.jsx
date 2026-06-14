import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Auth.module.css';

const COUNTRIES = ['Egypt', 'Saudi Arabia', 'UAE', 'Jordan', 'Morocco', 'Tunisia', 'United States', 'United Kingdom', 'Germany', 'France', 'Other'];

export default function SignUp() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>☀️</div>
        DESERTIA
      </Link>

      <div className={styles.card}>
        <h1 className={styles.cardTitle}>Create Account</h1>
        <p className={styles.cardSub}>Join thousands of desert explorers</p>

        <form onSubmit={e => { e.preventDefault(); navigate('/'); }}>
          <div className={styles.field}>
            <label className={styles.label}>Full Name <span className={styles.req}>*</span></label>
            <input className={styles.input} type="text" placeholder="John Doe" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email <span className={styles.req}>*</span></label>
            <input className={styles.input} type="email" placeholder="you@example.com" required />
          </div>

          <div className={styles.row2}>
            <div>
              <label className={styles.label}>Age <span className={styles.req}>*</span></label>
              <input className={styles.input} type="number" placeholder="25" min="16" max="100" required />
            </div>
            <div>
              <label className={styles.label}>Country <span className={styles.req}>*</span></label>
              <select className={styles.select} required defaultValue="">
                <option value="" disabled>Select country</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Date of Birth <span className={styles.req}>*</span></label>
            <input className={styles.input} type="date" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Password <span className={styles.req}>*</span></label>
            <div className={styles.passWrap}>
              <input
                className={styles.input}
                type={showPass ? 'text' : 'password'}
                placeholder="Create a strong password"
                required
              />
              <button type="button" className={styles.passToggle} onClick={() => setShowPass(v => !v)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Confirm Password <span className={styles.req}>*</span></label>
            <div className={styles.passWrap}>
              <input
                className={styles.input}
                type={showConfirm ? 'text' : 'password'}
                placeholder="Confirm your password"
                required
              />
              <button type="button" className={styles.passToggle} onClick={() => setShowConfirm(v => !v)}>
                {showConfirm ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button type="submit" className={styles.submitBtn}>Create Account</button>
        </form>

        <div className={styles.divider}>
          <span className={styles.dividerText}>Or continue with</span>
        </div>

        <div className={styles.socialRow}>
          <button className={styles.socialBtn}>
            <span className={styles.socialIcon}>🇬</span> Google
          </button>
          <button className={styles.socialBtn}>
            <span className={styles.socialIcon}>🟦</span> Facebook
          </button>
        </div>

        <p className={styles.switchText}>
          Already have an account?{' '}
          <button className={styles.switchLink} onClick={() => navigate('/signin')}>Sign in</button>
        </p>
      </div>

      <p className={styles.footer}>© 2026 Desertia. Crafted for desert explorers.</p>
    </div>
  );
}
