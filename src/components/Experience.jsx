import React, { useEffect, useRef, useState } from 'react';
import { translations } from '../translations';

function TimelineItem({ item, index, isDark }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`relative flex items-center gap-8 transition-all duration-700 ${
        visible ? 'opacity-100 translate-x-0' : `opacity-0 ${isLeft ? '-translate-x-12' : 'translate-x-12'}`
      } ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <div
          className={`p-6 rounded-2xl transition-all duration-300 ${
            isDark
              ? 'glass hover:border-purple-500/20'
              : 'bg-white shadow-md hover:shadow-lg border border-gray-100'
          }`}
        >
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isDark ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-800'
          }`}>
            {item.period}
          </span>
          <h3 className={`text-xl font-bold mt-3 mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {item.role}
          </h3>
          <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-cyan-300' : 'text-cyan-700'}`}>
            {item.company}
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {item.desc}
          </p>
        </div>
      </div>

      {/* Center dot */}
      <div aria-hidden="true" className="hidden md:flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full border-2 ${
          isDark ? 'border-purple-400 bg-purple-500/30' : 'border-purple-500 bg-purple-100'
        }`}>
          {visible && (
            <div className={`w-full h-full rounded-full animate-ping ${
              isDark ? 'bg-purple-400/50' : 'bg-purple-400/30'
            }`} />
          )}
        </div>
        {index < 2 && (
          <div className={`w-0.5 h-24 ${isDark ? 'bg-purple-500/20' : 'bg-purple-200'}`} />
        )}
      </div>

      {/* Empty space for alignment */}
      <div aria-hidden="true" className="hidden md:block flex-1" />
    </article>
  );
}

function Experience({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  return (
    <section
      id="experience"
      aria-label="Experience section"
      className={`py-24 px-6 lg:px-20 transition-colors duration-500 ${
        isDark ? 'bg-[#0a0a1a]' : 'bg-[#f8fafc]'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
            isDark ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-amber-100 text-amber-800 border border-amber-200'
          }`}>
            <span aria-hidden="true">📅 </span>{t.experienceSubtitle}
          </span>
          <h2 className={`text-4xl lg:text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t.experienceTitle}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {t.experienceList.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
