import React from 'react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden text-center" style={{ background: 'linear-gradient(135deg, #F5ECD8 0%, #E8D5A3 50%, #D4A853 100%)' }}>
      {/* Decorative glow */}
      <div className="absolute -top-1/2 -right-1/5 w-[600px] h-[600px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-xl mx-auto px-6">
        <div className="text-4xl mb-4">✦</div>
        <h2 className="font-heading font-bold text-3xl text-night-900 mb-4">
          Ready for Your<br />Desert Journey?
        </h2>
        <p className="text-base text-night-700 mb-8">
          Let our intelligent trip planner curate unique experiences just for you. From hidden oases to starlit camps, your adventure awaits.
        </p>
        <button className="px-8 py-3 text-sm font-semibold text-white bg-night-900 rounded-full hover:bg-night-950 hover:shadow-xl hover:-translate-y-0.5 transition-all">
          📅 Start Planning Your Adventure →
        </button>
      </div>
    </section>
  );
};

export default CTASection;
