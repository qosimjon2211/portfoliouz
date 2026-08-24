import React, { useState, useEffect, useRef } from 'react';
import { translations } from '../translations';

function Contact({ lang, theme }) {
  const t = translations[lang];
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.website) return;

    if (!formData.name.trim() || !isValidEmail(formData.email) || !formData.message.trim()) {
      setStatus('invalid');
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/send-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', website: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact section"
      className={`py-24 px-6 lg:px-20 transition-colors duration-500 ${
        isDark ? 'bg-[#0a0a1a]' : 'bg-[#f8fafc]'
      }`}
    >
      <div className="max-w-4xl mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
            isDark ? 'bg-green-500/10 text-green-300 border border-green-500/20' : 'bg-green-100 text-green-800 border border-green-200'
          }`}>
            <span aria-hidden="true">✉️ </span>{t.contactSubtitle}
          </span>
          <h2 className={`text-4xl lg:text-5xl font-extrabold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {t.contactTitle}
          </h2>
        </div>

        <div className={`grid md:grid-cols-5 gap-8 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700`}>
          {/* Contact Info */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white shadow-sm border border-gray-100'}`}>
              <span aria-hidden="true" className="text-2xl mb-3 block">📧</span>
              <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>Email</p>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>qosimjon2211@gmail.com</p>
            </div>
            <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white shadow-sm border border-gray-100'}`}>
              <span aria-hidden="true" className="text-2xl mb-3 block">📍</span>
              <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>Location</p>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Tashkent, Uzbekistan</p>
            </div>
            <div className={`p-6 rounded-2xl ${isDark ? 'glass' : 'bg-white shadow-sm border border-gray-100'}`}>
              <span aria-hidden="true" className="text-2xl mb-3 block">⏰</span>
              <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>Availability</p>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Mon — Sat, 9:00 — 19:00</p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            aria-label="Contact form"
            className={`md:col-span-3 p-8 rounded-3xl flex flex-col gap-4 ${
              isDark ? 'glass border-white/[0.06]' : 'bg-white shadow-lg border border-gray-100'
            }`}
          >
            {status === 'success' && (
              <div
                role="alert"
                aria-live="polite"
                className={`p-4 rounded-xl text-sm font-medium ${
                  isDark ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-green-100 text-green-800 border border-green-200'
                }`}
              >
                ✅ {t.successMsg}
              </div>
            )}
            {status === 'error' && (
              <div
                role="alert"
                aria-live="polite"
                className={`p-4 rounded-xl text-sm font-medium ${
                  isDark ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-red-100 text-red-800 border border-red-200'
                }`}
              >
                ❌ {t.errorMsg}
              </div>
            )}
            {status === 'invalid' && (
              <div
                role="alert"
                aria-live="polite"
                className={`p-4 rounded-xl text-sm font-medium ${
                  isDark ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                ⚠️ {t.validationMsg}
              </div>
            )}

            <div>
              <label htmlFor="contact-name" className="sr-only">
                {t.namePlaceholder}
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                required
                aria-required="true"
                autoComplete="name"
                maxLength={80}
                className={`w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 ${
                  isDark
                    ? 'bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:border-purple-500/50'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:border-purple-300'
                }`}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                {t.emailPlaceholder}
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                required
                aria-required="true"
                autoComplete="email"
                maxLength={100}
                className={`w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 ${
                  isDark
                    ? 'bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:border-purple-500/50'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:border-purple-300'
                }`}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                {t.messagePlaceholder}
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                required
                aria-required="true"
                maxLength={1000}
                rows={5}
                className={`w-full px-5 py-3.5 rounded-xl text-sm outline-none resize-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 ${
                  isDark
                    ? 'bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:border-purple-500/50'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:border-purple-300'
                }`}
              />
            </div>

            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <button
              type="submit"
              disabled={loading}
              aria-label={loading ? t.sendingBtn : t.sendBtn}
              className="relative w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden focus-visible:outline-2 focus-visible:outline-purple-500"
            >
              {loading && (
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
              )}
              <span className="relative z-10">{loading ? t.sendingBtn : t.sendBtn}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
