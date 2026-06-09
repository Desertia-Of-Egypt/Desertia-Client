import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?w=1920&q=80"
          alt="Desert"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/60 via-night-950/40 to-night-950" />
      </div>

      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full star-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
            Discover Egypt's Hidden Sands
          </span>
        </div>

        <h1 className="font-heading font-extrabold text-5xl md:text-6xl text-white leading-tight mb-5">
          Discover<br /><span className="text-cream-300">Desertia</span>
        </h1>

        <p className="text-lg text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
          Immerse yourself in authentic Bedouin culture, luxury eco-camps, and breathtaking oases across Egypt's hidden sands.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg shadow-cream-300/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Start Your Journey
          </button>
          <button className="px-7 py-3 text-sm font-semibold text-white/80 border border-white/25 rounded-full hover:bg-white/10 hover:border-white/40 transition-all flex items-center gap-2">
            📍 Design a Journey
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8">
          {[
            { value: '15+', label: 'Destinations' },
            { value: '50+', label: 'Experiences' },
            { value: '4.9', label: 'Rating' },
          ].map((stat, i) => (
            <React.Fragment key={stat.label}>
              {i > 0 && <div className="w-px h-10 bg-white/15" />}
              <div className="text-center">
                <div className="font-heading font-bold text-2xl text-white">{stat.value}</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
