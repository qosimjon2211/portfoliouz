import React, { useEffect, useRef, useState } from 'react';
import { translations } from '../translations';

const projectColors = [
  { from: 'from-purple-600', to: 'to-blue-500', accent: '#7C3AED' },
  { from: 'from-cyan-500', to: 'to-teal-500', accent: '#06B6D4' },
  { from: 'from-pink-500', to: 'to-rose-500', accent: '#EC4899' },
  { from: 'from-amber-500', to: 'to-orange-500', accent: '#F59E0B' },
];

const projectIcons = ['🛒', '📊', '💼', '💬'];

function ProjectCard({ item, index, isDark }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const color = projectColors[index % projectColors.length];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`group relative rounded-3xl overflow-hidden transition-all duration-700 card-hover ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${isDark ? 'bg-white/[0.03] border border-white/[0.06]' : 'bg-white border border-gray-200 shadow-md'}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Top gradient area */}
      <div className={`relative h-52 bg-gradient-to-br ${color.from} ${color.to} flex items-center justify-center overflow-hidden`}>
        <div aria-hidden="true" className="absolute inset-0 bg-black/10" />

        {/* Pattern overlay */}
        <div aria-hidden="true" className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 w-32 h-32 border-2 border-white rounded-full" />
          <div className="absolute bottom-4 right-4 w-24 h-24 border-2 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white rounded-full" />
        </div>

        <span aria-hidden="true" className="text-6xl relative z-10 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">
          {projectIcons[index % projectIcons.length]}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {item.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          {item.desc}
        </p>

        {/* Tech tags */}
        {item.tech && (
          <div className="flex flex-wrap gap-2 mb-5">
            {item.tech.map((t) => (
              <span
                key={t}
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  isDark ? 'bg-white/10 text-purple-200 border border-white/10' : 'bg-gray-100 text-gray-800'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            aria-label={`Live Demo for ${item.title}`}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-purple-500 ${
              isDark
                ? 'bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 border border-purple-500/30'
                : 'bg-purple-100 text-purple-800 hover:bg-purple-200 border border-purple-200'
            }`}
          >
            {t.liveDemo || 'Demo'}
          </button>
          <button
            aria-label={`View Source Code for ${item.title}`}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyan-500 ${
              isDark
                ? 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/30'
                : 'bg-cyan-100 text-cyan-800 hover:bg-cyan-200 border border-cyan-200'
            }`}
          >
            {t.sourceCode || 'Code'}
          </button>
        </div>
      </div>
    </article>
  );
}

function Projects({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  return (
    <section
      id="projects"
      aria-label="Projects section"
      className={`py-24 px-6 lg:px-20 transition-colors duration-500 ${
        isDark ? 'bg-[#0d0d20]' : 'bg-[#f0f4f8]'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
            isDark ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20' : 'bg-purple-100 text-purple-800 border border-purple-200'
          }`}>
            <span aria-hidden="true">💼 </span>{t.projectsSubtitle}
          </span>
          <h2 className={`text-4xl lg:text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t.projectsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.projectsList.map((item, index) => (
            <ProjectCard key={index} item={item} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
