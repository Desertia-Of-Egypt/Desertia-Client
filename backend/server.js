const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

// ─── DATA ────────────────────────────────────────────────────────────
const destinations = [
  {
    id: 1,
    title: "Siwa Oasis",
    location: "Western Desert, Egypt",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1539650116455-251d9a063595?w=800&q=80",
    description: "Ancient salt lakes and palm groves in Egypt's most isolated oasis",
    tags: ["Oasis", "Popular"],
    price: "$120/night"
  },
  {
    id: 2,
    title: "White Desert",
    location: "Farafra, Egypt",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80",
    description: "Surreal chalk rock formations sculpted by wind over millennia",
    tags: ["Landscape", "Camping"],
    price: "$95/night"
  },
  {
    id: 3,
    title: "Sinai Mountains",
    location: "South Sinai, Egypt",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
    description: "Sacred peaks and Bedouin trails with panoramic Red Sea views",
    tags: ["Mountains", "Hiking"],
    price: "$85/night"
  },
  {
    id: 4,
    title: "Black Desert",
    location: "Bahariya, Egypt",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80",
    description: "Volcanic hills and dark dunes creating an otherworldly landscape",
    tags: ["Volcanic", "Unique"],
    price: "$75/night"
  }
];

const experiences = [
  { id: 1, title: "4x4 Safari", icon: "🚙", description: "Thrilling off-road adventures through golden dunes and hidden valleys", link: "#" },
  { id: 2, title: "Luxury Camping", icon: "⛺", description: "Glamping under the stars with premium amenities and service", link: "#" },
  { id: 3, title: "Stargazing", icon: "☀️", description: "Guided astronomy tours in the world's darkest skies", link: "#" },
  { id: 4, title: "Desert Hiking", icon: "🥾", description: "Guided treks through ancient trails and dramatic landscapes", link: "#" },
  { id: 5, title: "Sandboarding", icon: "🏂", description: "Ride the dunes on a board for an adrenaline-filled experience", link: "#" },
  { id: 6, title: "Photography", icon: "📸", description: "Capture the desert's beauty with professional photo tours", link: "#" }
];

const gems = [
  {
    id: 1,
    title: "The Whispering Dunes",
    label: "🌙 Night Experience",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80",
    description: "As winds sweep over these rare singing dunes near Siwa, you'll hear ethereal melodies that have captivated travelers for centuries. Experience the desert's natural symphony at sunset."
  },
  {
    id: 2,
    title: "Bedouin Tea Ceremony",
    label: "🫖 Cultural",
    image: "https://images.unsplash.com/photo-1542401886-65d6c61db217?w=800&q=80",
    description: "Join a traditional Bedouin family for an authentic tea ceremony in their ancestral tent. Learn ancient brewing techniques passed down through generations while sharing stories under the stars."
  },
  {
    id: 3,
    title: "Crystal Mountain Summit",
    label: "⛰️ Adventure",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    description: "A hidden mountain filled with sparkling natural crystals. This geological wonder offers breathtaking views and unique crystal formations found nowhere else in the desert."
  }
];

const nights = [
  { id: 1, title: "Stargazing", icon: "🔭", description: "Professional telescopes and expert guides reveal the secrets of the cosmos in zero-light-pollution skies." },
  { id: 2, title: "Desert Camping", icon: "⛺", description: "Sleep under a blanket of stars in luxury tents with all modern comforts and traditional touches." },
  { id: 3, title: "Night Safari", icon: "🌙", description: "Discover nocturnal desert wildlife and experience the silence of the dunes after dark." }
];

const whyUs = [
  { id: 1, title: "Smart Navigation", icon: "🧭", description: "AI-powered route optimization for the best desert experiences tailored to your preferences." },
  { id: 2, title: "Interactive Maps", icon: "🗺️", description: "Explore detailed topographical maps with real-time weather and terrain conditions." },
  { id: 3, title: "Premium Experiences", icon: "🎯", description: "Curated selection of verified luxury camps, guides, and exclusive activities." },
  { id: 4, title: "Real-Time Updates", icon: "📡", description: "Live weather alerts, road conditions, and safety notifications during your journey." },
  { id: 5, title: "Hidden Gems", icon: "🔮", description: "Access to secret locations and experiences not found on any other platform." },
  { id: 6, title: "Engaging Tours", icon: "🤝", description: "Connect with local Bedouin guides and authentic cultural experiences." }
];

// ─── ROUTES ──────────────────────────────────────────────────────────
app.get('/api/destinations', (req, res) => {
  res.json({ success: true, count: destinations.length, data: destinations });
});

app.get('/api/experiences', (req, res) => {
  res.json({ success: true, count: experiences.length, data: experiences });
});

app.get('/api/gems', (req, res) => {
  res.json({ success: true, count: gems.length, data: gems });
});

app.get('/api/nights', (req, res) => {
  res.json({ success: true, count: nights.length, data: nights });
});

app.get('/api/why-us', (req, res) => {
  res.json({ success: true, count: whyUs.length, data: whyUs });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Desertia API running on http://localhost:${PORT}`);
});
