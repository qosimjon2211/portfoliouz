import React, { useState } from 'react';

function Section4() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' yoki 'error'

  const TELEGRAM_BOT_TOKEN = "8738504289:AAG2EWfWPcr-cLDHC2V8vgkIb4sqnhjEdQc";
  const TELEGRAM_CHAT_ID = "6864073514";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const text = `📬 *Portfolio'dan yangi xabar!*\n\n👤 *Ism:* ${formData.name}\n📧 *Email:* ${formData.email}\n💬 *Xabar:* ${formData.message}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text,
          parse_mode: 'Markdown',
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#F5F0EB] px-6 lg:px-20">
      <div className="max-w-2xl mx-auto bg-[#FDFBF7] p-8 lg:p-12 rounded-2xl shadow-lg border border-[#800020]/15">
        <h2 className="text-3xl font-bold text-center text-[#800020] mb-2">Xabar Yuborish</h2>
        <p className="text-center text-[#6A6A6A] mb-8">Formani to'ldiring, xabaringiz to'g'ridan-to'g'ri Telegramimga boradi</p>

        {status === 'success' && (
          <div className="alert alert-success bg-green-100 border-green-400 text-green-800 mb-6">
            <span>Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman.</span>
          </div>
        )}

        {status === 'error' && (
          <div className="alert alert-error bg-red-100 border-red-400 text-red-800 mb-6">
            <span>Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ismingiz"
            required
            className="input input-bordered w-full bg-[#F5F0EB] border-[#800020]/20 focus:outline-[#800020]"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email manzilingiz"
            required
            className="input input-bordered w-full bg-[#F5F0EB] border-[#800020]/20 focus:outline-[#800020]"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Xabaringiz..."
            required
            className="textarea textarea-bordered w-full h-32 bg-[#F5F0EB] border-[#800020]/20 focus:outline-[#800020]"
          ></textarea>
          <button
            type="submit"
            disabled={loading}
            className="btn bg-[#800020] hover:bg-[#5c0017] text-white border-none w-full mt-2"
          >
            {loading ? 'Yuborilmoqda...' : 'Yuborish'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Section4;