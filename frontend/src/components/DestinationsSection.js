import React from 'react';

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
    <div className="aspect-[4/3] bg-gray-200" />
    <div className="p-5 space-y-3">
      <div className="h-3 w-20 bg-gray-200 rounded-full" />
      <div className="h-5 w-3/4 bg-gray-200 rounded" />
      <div className="h-3 w-full bg-gray-200 rounded" />
      <div className="h-3 w-2/3 bg-gray-200 rounded" />
      <div className="flex gap-2 pt-1">
        <div className="h-5 w-14 bg-gray-200 rounded-full" />
        <div className="h-5 w-16 bg-gray-200 rounded-full" />
      </div>
    </div>
  </div>
);

const DestinationCard = ({ destination }) => {
  const { title, location, rating, image, description, tags } = destination;
  return (
    <div className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer aspect-[4/3]">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
        <span className="text-amber-300 text-sm">★</span>
        <span className="text-sm font-bold text-white">{rating}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex gap-2 mb-2">
          {tags.map(tag => (
            <span key={tag} className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              tag === 'Popular' ? 'bg-cream-300 text-white' : 'bg-white/20 backdrop-blur-sm text-white'
            }`}>
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-heading font-bold text-xl text-white mb-1">{title}</h3>
        <p className="text-sm text-white/70 line-clamp-2">{description}</p>
      </div>
    </div>
  );
};

const DestinationsSection = ({ destinations, loading }) => {
  return (
    <section className="py-24 bg-gradient-to-b from-cream-50 to-cream-100" id="destinations">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="section-label">🏜️ Popular Destinations</div>
          <h2 className="section-title">Egypt's Desert Wonders</h2>
          <p className="section-subtitle">Explore the most breathtaking desert locations across Egypt</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {destinations.map(dest => <DestinationCard key={dest.id} destination={dest} />)}
          </div>
        )}

        <div className="text-center mt-10">
          <button className="px-7 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg shadow-cream-300/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Explore All Destinations →
          </button>
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
