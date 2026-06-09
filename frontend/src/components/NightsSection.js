import React from 'react';

const NightsSection = ({ nights, loading }) => {
  return (
    <section className="py-24 relative" style={{ background: 'linear-gradient(180deg, #0F1720 0%, #1A2332 100%)' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cream-200 bg-cream-300/15 px-4 py-2 rounded-full mb-4">
            ⭐ Night Adventures
          </div>
          <h2 className="section-title-white">Desert Nights</h2>
          <p className="section-subtitle-white">
            Experience the magic of Egypt's night sky, where the Milky Way stretches across the horizon and ancient stories come alive around the campfire.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 animate-pulse">
                <div className="w-12 h-12 rounded-lg bg-white/10 mb-4" />
                <div className="h-5 w-32 bg-white/10 rounded mb-2" />
                <div className="h-3 w-full bg-white/10 rounded" />
                <div className="h-3 w-2/3 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {nights.map(night => (
              <div key={night.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-cream-300/20 flex items-center justify-center text-2xl mb-4">
                  {night.icon}
                </div>
                <h3 className="font-heading font-semibold text-lg text-white mb-2">{night.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{night.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Quote */}
        <div className="text-center mt-14 max-w-xl mx-auto">
          <div className="text-4xl text-cream-300 opacity-50 mb-4">✦</div>
          <p className="text-lg italic text-white/50 leading-relaxed">
            "In the desert, the night sky becomes a cathedral of stars, and the silence speaks louder than words."
          </p>
        </div>
      </div>
    </section>
  );
};

export default NightsSection;
