import React from 'react';

const iconBgColors = [
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-amber-100 text-amber-600',
  'bg-pink-100 text-pink-600',
  'bg-indigo-100 text-indigo-600',
  'bg-orange-100 text-orange-600',
];

const ExperiencesSection = ({ experiences, loading }) => {
  return (
    <section className="py-24 bg-cream-50" id="experiences">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-label">🎯 Curated Experiences</div>
          <h2 className="section-title">Desert Experiences</h2>
          <p className="section-subtitle">From thrilling adventures to peaceful retreats, find your perfect desert experience</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-lg animate-pulse flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-gray-200 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 bg-gray-200 rounded" />
                  <div className="h-3 w-full bg-gray-200 rounded" />
                  <div className="h-3 w-16 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex gap-4 items-start">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl shrink-0 ${iconBgColors[i % iconBgColors.length]}`}>
                  {exp.icon}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-base mb-1">{exp.title}</h4>
                  <p className="text-sm text-night-600 mb-2">{exp.description}</p>
                  <a href={exp.link} className="text-sm font-semibold text-cream-400 hover:text-cream-500 transition-colors">
                    Explore →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <button className="px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg shadow-cream-300/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Explore All Experiences →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
