import React from 'react';
import { translations } from '../translations';

function Footer({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const socialLinks = [
    { name: 'GitHub', label: 'GitHub profile', icon: 'GH', href: 'https://github.com/qosimjon2211' },
    { name: 'LinkedIn', label: 'LinkedIn profile', icon: 'LI', href: 'https://linkedin.com' },
    { name: 'Telegram', label: 'Telegram channel', icon: 'TG', href: 'https://t.me/qosimjon' },
    { name: 'Instagram', label: 'Instagram profile', icon: 'IG', href: 'https://instagram.com' },
  ];

  return (
    <footer className={`relative py-16 px-6 transition-colors duration-500 ${
      isDark ? 'bg-[#060612] border-t border-white/5' : 'bg-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Logo & Desc */}
          <div className="text-center md:text-left">
            <span className="text-gradient text-2xl font-black animate-gradient">PORTFOLIO</span>
            <p className="text-gray-300 text-sm mt-2 max-w-xs">
              {t.footerDesc}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.name}
                className={`w-11 h-11 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-purple-400 ${
                  isDark
                    ? 'bg-white/5 text-gray-300 hover:bg-purple-500/20 hover:text-purple-300 border border-white/5 hover:border-purple-500/30'
                    : 'bg-gray-800 text-gray-200 hover:bg-purple-600 hover:text-white'
                }`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} PORTFOLIO. {t.footerRights}
          </p>
          <p className="text-xs text-gray-400">
            Built with React ⚛️ + Tailwind CSS 💨
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
