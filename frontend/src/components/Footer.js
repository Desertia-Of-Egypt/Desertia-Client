import React from 'react';

const Footer = () => {
  const exploreLinks = ['Destinations', 'Experiences', 'Hidden Gems', 'Travel Guides', 'Photography'];
  const planLinks = ['Trip Planner', 'Interactive Map', 'Weather Forecast', 'Safety Tips', 'Packing Lists'];
  const contactLinks = ['📍 Cairo, Egypt', '📧 hello@desertia.com', '📞 +20 123 456 7890', '💬 Live Chat', '📱 Mobile App'];

  return (
    <footer className="bg-night-950 py-16 pb-8 px-6 text-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cream-300 to-cream-400 flex items-center justify-center text-lg">
                🏜️
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">DESERTIA</span>
            </a>
            <p className="text-sm leading-relaxed mb-5 max-w-xs">
              Your intelligent companion for discovering Egypt's most breathtaking desert landscapes, hidden oases, and authentic Bedouin experiences.
            </p>
            <div className="flex gap-3">
              {['f', '📷', '𝕏', '▶'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-sm hover:bg-cream-300 hover:text-white transition-all">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider mb-5">Explore</h4>
            <ul className="space-y-3">
              {exploreLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-cream-300 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider mb-5">Plan</h4>
            <ul className="space-y-3">
              {planLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-cream-300 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-white uppercase tracking-wider mb-5">Contact</h4>
            <ul className="space-y-3">
              {contactLinks.map(link => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-cream-300 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">© 2026 Desertia. All rights reserved. Built with passion for Egypt's desert heritage.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(link => (
              <a key={link} href="#" className="text-xs hover:text-cream-300 transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
