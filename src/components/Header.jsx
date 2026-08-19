import React from 'react';
import { translations } from '../translations';

function Header({ lang, setLang, theme, setTheme }) {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-opacity-80 border-b border-[#800020]/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a className="text-2xl font-black text-[#800020]">PORTFOLIO.</a>

        <div className="hidden md:flex gap-6 font-medium">
          <a href="#about" className="hover:text-[#800020]">{t.about}</a>
          <a href="#skills" className="hover:text-[#800020]">{t.skills}</a>
          <a href="#projects" className="hover:text-[#800020]">{t.projects}</a>
          <a href="#contact" className="hover:text-[#800020]">{t.contact}</a>
        </div>

        {/* SETTINGS (Til va Tema) */}
        <div className="flex items-center gap-3">
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value)}
            className="select select-sm border-[#800020]/30 bg-transparent text-sm focus:outline-none"
          >
            <option value="uz" className="text-black">UZ</option>
            <option value="ru" className="text-black">RU</option>
            <option value="en" className="text-black">EN</option>
          </select>

          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="btn btn-sm btn-circle btn-ghost border border-[#800020]/30"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;