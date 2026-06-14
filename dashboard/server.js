'use strict';

const express = require('express');
const path    = require('path');
const data    = require('./data/dashboard.json');

const app  = express();
const PORT = process.env.PORT || 4091;

// Serve static assets
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ──────────────────────────────────────────────

/** GET /api/overview  →  KPI cards */
app.get('/api/overview', (_req, res) => res.json(data.overview));

/** GET /api/tourist-activity  →  line chart + daily active users */
app.get('/api/tourist-activity', (_req, res) =>
  res.json({
    monthlyVisitors:   data.monthlyVisitors,
    activeUsersPerDay: data.activeUsersPerDay,
  })
);

/** GET /api/revenue-bookings  →  bar chart + pie chart */
app.get('/api/revenue-bookings', (_req, res) =>
  res.json({
    revenuePerMonth:     data.revenuePerMonth,
    bookingDistribution: data.bookingDistribution,
  })
);

/** GET /api/destinations  →  top destinations bar + table */
app.get('/api/destinations', (_req, res) =>
  res.json(data.topDestinations)
);

/** GET /api/seasonal-trends  →  multi-year line chart */
app.get('/api/seasonal-trends', (_req, res) =>
  res.json(data.seasonalTrends)
);

/** GET /api/map  →  map pin data */
app.get('/api/map', (_req, res) =>
  res.json(data.mapDestinations)
);

/** GET /api/recent-bookings  →  latest bookings table */
app.get('/api/recent-bookings', (_req, res) =>
  res.json(data.recentBookings)
);

/** GET /api/all  →  everything in one call (used by dashboard on load) */
app.get('/api/all', (_req, res) => res.json(data));

// ── Serve index.html for any unmatched route ────────────────
app.get('*', (_req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
);

app.listen(PORT, () => {
  console.log(`\n🏜  Desertia Dashboard running → http://localhost:${PORT}\n`);
});
