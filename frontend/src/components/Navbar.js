import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Hidden Gems', href: '#gems' },
    { label: 'Map', href: '#map' },
    { label: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-night-950/95 backdrop-blur-md py-3 shadow-lg shadow-black/20' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cream-300 to-cream-400 flex items-center justify-center text-lg">
            🏜️
          </div>
          <span className="font-heading font-bold text-xl text-white tracking-tight">DESERTIA</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link.label}>
              <a href={link.href} className="text-sm font-medium text-white/60 hover:text-white transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-5 py-2 text-sm font-semibold text-white/80 border border-white/20 rounded-full hover:bg-white/10 transition-all">
            Sign In
          </button>
          <button className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg shadow-cream-300/25 hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-night-950/98 backdrop-blur-xl border-t border-white/5 overflow-hidden transition-all duration-300 ${
        mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
               className="text-base font-medium text-white/70 hover:text-white py-2">
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-white/10">
            <button className="w-full py-2.5 text-sm font-semibold text-white/80 border border-white/20 rounded-full hover:bg-white/10">
              Sign In
            </button>
            <button className="w-full py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cream-300 to-cream-400 rounded-full shadow-lg">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
