import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ParticleField from './components/ParticleField';

const seoData = {
  uz: {
    title: "Qosimjon — Frontend Dasturchi | React & Veb Sayt Yaratish Portfolio",
    description: "Qosimjon - Zamonaviy va tezkor veb-saytlar yaratuvchi Frontend Dasturchi. React, JavaScript, Tailwind CSS va DaisyUI bo'yicha mutaxassis. Portfolio loyihalari va xizmatlar."
  },
  ru: {
    title: "Косимжон — Frontend Разработчик | React & Портфолио Сайтов",
    description: "Косимжон - Frontend разработчик современных и быстрых веб-сайтов. Специалист по React, JavaScript, Tailwind CSS и DaisyUI. Проекты и услуги."
  },
  en: {
    title: "Qosimjon — Frontend Developer | React & Web Development Portfolio",
    description: "Qosimjon - Professional Frontend Developer crafting fast, modern, and accessible web applications with React, JavaScript, and Tailwind CSS."
  }
};

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio_lang') || 'uz');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio_theme') || 'dark');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.setAttribute('lang', lang);

    const currentSeo = seoData[lang] || seoData.uz;
    document.title = currentSeo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', currentSeo.description);
    }
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('portfolio_theme', theme);
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }, [theme]);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 overflow-x-hidden ${
        theme === 'dark'
          ? 'bg-[#0a0a1a] text-gray-100'
          : 'bg-[#f8fafc] text-gray-900'
      }`}
    >
      {theme === 'dark' && <ParticleField />}

      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        scrollY={scrollY}
      />

      <main id="main-content">
        <Hero lang={lang} theme={theme} />
        <Skills lang={lang} theme={theme} />
        <Projects lang={lang} theme={theme} />
        <Experience lang={lang} theme={theme} />
        <Testimonials lang={lang} theme={theme} />
        <Contact lang={lang} theme={theme} />
      </main>

      <Footer lang={lang} theme={theme} />
      <BackToTop scrollY={scrollY} theme={theme} />
    </div>
  );
}

export default App;
