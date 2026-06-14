import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Auth.module.css';

export default function SignIn() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>☀️</div>
        DESERTIA
      </Link>

      <div className={styles.card}>
        <h1 className={styles.cardTitle}>Welcome Back</h1>
        <p className={styles.cardSub}>Sign in to continue your desert journey</p>

        <form onSubmit={e => { e.preventDefault(); navigate('/'); }}>
          <div className={styles.field}>
            <label className={styles.label}>Email <span className={styles.req}>*</span></label>
            <input className={styles.input} type="email" placeholder="you@example.com" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Password <span className={styles.req}>*</span></label>
            <div className={styles.passWrap}>
              <input
                className={styles.input}
                type={showPass ? 'text' : 'password'}
                placeholder="Your password"
                required
              />
              <button type="button" className={styles.passToggle} onClick={() => setShowPass(v => !v)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '16px' }}>
            <button type="button" className={styles.switchLink} style={{ fontSize: '0.84rem' }}>
              Forgot password?
            </button>
          </div>

          <button type="submit" className={styles.submitBtn}>Sign In</button>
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
          Don't have an account?{' '}
          <button className={styles.switchLink} onClick={() => navigate('/signup')}>Sign up</button>
        </p>
      </div>

      <p className={styles.footer}>© 2026 Desertia. Crafted for desert explorers.</p>
    </div>
  );
}
