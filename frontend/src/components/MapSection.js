import React, { useState } from 'react';

const mapDots = [
  { top: '25%', left: '30%', color: '#60A5FA', title: 'Siwa Oasis' },
  { top: '35%', left: '55%', color: '#F87171', title: 'White Desert' },
  { top: '45%', left: '45%', color: '#F87171', title: 'Black Desert' },
  { top: '60%', left: '70%', color: '#60A5FA', title: 'Sinai Mountains' },
  { top: '50%', left: '65%', color: '#FBBF24', title: 'Crystal Mountain' },
  { top: '40%', left: '75%', color: '#FBBF24', title: 'Whispering Dunes' },
];

const MapSection = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-24 bg-night-900" id="map">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="section-title-white">Interactive Desert Map</h2>
          <p className="section-subtitle-white">Explore Egypt's most iconic desert locations</p>
        </div>

        <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-black/50 aspect-video"
             style={{ background: 'linear-gradient(135deg, #E8D5A3 0%, #D4A853 100%)' }}>
          {/* Map texture */}
          <div className="absolute inset-0 opacity-30 mix-blend-multiply">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80" alt="" className="w-full h-full object-cover" />
          </div>

          {/* Dots */}
          <div className="relative z-10 w-full h-full">
            {mapDots.map((dot, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full cursor-pointer map-pulse transition-transform hover:scale-150"
                style={{ top: dot.top, left: dot.left, backgroundColor: dot.color, color: dot.color }}
                onMouseEnter={() => setHovered(dot.title)}
                onMouseLeave={() => setHovered(null)}
                title={dot.title}
              >
                {hovered === dot.title && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-night-950 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20">
                    {dot.title}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-xl p-4 z-20">
            <h4 className="text-sm font-semibold text-night-900 mb-2">Legend</h4>
            <div className="flex items-center gap-2 text-xs text-night-600 mb-1">
              <span className="w-2 h-2 rounded-full bg-blue-400" /> Oasis
            </div>
            <div className="flex items-center gap-2 text-xs text-night-600 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-400" /> Desert
            </div>
            <div className="flex items-center gap-2 text-xs text-night-600">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Mountain
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
