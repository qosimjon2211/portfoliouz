import React, { useEffect, useRef, useState } from 'react';
import { translations } from '../translations';

const skillsData = [
  { name: 'HTML5', level: 95, icon: '🌐', color: '#E44D26' },
  { name: 'CSS3', level: 92, icon: '🎨', color: '#264DE4' },
  { name: 'JavaScript', level: 88, icon: '⚡', color: '#F7DF1E' },
  { name: 'React', level: 85, icon: '⚛️', color: '#61DAFB' },
  { name: 'Tailwind CSS', level: 90, icon: '💨', color: '#38BDF8' },
  { name: 'DaisyUI', level: 88, icon: '🌼', color: '#5A0EF8' },
  { name: 'Git & GitHub', level: 85, icon: '🔀', color: '#F05032' },
  { name: 'Vite', level: 82, icon: '⚡', color: '#BD34FE' },
  { name: 'Node.js', level: 70, icon: '🟢', color: '#339933' },
  { name: 'TypeScript', level: 75, icon: '🔷', color: '#3178C6' },
  { name: 'REST APIs', level: 85, icon: '🔗', color: '#FF6C37' },
  { name: 'Responsive Design', level: 92, icon: '📱', color: '#FF6B6B' },
];

function SkillCard({ skill, index, isDark }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative p-5 rounded-2xl border transition-all duration-500 card-hover overflow-hidden ${
        isDark
          ? 'bg-white/[0.03] border-white/[0.06] hover:border-purple-500/30'
          : 'bg-white border-gray-200 hover:border-purple-300 shadow-sm'
      } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${skill.color}10, transparent 70%)` }}
      />

      <div className="relative flex items-center gap-3 mb-3">
        <span aria-hidden="true" className="text-2xl">{skill.icon}</span>
        <span className={`font-semibold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{skill.name}</span>
        <span className="ml-auto text-sm font-bold" style={{ color: skill.color }}>
          {visible ? skill.level : 0}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={visible ? skill.level : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} skill level`}
        className={`relative h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}
      >
        <div
          className="h-full rounded-full progress-animated"
          style={{
            width: visible ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`,
            transition: `width 1.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-50"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${skill.color}40 50%, transparent 100%)`,
            animation: visible ? 'shimmer 2.5s linear infinite' : 'none',
          }}
        />
      </div>
    </div>
  );
}

function Skills({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  return (
    <section
      id="skills"
      aria-label="Skills section"
      className={`py-24 px-6 lg:px-20 transition-colors duration-500 ${
        isDark ? 'bg-[#0a0a1a]' : 'bg-[#f8fafc]'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
            isDark ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' : 'bg-cyan-100 text-cyan-800 border border-cyan-200'
          }`}>
            <span aria-hidden="true">💡 </span>{t.skillsSubtitle}
          </span>
          <h2 className={`text-4xl lg:text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t.skillsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillsData.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
