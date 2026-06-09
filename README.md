# 🏜️ Desertia — Full Travel Landing Page

A complete, modern, responsive travel landing page built with **React**, **Tailwind CSS**, and **Node.js/Express**.

---

## ✨ Sections Included

| Section | Description |
|---------|-------------|
| **Navbar** | Fixed navbar with scroll effect + mobile hamburger menu |
| **Hero** | Full-screen hero with desert background, stars, stats |
| **Mood** | 4 mood cards (Adventure, Peace, Luxury, Spiritual) |
| **Destinations** | 4 destination cards with image overlay, rating, tags |
| **Experiences** | 6 experience cards with icons |
| **Hidden Gems** | 3 alternating left/right featured spots |
| **Desert Nights** | 3 night activity cards + inspirational quote |
| **Interactive Map** | Styled map with pulsing dots + legend |
| **Why Choose Us** | 6 feature cards |
| **CTA** | Call-to-action with gradient background |
| **Footer** | 4-column footer with links |

---

## 🚀 Quick Start

### Backend
```bash
cd backend
npm install
npm start
# → http://localhost:3001
```

### Frontend
```bash
cd frontend
npm install
npm start
# → http://localhost:3000
```

---

## 📁 Project Structure

```
desertia-full/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/index.html
│   └── src/
│       ├── index.js
│       ├── index.css
│       ├── App.js
│       ├── services/api.js
│       └── components/
│           ├── Navbar.js
│           ├── Hero.js
│           ├── MoodSection.js
│           ├── DestinationsSection.js
│           ├── ExperiencesSection.js
│           ├── GemsSection.js
│           ├── NightsSection.js
│           ├── MapSection.js
│           ├── WhySection.js
│           ├── CTASection.js
│           └── Footer.js
└── README.md
```

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Tailwind CSS 3, Axios
- **Backend:** Node.js, Express, CORS
- **Fonts:** Inter, Poppins (Google Fonts)
- **Images:** Unsplash

---

## 📱 Responsive

- Desktop: 3–4 columns
- Tablet: 2 columns
- Mobile: 1 column + hamburger menu

---

## 🔧 API Endpoints

| Endpoint | Data |
|----------|------|
| `GET /api/destinations` | 4 destination cards |
| `GET /api/experiences` | 6 experience cards |
| `GET /api/gems` | 3 hidden gems |
| `GET /api/nights` | 3 night activities |
| `GET /api/why-us` | 6 why choose us features |
| `GET /api/health` | Health check |

---

## 🎨 Design

- **Light sections:** Cream background (`#FDF8F0`)
- **Dark sections:** Night blue (`#0F1720` → `#1A2332`)
- **Accent:** Desert gold (`#D4A853`)
- **Cards:** White with soft shadows, rounded corners
- **Hover:** Scale up + shadow increase
