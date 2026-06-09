import React from 'react';

const iconColors = [
  'bg-cream-300/20 text-cream-300',
  'bg-blue-400/20 text-blue-400',
  'bg-cream-400/20 text-cream-400',
  'bg-green-400/20 text-green-400',
  'bg-purple-400/20 text-purple-400',
  'bg-orange-400/20 text-orange-400',
];

const WhySection = ({ whyUs, loading }) => {
  return (
    <section className="py-24 bg-night-900" id="about">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cream-200 bg-cream-300/15 px-4 py-2 rounded-full mb-4">
            🎯 Why Us
          </div>
          <h2 className="section-title-white">Why Choose Desertia?</h2>
          <p className="section-subtitle-white">
            The most advanced desert exploration platform for discovering, booking, and experiencing Egypt's hidden wonders.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white/5 border border-white/8 rounded-2xl p-6 animate-pulse">
                <div className="w-10 h-10 rounded-lg bg-white/10 mb-4" />
                <div className="h-5 w-32 bg-white/10 rounded mb-2" />
                <div className="h-3 w-full bg-white/10 rounded mb-1" />
                <div className="h-3 w-2/3 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUs.map((item, i) => (
              <div key={item.id} className="bg-white/5 border border-white/8 rounded-2xl p-6 hover:bg-white/8 hover:-translate-y-1 hover:border-white/15 transition-all duration-300">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg mb-4 ${iconColors[i % iconColors.length]}`}>
                  {item.icon}
                </div>
                <h4 className="font-heading font-semibold text-base text-white mb-2">{item.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed mb-3">{item.description}</p>
                <a href="#" className="text-xs font-semibold text-cream-300 uppercase tracking-wider hover:text-cream-400 transition-colors">
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <button className="px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg shadow-cream-300/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Explore Desertia's Features →
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
