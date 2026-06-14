import Hero from '../components/Hero/Hero';
import DesertMood from '../components/DesertMood/DesertMood';
import EgyptWonders from '../components/EgyptWonders/EgyptWonders';
import DesertExperiences from '../components/DesertExperiences/DesertExperiences';
import DesertNights from '../components/DesertNights/DesertNights';
import DesertMap from '../components/DesertMap/DesertMap';
import ReadyCTA from '../components/ReadyCTA/ReadyCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <DesertMood />
      <EgyptWonders />
      <DesertExperiences />
      <DesertNights />
      <DesertMap />
      <ReadyCTA />
    </>
  );
}
