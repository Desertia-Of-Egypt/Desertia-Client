import { useState } from 'react';
import { useLang } from '../context/LangContext';
import styles from './Payments.module.css';

const transactions = [
  { id:'PAY-001', booking:'White Desert Safari Experience', date:'May 10, 2026 13:30', method:'Credit Card ···· 4242', amount:'$850.00', status:'paid' },
  { id:'PAY-002', booking:'Siwa Oasis Luxury Stay',        date:'May 12, 2026 17:20', method:'Paypal',               amount:'$1,200.00', status:'paid' },
  { id:'PAY-003', booking:'Bedouin Cultural Experience',   date:'May 18, 2026 12:15', method:'Credit Card ···· 4242', amount:'$180.00', status:'pending' },
  { id:'PAY-004', booking:'Giza Pyramids Sunset Tour',     date:'May 01, 2026 14:00', method:'Credit Card ···· 4242', amount:'$320.00', status:'paid' },
];

export default function Payments() {
  const { t } = useLang();
  const p = t.payments;
  const [methodOpen, setMethodOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('All Methods');

  return (
    <div className="container" style={{ padding: '80px 12px' }}>
      <h1 className={styles.title}>{p.title}</h1>
      <p className={styles.sub}>{p.subtitle}</p>

      {/* Stats */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>{p.totalPaid}</span>
          <span className={styles.statVal}>$2370.00</span>
          <span className={styles.statIcon} style={{ background:'rgba(34,197,94,0.1)', color:'#22C55E' }}>✓</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>{p.pending}</span>
          <span className={styles.statVal}>$180.00</span>
          <span className={styles.statIcon} style={{ background:'rgba(245,158,11,0.1)', color:'#F59E0B' }}>⏳</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>{p.totalTrans}</span>
          <span className={styles.statVal}>4</span>
          <span className={styles.statIcon} style={{ background:'rgba(201,168,76,0.1)', color:'var(--gold)' }}>📋</span>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <span>🔍</span>
          <input type="text" placeholder={p.searchPlaceholder} />
        </div>
        <select className={styles.select}><option>{p.allStatuses}</option></select>
        <div className={styles.methodDropWrap}>
          <button className={styles.select} onClick={() => setMethodOpen(p => !p)}>
            {selectedMethod} ▾
          </button>
          {methodOpen && (
            <div className={styles.dropdown}>
              {['All Methods','Credit Card','PayPal','Bank Transfer'].map(m => (
                <button key={m} className={styles.dropItem} onClick={() => { setSelectedMethod(m); setMethodOpen(false); }}>
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Payment ID</th><th>Booking</th><th>Date</th><th>Method</th><th>Amount</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id}>
                <td className={styles.txId}>{tx.id}</td>
                <td><a style={{ color:'var(--gold)', fontWeight:500 }}>{tx.booking}</a></td>
                <td style={{ color:'var(--text-500)', fontSize:'0.84rem' }}>{tx.date}</td>
                <td style={{ fontSize:'0.84rem' }}>{tx.method}</td>
                <td style={{ fontWeight:700 }}>{tx.amount}</td>
                <td>
                  <span className={tx.status === 'paid' ? styles.paidBadge : styles.pendingBadge}>
                    {tx.status === 'paid' ? p.paid : p.pendingStatus}
                  </span>
                  {tx.status === 'pending' && (
                    <button className={styles.completeBtn}>{p.completePayment}</button>
                  )}
                </td>
                <td><button className={styles.downloadBtn}>↓</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment Methods */}
      <h3 className={styles.methodsTitle}>{p.paymentMethods}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16, marginBottom: 40 }}>
        {[
          { label: 'Visa', num: '···· ···· ···· 4242', type: 'Credit Card', icon: '💳', primary: true },
          { label: 'PayPal', num: 'explorer@desertia.com', type: 'PayPal', icon: '🅿', primary: false },
        ].map((card, i) => (
          <div key={i} style={{
            background: 'var(--bg-surface)',
            border: `1px solid ${card.primary ? 'var(--gold)' : 'var(--border)'}`,
            borderRadius: 'var(--r-lg)', padding: '18px 20px',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <span style={{ fontSize: '1.6rem' }}>{card.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: 'var(--text-900)', fontSize: '0.9rem' }}>{card.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-500)' }}>{card.num}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-500)' }}>{card.type}</div>
            </div>
            {card.primary && (
              <span style={{ background: 'rgba(201,168,76,.15)', color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--r-pill)' }}>
                Primary
              </span>
            )}
          </div>
        ))}
        <div style={{
          background: 'var(--bg-surface)', border: '1.5px dashed var(--border)',
          borderRadius: 'var(--r-lg)', padding: '18px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          cursor: 'pointer', color: 'var(--text-500)', fontSize: '0.88rem',
          transition: 'border-color 0.2s',
        }}>
          + Add Payment Method
        </div>
      </div>
    </div>
  );
}
