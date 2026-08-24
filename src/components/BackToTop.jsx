import React from 'react';

function BackToTop({ scrollY, theme }) {
  const isDark = theme === 'dark';
  const isVisible = scrollY > 400;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 focus-visible:outline-2 focus-visible:outline-purple-400 ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
      } ${
        isDark
          ? 'bg-purple-600 text-white hover:bg-purple-500 shadow-purple-500/25'
          : 'bg-purple-600 text-white hover:bg-purple-500 shadow-purple-500/25'
      }`}
      title="Back to top"
    >
      <span aria-hidden="true" className="text-xl">↑</span>
    </button>
  );
}

export default BackToTop;
