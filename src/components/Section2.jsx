import React from 'react';
import { translations } from '../translations';

function Section2({ lang }) {
  const t = translations[lang];

  const skills = [
    { name: 'HTML5 & CSS3', level: '95%' },
    { name: 'JavaScript (ES6+)', level: '85%' },
    { name: 'React.js', level: '80%' },
    { name: 'Tailwind CSS', level: '90%' },
    { name: 'DaisyUI', level: '90%' },
    { name: 'GitHub', level: '85%' },
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold text-center text-[#800020] mb-10">{t.skillsTitle}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="p-5 rounded-xl border border-[#800020]/20 bg-black/5 backdrop-blur-sm">
            <div className="flex justify-between mb-2 font-semibold">
              <span>{skill.name}</span>
              <span className="text-[#800020]">{skill.level}</span>
            </div>
            <progress className="progress progress-error w-full" value={skill.level.replace('%', '')} max="100"></progress>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Section2;