import React, { useEffect, useState, useRef } from 'react';
import { translations } from '../translations';

function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return [count, ref];
}

function Typewriter({ texts, speed = 80, pause = 2000 }) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
        if (charIndex + 1 === currentText.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setDisplayText(currentText.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, pause]);

  return (
    <span>
      {displayText}
      <span aria-hidden="true" className="animate-pulse text-purple-400">|</span>
    </span>
  );
}

function Hero({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const [projects, projectsRef] = useCountUp(15);
  const [experience, experienceRef] = useCountUp(3);
  const [clients, clientsRef] = useCountUp(25);
  const [commits, commitsRef] = useCountUp(500);

  const stats = [
    { value: projects, ref: projectsRef, label: t.statsProjects, icon: '🚀' },
    { value: experience, ref: experienceRef, label: t.statsExperience, icon: '📅' },
    { value: clients, ref: clientsRef, label: t.statsClients, icon: '🤝' },
    { value: commits, ref: commitsRef, label: t.statsCommits, icon: '💻' },
  ];

  const typewriterTexts = lang === 'uz'
    ? ['React Developer', 'UI/UX Designer', 'Frontend Expert', 'Creative Coder']
    : lang === 'ru'
    ? ['React Разработчик', 'UI/UX Дизайнер', 'Frontend Эксперт', 'Креативный Кодер']
    : ['React Developer', 'UI/UX Designer', 'Frontend Expert', 'Creative Coder'];

  return (
    <section
      id="about"
      aria-label="About section"
      className={`relative min-h-screen flex items-center pt-20 overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#0a0a1a]' : 'bg-[#f8fafc]'
      }`}
    >
      {/* Background decorations */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-purple-500/5 rounded-full animate-spin-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-cyan-500/5 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Avatar / Visual */}
          <div className="flex-1 flex justify-center animate-fade-in-left">
            <div className="relative group">
              {/* Orbit rings */}
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 rounded-full border border-purple-500/20 animate-spin-slow" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full border border-cyan-500/15 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
              </div>

              {/* Main avatar */}
              <div className={`relative w-56 h-56 lg:w-72 lg:h-72 rounded-3xl flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-105 ${
                isDark ? 'glass glow-purple' : 'glass-light shadow-xl'
              }`}>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20" />
                <div className="relative text-center">
                  <span aria-hidden="true" className="text-6xl lg:text-7xl font-black text-gradient animate-gradient">{'</>'}</span>
                  <p className={`text-sm mt-2 font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Frontend Developer
                  </p>
                </div>
              </div>

              {/* Floating badges */}
              <div className={`absolute -top-4 -right-4 px-3 py-1.5 rounded-full text-xs font-bold animate-bounce-in ${
                isDark ? 'bg-purple-500/20 text-purple-200 border border-purple-500/30' : 'bg-purple-100 text-purple-800 border border-purple-200'
              }`} style={{ animationDelay: '0.5s' }}>
                React ⚛️
              </div>
              <div className={`absolute -bottom-4 -left-4 px-3 py-1.5 rounded-full text-xs font-bold animate-bounce-in ${
                isDark ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30' : 'bg-cyan-100 text-cyan-800 border border-cyan-200'
              }`} style={{ animationDelay: '0.7s' }}>
                Tailwind 🎨
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-right">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
              isDark ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20' : 'bg-purple-100 text-purple-800 border border-purple-200'
            }`}>
              <span aria-hidden="true" className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              {t.heroRole}
            </div>

            <h1 className={`text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {t.heroTitlePre}{' '}
              <span className="text-gradient animate-gradient">{t.heroTitleHighlight}</span>{' '}
              {t.heroTitlePost}
            </h1>

            <div className={`text-lg lg:text-xl mb-4 h-8 font-mono ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              <Typewriter texts={typewriterTexts} />
            </div>

            <p className={`text-lg leading-relaxed mb-8 max-w-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-purple-500"
              >
                <span className="relative z-10">{t.heroBtnProjects}</span>
                <div aria-hidden="true" className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
              </a>
              <a
                href="#contact"
                className={`px-8 py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-105 border-2 focus-visible:outline-2 focus-visible:outline-purple-500 ${
                  isDark
                    ? 'border-gray-700 text-gray-200 hover:border-purple-500 hover:text-purple-300 hover:bg-purple-500/10'
                    : 'border-gray-300 text-gray-800 hover:border-purple-500 hover:text-purple-700 hover:bg-purple-50'
                }`}
              >
                {t.heroBtnContact}
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              ref={stat.ref}
              className={`relative p-6 rounded-2xl text-center card-hover overflow-hidden ${
                isDark ? 'glass' : 'glass-light shadow-sm'
              }`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5" />
              <div className="relative">
                <span aria-hidden="true" className="text-2xl mb-2 block">{stat.icon}</span>
                <div className={`text-3xl lg:text-4xl font-black ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {stat.value}+
                </div>
                <div className={`text-sm mt-1 font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
