import React from 'react';

function Section3() {
  const projects = [
    { id: 1, title: 'E-Commerce Platforma', desc: 'React va Tailwind CSS yordamida yaratilgan internet do\'kon.' },
    { id: 2, title: 'Admin Dashboard', desc: 'Boshqaruv paneli va tahliliy grafiklar interfeysi.' },
    { id: 3, title: 'Portfolio Sayt', desc: 'Shaxsiy portfolio va xizmatlar taqdimoti sayti.' },
  ];

  return (
    <section id="projects" className="py-20 bg-[#FDFBF7] px-6 lg:px-20">
      <h2 className="text-4xl font-bold text-center text-[#800020] mb-4">Loyihalarim</h2>
      <p className="text-center text-[#6A6A6A] mb-12">So'nggi bajargan ishlarimdan namunalar</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((item) => (
          <div key={item.id} className="card bg-[#F5F0EB] border border-[#800020]/10 shadow-md hover:-translate-y-2 transition-all duration-300">
            <div className="h-48 bg-[#EFEAE2] flex items-center justify-center rounded-t-2xl">
              <span className="text-[#800020] text-xl font-bold">{item.title}</span>
            </div>
            <div className="card-body">
              <h3 className="card-title text-[#800020]">{item.title}</h3>
              <p className="text-[#5A5A5A] text-sm">{item.desc}</p>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-sm bg-[#800020] hover:bg-[#5c0017] text-white border-none">Batafsil</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Section3;