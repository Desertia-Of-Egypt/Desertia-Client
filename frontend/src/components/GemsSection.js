import React from 'react';

const GemsSection = ({ gems, loading }) => {
  return (
    <section className="py-24 relative overflow-hidden" id="gems" style={{ background: 'linear-gradient(180deg, #2D2418 0%, #1A2332 50%, #0F1720 100%)' }}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cream-200 bg-cream-300/15 px-4 py-2 rounded-full mb-4">
            💎 Secret Spots
          </div>
          <h2 className="section-title-white">Hidden Gems</h2>
          <p className="section-subtitle-white">Secret places known only to locals and true explorers</p>
        </div>

        {loading ? (
          <div className="space-y-10">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="aspect-video rounded-2xl bg-white/5 animate-pulse" />
                <div className="space-y-3">
                  <div className="h-3 w-32 bg-white/10 rounded-full" />
                  <div className="h-6 w-3/4 bg-white/10 rounded" />
                  <div className="h-4 w-full bg-white/10 rounded" />
                  <div className="h-4 w-2/3 bg-white/10 rounded" />
                  <div className="flex gap-3 pt-2">
                    <div className="h-8 w-24 bg-white/10 rounded-full" />
                    <div className="h-8 w-10 bg-white/10 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {gems.map((gem, i) => (
              <div key={gem.id} className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}>
                <div className={`rounded-2xl overflow-hidden shadow-2xl shadow-black/30 aspect-video ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img src={gem.image} alt={gem.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className={`${i % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                  <div className="text-xs font-semibold uppercase tracking-widest text-cream-300 mb-3">{gem.label}</div>
                  <h3 className="font-heading font-bold text-2xl text-white mb-3">{gem.title}</h3>
                  <p className="text-base text-white/60 leading-relaxed mb-5">{gem.description}</p>
                  <div className={`flex gap-3 ${i % 2 === 1 ? 'md:justify-end' : ''}`}>
                    <button className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full hover:shadow-lg hover:shadow-cream-300/25 hover:-translate-y-0.5 transition-all">
                      Discover
                    </button>
                    <button className="px-4 py-2 text-sm font-semibold text-white/60 bg-white/10 border border-white/20 rounded-full hover:bg-white/15 hover:text-white transition-all">
                      📍
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default GemsSection;
