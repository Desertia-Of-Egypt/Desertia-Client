import { useState } from 'react';
import { useLang } from '../context/LangContext';
import styles from './Notifications.module.css';

const NOTIFICATIONS = [
  {
    id: 1,
    type: 'booking',
    icon: '✅',
    iconClass: 'iconGreen',
    title: 'Booking Confirmed',
    desc: 'Your White Desert Safari Experience booking has been confirmed for June 15–17, 2026.',
    date: 'May 10, 2026 13:31',
    read: false,
  },
  {
    id: 2,
    type: 'payment',
    icon: '💳',
    iconClass: 'iconBlue',
    title: 'Payment Successful',
    desc: 'Payment of $1,200 for Siwa Oasis Luxury Stay processed successfully.',
    date: 'May 12, 2026 17:21',
    read: false,
  },
  {
    id: 3,
    type: 'system',
    icon: '📅',
    iconClass: 'iconYellow',
    title: 'Trip Reminder',
    desc: 'Your Giza Pyramids Sunset Tour is coming up in 3 days. Don\'t forget to check in!',
    date: 'May 22, 2026 11:00',
    read: true,
  },
];

const TABS = ['All', 'Unread', 'Bookings', 'Payments', 'System', 'Promotional'];

export default function Notifications() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  const [activeTab, setActiveTab] = useState('All');
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const markRead = id => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const remove = id => setNotifs(n => n.filter(x => x.id !== id));

  const filtered = notifs.filter(n => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Unread') return !n.read;
    if (activeTab === 'Bookings') return n.type === 'booking';
    if (activeTab === 'Payments') return n.type === 'payment';
    if (activeTab === 'System') return n.type === 'system';
    return false;
  });

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className={styles.wrap}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>{ar ? 'الإشعارات' : 'Notifications'}</h1>
            <p className={styles.sub}>
              {ar
                ? `لديك ${unreadCount} إشعارات غير مقروءة`
                : `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}
            </p>
          </div>
          <button className={styles.markAll} onClick={markAllRead}>
            ✓ {ar ? 'تحديد الكل كمقروء' : 'Mark all as read'}
          </button>
        </div>

        <div className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={styles.list}>
          {filtered.length === 0 && (
            <p style={{ color: 'var(--text-500)', textAlign: 'center', padding: '40px 0' }}>
              {ar ? 'لا توجد إشعارات' : 'No notifications'}
            </p>
          )}
          {filtered.map(n => (
            <div key={n.id} className={`${styles.card} ${n.read ? styles.cardRead : ''}`}>
              {!n.read && <span className={styles.unreadDot} />}
              <div className={`${styles.iconWrap} ${styles[n.iconClass]}`}>{n.icon}</div>
              <div className={styles.cardBody}>
                <div className={styles.cardTitle}>{n.title}</div>
                <div className={styles.cardDesc}>{n.desc}</div>
                <div className={styles.cardDate}>{n.date}</div>
                <div className={styles.cardActions}>
                  <button className={styles.viewBtn}>
                    {ar ? 'عرض التفاصيل' : 'View Details'}
                  </button>
                  {!n.read && (
                    <button className={styles.iconBtn} onClick={() => markRead(n.id)} title="Mark as read">✓</button>
                  )}
                  <button className={`${styles.iconBtn} ${styles.iconBtnRed}`} onClick={() => remove(n.id)} title="Delete">🗑</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
