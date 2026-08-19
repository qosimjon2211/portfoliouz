import React from 'react';

function Footer() {
  return (
    <footer className="footer footer-center p-8 bg-[#800020] text-white">
      <div>
        <p className="font-bold text-lg">PORTFOLIO</p>
        <p className="text-sm text-white/80">© {new Date().getFullYear()} Barcha huquqlarhimoyalangan.</p>
      </div>
    </footer>
  );
}

export default Footer;