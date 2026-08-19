import React from 'react';

function Section1() {
  return (
    <section id="about" className="hero min-h-[85vh] bg-[#FDFBF7] px-6 lg:px-20">
      <div className="hero-content flex-col lg:flex-row-reverse justify-between w-full gap-12">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#800020] to-[#A52A2A] rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-2xl bg-[#EFEAE2] flex items-center justify-center border border-[#800020]/20 shadow-xl overflow-hidden">
            <span className="text-[#800020] font-bold text-6xl">Dev</span>
          </div>
        </div>
        <div className="max-w-xl">
          <span className="text-[#800020] font-semibold tracking-widest uppercase text-sm">Frontend Developer</span>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-[#2A2A2A] mt-2 leading-tight">
            Zamonaviy va mukammal <span className="text-[#800020]">veb-saytlar</span> yarataman
          </h1>
          <p className="py-6 text-lg text-[#5A5A5A]">
            Foydalanuvchi uchun qulay, tekor va chiroyli interfeyslarni React, Tailwind CSS va DaisyUI yordamida ishlab chiqaman.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="btn bg-[#800020] hover:bg-[#5c0017] text-white border-none shadow-lg px-8">
              Loyihalar
            </a>
            <a href="#contact" className="btn btn-outline border-[#800020] text-[#800020] hover:bg-[#800020] hover:text-white border-2">
              Bog'lanish
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;