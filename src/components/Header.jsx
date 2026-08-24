import React, { useState, useEffect } from 'react';
import { translations } from '../translations';

function Header({ lang, setLang, theme, setTheme, scrollY }) {
  const t = translations[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const isScrolled = scrollY > 50;

  useEffect(() => {
    const sections = ['about', 'skills', 'projects', 'experience', 'testimonials', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#skills', label: t.skills },
    { href: '#projects', label: t.projects },
    { href: '#experience', label: t.experience },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-[#0a0a1a]/90 backdrop-blur-xl shadow-lg shadow-purple-900/10 border-b border-purple-500/10'
            : 'bg-white/90 backdrop-blur-xl shadow-lg shadow-gray-200/50 border-b border-gray-200/50'
          : 'bg-transparent'
      }`}
    >
      {/* Skip to Main Content link for Screen Readers & Keyboard Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-purple-600 focus:text-white focus:rounded-lg shadow-xl"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#about"
          aria-label="Qosimjon Portfolio Home"
          className="relative text-2xl font-black tracking-tight group focus-visible:outline-2 focus-visible:outline-purple-500 rounded-lg px-1"
        >
          <span className="text-gradient animate-gradient">PORTFOLIO</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Desktop navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-purple-500 ${
                  isActive
                    ? theme === 'dark'
                      ? 'text-purple-300 bg-purple-500/15'
                      : 'text-purple-700 bg-purple-100'
                    : theme === 'dark'
                    ? 'text-gray-300 hover:text-white hover:bg-white/5'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <label htmlFor="language-select" className="sr-only">
            Select Language
          </label>
          <select
            id="language-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Select language"
            className={`select select-sm text-xs font-semibold rounded-full px-3 py-1 border-0 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-500 ${
              theme === 'dark'
                ? 'bg-white/10 text-gray-200 hover:bg-white/15'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            <option value="uz" className={theme === 'dark' ? 'bg-[#0a0a1a] text-white' : 'bg-white text-gray-900'}>UZ</option>
            <option value="ru" className={theme === 'dark' ? 'bg-[#0a0a1a] text-white' : 'bg-white text-gray-900'}>RU</option>
            <option value="en" className={theme === 'dark' ? 'bg-[#0a0a1a] text-white' : 'bg-white text-gray-900'}>EN</option>
          </select>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-lg transition-all duration-300 focus-visible:outline-2 focus-visible:outline-purple-500 ${
              theme === 'dark'
                ? 'bg-white/10 hover:bg-yellow-500/20 text-yellow-400'
                : 'bg-gray-100 hover:bg-indigo-100 text-indigo-600'
            }`}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-purple-500 ${
              theme === 'dark'
                ? 'bg-white/10 hover:bg-white/15 text-gray-300'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            <span aria-hidden="true" className={`transition-transform duration-300 ${mobileOpen ? 'rotate-90' : ''}`}>
              {mobileOpen ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className={`px-6 pb-4 flex flex-col gap-1 ${
            theme === 'dark' ? 'bg-[#0a0a1a]/95' : 'bg-white/95'
          }`}
        >
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-purple-500 ${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-white hover:bg-white/5'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
