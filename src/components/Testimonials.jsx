import React, { useEffect, useRef, useState } from 'react';
import { translations } from '../translations';

const avatarColors = ['#7C3AED', '#06B6D4', '#EC4899'];

function TestimonialCard({ item, index, isDark }) {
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
    <article
      ref={ref}
      className={`relative p-8 rounded-3xl transition-all duration-700 card-hover ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${isDark ? 'glass border-white/[0.06]' : 'bg-white shadow-lg border border-gray-100'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Quote icon */}
      <div
        aria-hidden="true"
        className={`absolute top-6 right-6 text-5xl font-serif leading-none select-none ${
          isDark ? 'text-white/5' : 'text-gray-200'
        }`}
      >
        "
      </div>

      {/* Stars */}
      <div
        role="img"
        aria-label={`Rating: ${item.rating} out of 5 stars`}
        className="flex gap-1 mb-4"
      >
        {Array.from({ length: item.rating }).map((_, i) => (
          <span key={i} aria-hidden="true" className="text-amber-400 text-sm">★</span>
        ))}
      </div>

      {/* Quote */}
      <p className={`text-sm leading-relaxed mb-6 relative z-10 ${
        isDark ? 'text-gray-300' : 'text-gray-700'
      }`}>
        "{item.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm select-none"
          style={{ background: `linear-gradient(135deg, ${avatarColors[index % avatarColors.length]}, ${avatarColors[index % avatarColors.length]}88)` }}
        >
          {item.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {item.name}
          </h3>
          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

function Testimonials({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  return (
    <section
      id="testimonials"
      aria-label="Testimonials section"
      className={`py-24 px-6 lg:px-20 transition-colors duration-500 ${
        isDark ? 'bg-[#0d0d20]' : 'bg-[#f0f4f8]'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
            isDark ? 'bg-pink-500/10 text-pink-300 border border-pink-500/20' : 'bg-pink-100 text-pink-800 border border-pink-200'
          }`}>
            <span aria-hidden="true">⭐ </span>{t.testimonialsSubtitle}
          </span>
          <h2 className={`text-4xl lg:text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t.testimonialsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonialsList.map((item, index) => (
            <TestimonialCard key={index} item={item} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
