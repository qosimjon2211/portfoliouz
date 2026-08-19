import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Section1 from './components/Section1';
import Section2 from './components/Section2';
import Section3 from './components/Section3';
import Section4 from './components/Section4';
import Footer from './components/Footer';

function App() {
  const [lang, setLang] = useState('uz');
  const [theme, setTheme] = useState('dark');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className={`min-h-screen relative transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#120307] text-[#f4e8e1]' : 'bg-[#FDFBF7] text-[#1c0d12]'
      }`}
    >
      {/* Dynamic Cursor */}
      <div
        className="fixed w-4 h-4 bg-[#800020] rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      <Header lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Section1 lang={lang} />
        <Section2 lang={lang} />
        <Section3 lang={lang} />
        <Section4 lang={lang} />
      </main>
      <Footer />
    </div>
  );
}

export default App;