'use strict';
/* ═══════════════════════════════════════════
   DESERTIA DASHBOARD  –  main.js
   ═══════════════════════════════════════════ */

// ── Palette ──────────────────────────────────
const GOLD        = '#C9A84C';
const GOLD_LIGHT  = '#E8C878';
const GOLD_DARK   = '#A8873A';
const GOLD_ALPHA  = 'rgba(201,168,76,0.15)';
const PIE_COLORS  = ['#C9A84C','#E8C878','#A8873A','#6B5740','#D4A043','#8B6914'];
const GREEN       = '#22C55E';
const RED         = '#EF4444';
const BLUE        = '#3B82F6';

// ── Chart defaults ────────────────────────────
Chart.defaults.font.family  = "'Inter', sans-serif";
Chart.defaults.font.size    = 12;
Chart.defaults.color        = '#6B5740';
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(26,18,9,0.9)';
Chart.defaults.plugins.tooltip.titleColor       = '#E8C878';
Chart.defaults.plugins.tooltip.bodyColor        = '#FAF6EF';
Chart.defaults.plugins.tooltip.padding          = 10;
Chart.defaults.plugins.tooltip.cornerRadius     = 8;

// ── Store all chart instances ─────────────────
const charts = {};

// ── Utility: create / update chart ───────────
function buildChart(id, cfg) {
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  if (charts[id]) { charts[id].destroy(); }
  charts[id] = new Chart(canvas.getContext('2d'), cfg);
  return charts[id];
}

// ── Utility: format numbers ───────────────────
const fmt  = n => n.toLocaleString('en-US');
const fmtM = n => '$' + (n / 1_000_000).toFixed(2) + 'M';
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);

// ── Topbar date ───────────────────────────────
(function setDate() {
  const el = document.getElementById('topbar-date');
  if (el) el.textContent = new Date().toLocaleDateString('en-US', { weekday:'short', year:'numeric', month:'short', day:'numeric' });
})();

// ══════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════
const navItems   = document.querySelectorAll('.nav-item');
const pages      = document.querySelectorAll('.page-content');

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const target = item.dataset.page;

    // Activate nav item
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    // Show correct page
    pages.forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + target);
    if (page) page.classList.add('active');
  });
});

// ══════════════════════════════════════════════
// FETCH ALL DATA  →  BUILD EVERYTHING
// ══════════════════════════════════════════════
fetch('/api/all')
  .then(r => r.json())
  .then(data => {
    buildOverview(data);
    buildTouristActivity(data);
    buildRevenueBookings(data);
    buildDestinations(data);
    buildSeasonalTrends(data);
    buildMap(data);
    buildRecentBookings(data);
  })
  .catch(err => console.error('Dashboard fetch error:', err));

// ══════════════════════════════════════════════
// 1. OVERVIEW
// ══════════════════════════════════════════════
function buildOverview(data) {
  const ov = data.overview;

  // KPI values
  document.getElementById('kpi-tourists').textContent    = fmt(ov.totalTourists);
  document.getElementById('kpi-revenue').textContent     = fmtM(ov.totalRevenue);
  document.getElementById('kpi-bookings').textContent    = fmt(ov.totalBookings);

  // Change badges
  setChange('kpi-tourists-chg', ov.touristsChange);
  setChange('kpi-revenue-chg',  ov.revenueChange);
  setChange('kpi-bookings-chg', ov.bookingsChange);

  // Mini line chart
  buildChart('overview-line', {
    type: 'line',
    data: {
      labels: data.monthlyVisitors.labels,
      datasets: [{
        label: 'Visitors',
        data: data.monthlyVisitors.data,
        borderColor: GOLD,
        backgroundColor: GOLD_ALPHA,
        borderWidth: 2.5,
        pointRadius: 3,
        pointBackgroundColor: GOLD,
        fill: true,
        tension: 0.4,
      }]
    },
    options: lineOpts('Visitors')
  });

  // Mini pie chart
  buildChart('overview-pie', {
    type: 'doughnut',
    data: {
      labels: data.bookingDistribution.labels,
      datasets: [{
        data: data.bookingDistribution.data,
        backgroundColor: PIE_COLORS,
        borderWidth: 0,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: { font: { size: 11 }, boxWidth: 12, padding: 12, color: '#6B5740' }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)} bookings`
          }
        }
      }
    }
  });
}

function setChange(id, pct) {
  const el = document.getElementById(id);
  if (!el) return;
  const up = pct >= 0;
  el.textContent = (up ? '▲ +' : '▼ ') + Math.abs(pct) + '% vs last year';
  el.className   = 'kpi-change ' + (up ? 'up' : 'down');
}

// ══════════════════════════════════════════════
// 2. TOURIST ACTIVITY
// ══════════════════════════════════════════════
function buildTouristActivity(data) {
  // Monthly visitor line
  buildChart('visitor-line', {
    type: 'line',
    data: {
      labels: data.monthlyVisitors.labels,
      datasets: [{
        label: 'Monthly Visitors',
        data: data.monthlyVisitors.data,
        borderColor: GOLD,
        backgroundColor: GOLD_ALPHA,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: GOLD,
        fill: true,
        tension: 0.4,
      }]
    },
    options: lineOpts('Visitors')
  });

  // Daily active users bar
  buildChart('daily-bar', {
    type: 'bar',
    data: {
      labels: data.activeUsersPerDay.labels,
      datasets: [{
        label: 'Active Users',
        data: data.activeUsersPerDay.data,
        backgroundColor: PIE_COLORS,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: barOpts('Active Users')
  });
}

// ══════════════════════════════════════════════
// 3. REVENUE & BOOKINGS
// ══════════════════════════════════════════════
function buildRevenueBookings(data) {
  // Revenue bar
  buildChart('revenue-bar', {
    type: 'bar',
    data: {
      labels: data.revenuePerMonth.labels,
      datasets: [{
        label: 'Revenue (USD)',
        data: data.revenuePerMonth.data,
        backgroundColor: data.revenuePerMonth.data.map((_, i) =>
          i === 9 ? GOLD : GOLD_ALPHA.replace('0.15', '0.7')   // highlight October peak
        ),
        borderColor: GOLD,
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      ...barOpts('Revenue (USD)'),
      plugins: {
        ...barOpts('Revenue (USD)').plugins,
        tooltip: {
          callbacks: {
            label: ctx => ' $' + fmt(ctx.raw)
          }
        }
      },
      scales: {
        ...barOpts('Revenue (USD)').scales,
        y: {
          ...barOpts('Revenue (USD)').scales.y,
          ticks: {
            callback: v => '$' + fmtK(v)
          }
        }
      }
    }
  });

  // Booking pie
  buildChart('booking-pie', {
    type: 'pie',
    data: {
      labels: data.bookingDistribution.labels,
      datasets: [{
        data: data.bookingDistribution.data,
        backgroundColor: PIE_COLORS,
        borderWidth: 2,
        borderColor: '#fff',
        hoverOffset: 12,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { font: { size: 11 }, boxWidth: 12, padding: 12 }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)} (${
              Math.round(ctx.raw / ctx.dataset.data.reduce((a, b) => a + b, 0) * 100)
            }%)`
          }
        }
      }
    }
  });

  // Booking summary list
  const container  = document.getElementById('booking-summary');
  const total      = data.bookingDistribution.data.reduce((a, b) => a + b, 0);
  data.bookingDistribution.labels.forEach((label, i) => {
    const val  = data.bookingDistribution.data[i];
    const pct  = Math.round(val / total * 100);
    container.innerHTML += `
      <div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px">
          <span style="font-size:0.82rem;font-weight:600;color:var(--text-700)">${label}</span>
          <span style="font-size:0.78rem;color:var(--text-500)">${fmt(val)} · ${pct}%</span>
        </div>
        <div style="height:6px;background:var(--bg-muted);border-radius:3px;overflow:hidden">
          <div style="width:${pct}%;height:100%;background:${PIE_COLORS[i]};border-radius:3px"></div>
        </div>
      </div>`;
  });
}

// ══════════════════════════════════════════════
// 4. DESTINATION INSIGHTS
// ══════════════════════════════════════════════
function buildDestinations(data) {
  const dest = data.topDestinations;
  const max  = Math.max(...dest.visitors);

  // Bar chart
  buildChart('dest-bar', {
    type: 'bar',
    data: {
      labels: dest.labels,
      datasets: [{
        label: 'Visitors',
        data: dest.visitors,
        backgroundColor: PIE_COLORS,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      ...barOpts('Visitors'),
      indexAxis: 'y',
      scales: {
        x: { grid: { color: 'rgba(229,218,200,.4)' }, ticks: { callback: v => fmtK(v) } },
        y: { grid: { display: false } },
      }
    }
  });

  // Table
  const tbody = document.getElementById('dest-table-body');
  dest.labels.forEach((name, i) => {
    const pct = Math.round(dest.visitors[i] / max * 100);
    tbody.innerHTML += `
      <tr>
        <td><span class="dest-rank ${i < 3 ? 'top' : ''}">${i + 1}</span></td>
        <td style="font-weight:600">${name}</td>
        <td>${fmt(dest.visitors[i])}</td>
        <td>
          <div class="bar-mini">
            <div class="bar-mini-track"><div class="bar-mini-fill" style="width:${pct}%"></div></div>
            <span class="bar-mini-val">${pct}%</span>
          </div>
        </td>
      </tr>`;
  });
}

// ══════════════════════════════════════════════
// 5. SEASONAL TRENDS
// ══════════════════════════════════════════════
function buildSeasonalTrends(data) {
  const st = data.seasonalTrends;

  buildChart('seasonal-line', {
    type: 'line',
    data: {
      labels: st.labels,
      datasets: [
        {
          label: '2024',
          data: st.tourists2024,
          borderColor: GOLD,
          backgroundColor: GOLD_ALPHA,
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: GOLD,
          fill: true,
          tension: 0.4,
        },
        {
          label: '2023',
          data: st.tourists2023,
          borderColor: GOLD_DARK,
          backgroundColor: 'rgba(168,135,58,0.08)',
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: GOLD_DARK,
          borderDash: [6, 4],
          fill: false,
          tension: 0.4,
        }
      ]
    },
    options: {
      ...lineOpts('Visitors'),
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: { font: { size: 12 }, boxWidth: 14, padding: 20, color: '#6B5740' }
        }
      }
    }
  });

  // Month ranking cards
  const months   = st.labels;
  const visitors = st.tourists2024;
  const sorted   = months
    .map((m, i) => ({ month: m, v: visitors[i] }))
    .sort((a, b) => b.v - a.v);

  const container = document.getElementById('month-ranking');
  const colors    = [GOLD, GOLD_LIGHT, GOLD_DARK, '#D4A043'];
  sorted.forEach((item, i) => {
    container.innerHTML += `
      <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;text-align:center;${i<4?'border-top:3px solid '+colors[Math.min(i,3)]:''}">
        <div style="font-size:1.2rem;margin-bottom:4px">${getMoonPhase(item.month)}</div>
        <div style="font-size:0.78rem;font-weight:700;color:var(--text-900)">${item.month}</div>
        <div style="font-size:1rem;font-weight:800;color:${i<4?colors[Math.min(i,3)]:'var(--text-500)'};margin-top:4px">${fmtK(item.v)}</div>
        <div style="font-size:0.68rem;color:var(--text-500)">visitors</div>
        ${i < 3 ? `<span style="font-size:0.65rem;font-weight:700;background:${colors[i]};color:#fff;padding:2px 8px;border-radius:20px;margin-top:6px;display:inline-block">#${i+1}</span>` : ''}
      </div>`;
  });
}

function getMoonPhase(month) {
  const map = { Jan:'❄️',Feb:'🌤',Mar:'🌸',Apr:'☀️',May:'🌞',Jun:'🔆',Jul:'☀️',Aug:'🌅',Sep:'🍂',Oct:'⭐',Nov:'🌙',Dec:'❄️' };
  return map[month] || '📅';
}

// ══════════════════════════════════════════════
// 6. MAP VISUALIZATION
// ══════════════════════════════════════════════
function buildMap(data) {
  const container = document.getElementById('map-container');
  const pinsEl    = document.getElementById('map-pins');
  const statsEl   = document.getElementById('map-stats');

  if (!container || !pinsEl) return;

  const mapW = container.offsetWidth  || 800;
  const mapH = container.offsetHeight || 380;

  // Egypt bounding box (approximate)
  const LAT_MIN = 22, LAT_MAX = 31.5;
  const LNG_MIN = 25, LNG_MAX = 35;

  function project(lat, lng) {
    const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * (mapW * 0.72) + mapW * 0.12;
    const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (mapH * 0.82) + mapH * 0.07;
    return { x, y };
  }

  const maxVisitors = Math.max(...data.mapDestinations.map(d => d.tourists));

  data.mapDestinations.forEach(dest => {
    const { x, y } = project(dest.lat, dest.lng);
    const size      = 14 + Math.round((dest.tourists / maxVisitors) * 22);
    const color     = dest.tourists >= 30000 ? GOLD
                    : dest.tourists >= 15000 ? GOLD_DARK
                    : '#6B5740';

    const pin = document.createElement('div');
    pin.className = 'map-pin';
    pin.style.left = x + 'px';
    pin.style.top  = y + 'px';
    pin.innerHTML  = `
      <div class="map-tooltip">${dest.name}: ${fmt(dest.tourists)} visitors</div>
      <div class="map-pin-dot" style="width:${size}px;height:${size}px;background:${color}"></div>`;
    pinsEl.appendChild(pin);
  });

  // Stats below map (top 3)
  data.mapDestinations.slice(0, 6).forEach(dest => {
    statsEl.innerHTML += `
      <div class="map-stat">
        <div class="map-stat-name">📍 ${dest.name}</div>
        <div class="map-stat-val">${fmtK(dest.tourists)}</div>
        <div class="map-stat-sub">visitors</div>
      </div>`;
  });
}

// ══════════════════════════════════════════════
// 7. RECENT BOOKINGS TABLE
// ══════════════════════════════════════════════
function buildRecentBookings(data) {
  const tbody  = document.getElementById('bookings-tbody');
  const badge  = document.getElementById('bookings-count');
  const rows   = data.recentBookings;

  if (badge) badge.textContent = rows.length + ' records';

  rows.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td style="font-weight:700;color:var(--gold)">${r.id}</td>
        <td style="font-weight:600">${r.tourist}</td>
        <td>${r.destination}</td>
        <td style="color:var(--text-500)">${r.type}</td>
        <td style="color:var(--text-500)">${r.date}</td>
        <td style="font-weight:700">$${fmt(r.amount)}</td>
        <td><span class="badge ${r.status}">${r.status}</span></td>
      </tr>`;
  });
}

// ══════════════════════════════════════════════
// CHART OPTION HELPERS
// ══════════════════════════════════════════════
function lineOpts(label) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      tooltip: {
        callbacks: {
          label: ctx => ` ${label}: ${fmt(ctx.raw)}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(229,218,200,.4)' },
        ticks: { font: { size: 11 }, callback: v => fmtK(v) }
      }
    }
  };
}

function barOpts(label) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      tooltip: {
        callbacks: {
          label: ctx => ` ${label}: ${fmt(ctx.raw)}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(229,218,200,.4)' },
        ticks: { font: { size: 11 }, callback: v => fmtK(v) }
      }
    }
  };
}
