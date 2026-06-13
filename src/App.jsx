import React, { useState, useMemo } from 'react';

const trips = [
  {
    id: 1,
    title: 'White Desert Expedition',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'Western Desert',
    description: 'Camp under surreal chalk rock formations shaped by centuries of wind erosion in Egypt\'s most otherworldly landscape.',
    difficulty: 'Moderate',
    mood: 'Adventure',
    rating: 4.8,
  },
  {
    id: 2,
    title: 'Siwa Oasis Retreat',
    image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?w=600&h=400&fit=crop',
    region: 'Western Desert',
    description: 'Discover ancient salt lakes, palm groves, and the ruins of the Oracle of Amun in this remote desert paradise.',
    difficulty: 'Easy',
    mood: 'Spiritual',
    rating: 4.9,
  },
  {
    id: 3,
    title: 'Black Desert Trek',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'Western Desert',
    description: 'Hike through volcanic hills and dark basalt formations that contrast sharply with the golden sands surrounding them.',
    difficulty: 'Moderate',
    mood: 'Adventure',
    rating: 4.6,
  },
  {
    id: 4,
    title: 'Great Sand Sea Safari',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'Western Desert',
    description: 'Traverse endless dunes by 4x4, experience sandboarding, and watch the sun set over the world\'s third largest sand sea.',
    difficulty: 'Hard',
    mood: 'Adventure',
    rating: 4.7,
  },
  {
    id: 5,
    title: 'Bahariya Sunset Tour',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'Western Desert',
    description: 'A relaxed day trip through golden dunes with a Bedouin guide, ending with tea and sunset views over the horizon.',
    difficulty: 'Easy',
    mood: 'Relaxing',
    rating: 4.5,
  },
  {
    id: 6,
    title: 'Gilf Kebir Discovery',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'South Sinai',
    description: 'Explore prehistoric rock art and dramatic mesas in one of the most remote and untouched corners of the Sahara.',
    difficulty: 'Hard',
    mood: 'Adventure',
    rating: 4.9,
  },
  {
    id: 7,
    title: 'Wadi Hitan Whale Valley',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'Fayoum',
    description: 'Walk among 40-million-year-old whale fossils in a UNESCO World Heritage site where ancient sea creatures rest in the sand.',
    difficulty: 'Easy',
    mood: 'Spiritual',
    rating: 4.7,
  },
  {
    id: 8,
    title: 'Colored Canyon Hike',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'South Sinai',
    description: 'Navigate narrow passages of sandstone painted in shades of red, purple, and gold by mineral deposits over millennia.',
    difficulty: 'Moderate',
    mood: 'Adventure',
    rating: 4.8,
  },
  {
    id: 9,
    title: 'St. Catherine Monastery',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&h=400&fit=crop',
    region: 'South Sinai',
    description: 'Visit the world\'s oldest continuously operating monastery at the foot of Mount Sinai, rich with Byzantine art and history.',
    difficulty: 'Easy',
    mood: 'Spiritual',
    rating: 4.6,
  },
];


const regions = ['All', ...new Set(trips.map((t) => t.region))];
const difficulties = ['All', ...new Set(trips.map((t) => t.difficulty))];
const moods = ['All', ...new Set(trips.map((t) => t.mood))];

const tagColors = {
  Easy: '#d4a574',
  Moderate: '#c8956c',
  Hard: '#b07d55',
  Adventure: '#c17f59',
  Spiritual: '#a67c52',
  Relaxing: '#c4a77d',
};

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Explore Egypt's Deserts</h1>
      <p style={styles.subtitle}>
        Discover ancient landscapes, hidden oases, and unforgettable adventures
      </p>
    </header>
  );
}

function Filters({ region, setRegion, difficulty, setDifficulty, mood, setMood }) {
  return (
    <div style={styles.filters}>
      <div style={styles.filterGroup}>
        <label style={styles.filterLabel}>Region</label>
        <div style={styles.selectWrapper}>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            style={styles.select}
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <span style={styles.selectIcon}>
            <ChevronIcon />
          </span>
        </div>
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.filterLabel}>Difficulty</label>
        <div style={styles.selectWrapper}>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            style={styles.select}
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <span style={styles.selectIcon}>
            <ChevronIcon />
          </span>
        </div>
      </div>

      <div style={styles.filterGroup}>
        <label style={styles.filterLabel}>Mood</label>
        <div style={styles.selectWrapper}>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            style={styles.select}
          >
            {moods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <span style={styles.selectIcon}>
            <ChevronIcon />
          </span>
        </div>
      </div>
    </div>
  );
}

function Card({ trip }) {
  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img src={trip.image} alt={trip.title} style={styles.image} />
        <div style={styles.ratingBadge}>
          <StarIcon />
          <span style={styles.ratingText}>{trip.rating}</span>
        </div>
      </div>

      <div style={styles.cardBody}>
        <span style={styles.regionLabel}>{trip.region}</span>
        <h3 style={styles.cardTitle}>{trip.title}</h3>
        <p style={styles.cardDescription}>{trip.description}</p>

        <div style={styles.tags}>
          <span
            style={{
              ...styles.tag,
              backgroundColor: tagColors[trip.difficulty] || '#c4a77d',
            }}
          >
            {trip.difficulty}
          </span>
          <span
            style={{
              ...styles.tag,
              backgroundColor: tagColors[trip.mood] || '#c4a77d',
            }}
          >
            {trip.mood}
          </span>
        </div>
      </div>
    </div>
  );
}

function CardGrid({ trips }) {
  if (trips.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>No trips match your filters.</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {trips.map((trip) => (
        <Card key={trip.id} trip={trip} />
      ))}
    </div>
  );
}

export default function App() {
  const [region, setRegion] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [mood, setMood] = useState('All');

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      const matchRegion = region === 'All' || trip.region === region;
      const matchDifficulty = difficulty === 'All' || trip.difficulty === difficulty;
      const matchMood = mood === 'All' || trip.mood === mood;
      return matchRegion && matchDifficulty && matchMood;
    });
  }, [region, difficulty, mood]);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Header />
        <Filters
          region={region}
          setRegion={setRegion}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          mood={mood}
          setMood={setMood}
        />
        <CardGrid trips={filteredTrips} />
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#faf6f1',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    color: '#3d2b1f',
    paddingBottom: '80px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
  },
  header: {
    textAlign: 'center',
    padding: '64px 0 40px',
  },
  title: {
    fontSize: '42px',
    fontWeight: 700,
    color: '#2c1e14',
    margin: '0 0 12px',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#8b7355',
    margin: 0,
    maxWidth: '500px',
    marginLeft: 'auto',
    marginRight: 'auto',
    lineHeight: 1.5,
  },
  filters: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '48px',
    backgroundColor: '#f0e6d8',
    padding: '20px 28px',
    borderRadius: '16px',
    maxWidth: '720px',
    margin: '0 auto 48px',
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: '180px',
    flex: '1 1 180px',
  },
  filterLabel: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#8b7355',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  selectWrapper: {
    position: 'relative',
  },
  select: {
    width: '100%',
    padding: '12px 40px 12px 16px',
    fontSize: '15px',
    fontWeight: 500,
    color: '#3d2b1f',
    backgroundColor: '#fff',
    border: '1px solid #e0d5c7',
    borderRadius: '10px',
    cursor: 'pointer',
    appearance: 'none',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  selectIcon: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#8b7355',
    pointerEvents: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '28px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(60, 40, 20, 0.06)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    cursor: 'pointer',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: '220px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  ratingBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '6px 10px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#c17f59',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  ratingText: {
    color: '#2c1e14',
  },
  cardBody: {
    padding: '20px 22px 24px',
  },
  regionLabel: {
    display: 'inline-block',
    fontSize: '12px',
    fontWeight: 600,
    color: '#a08060',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '8px',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#2c1e14',
    margin: '0 0 10px',
    lineHeight: 1.3,
  },
  cardDescription: {
    fontSize: '14px',
    color: '#7a6655',
    lineHeight: 1.6,
    margin: '0 0 16px',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  tags: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  tag: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#fff',
    padding: '5px 12px',
    borderRadius: '20px',
    letterSpacing: '0.3px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
  },
  emptyText: {
    fontSize: '18px',
    color: '#a08060',
  },
};

// Responsive styles via CSS-in-JS media queries aren't native to inline styles,
// so we inject a style tag for the responsive grid and hover effects.
const responsiveCSS = `
  @media (max-width: 900px) {
    .grid-responsive { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (max-width: 600px) {
    .grid-responsive { grid-template-columns: 1fr !important; }
    .filters-responsive { flex-direction: column; align-items: stretch; }
    .title-responsive { font-size: 32px !important; }
  }
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 28px rgba(60, 40, 20, 0.12);
  }
  .card-hover:hover img {
    transform: scale(1.04);
  }
  select:hover { border-color: #c4a77d; }
  select:focus { border-color: #c17f59; box-shadow: 0 0 0 3px rgba(193, 127, 89, 0.15); }
`;

// Inject responsive styles
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.textContent = responsiveCSS;
  document.head.appendChild(styleEl);
}