import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MoodSection from './components/MoodSection';
import DestinationsSection from './components/DestinationsSection';
import ExperiencesSection from './components/ExperiencesSection';
import GemsSection from './components/GemsSection';
import NightsSection from './components/NightsSection';
import MapSection from './components/MapSection';
import WhySection from './components/WhySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import { fetchDestinations, fetchExperiences, fetchGems, fetchNights, fetchWhyUs } from './services/api';

function App() {
  const [data, setData] = useState({
    destinations: [],
    experiences: [],
    gems: [],
    nights: [],
    whyUs: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [destinations, experiences, gems, nights, whyUs] = await Promise.all([
          fetchDestinations(),
          fetchExperiences(),
          fetchGems(),
          fetchNights(),
          fetchWhyUs(),
        ]);
        setData({ destinations, experiences, gems, nights, whyUs });
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  return (
    <div className="font-body text-night-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <MoodSection />
      <DestinationsSection destinations={data.destinations} loading={loading} />
      <ExperiencesSection experiences={data.experiences} loading={loading} />
      <GemsSection gems={data.gems} loading={loading} />
      <NightsSection nights={data.nights} loading={loading} />
      <MapSection />
      <WhySection whyUs={data.whyUs} loading={loading} />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
