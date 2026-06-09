import React from 'react';

const moods = [
  { icon: '🔥', title: 'Adventure', desc: 'Dune bashing, camel treks & desert safaris', color: 'bg-mood-adventure' },
  { icon: '🕊️', title: 'Peace', desc: 'Silent dunes, starlit nights & meditation', color: 'bg-mood-peace' },
  { icon: '✨', title: 'Luxury', desc: 'Eco-lodges, private camps & gourmet dining', color: 'bg-mood-luxury' },
  { icon: '🧘', title: 'Spiritual', desc: 'Ancient trails, sacred sites & retreats', color: 'bg-mood-spiritual' },
];

const MoodSection = () => {
  return (
    <section className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <div className="section-label">✨ Choose Your Vibe</div>
          <h2 className="section-title">Find Your Desert Mood</h2>
          <p className="section-subtitle">Every mood meets something different. What calls to you?</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {moods.map((mood) => (
            <div key={mood.title}
                 className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
              <div className={`w-14 h-14 rounded-xl ${mood.color} flex items-center justify-center text-2xl mx-auto mb-4`}>
                {mood.icon}
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{mood.title}</h3>
              <p className="text-sm text-night-600">{mood.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoodSection;
