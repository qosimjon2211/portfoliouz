// Bu fayl Vercel serverless function namunasi.
// Loyihangizda ushbu faylni "api/send-telegram.js" yo'liga joylashtiring
// (Vite + Vercel bilan deploy qilsangiz, "api" papkasi loyiha ildizida bo'lishi kerak).
//
// Netlify ishlatsangiz — xuddi shu logikani "netlify/functions/send-telegram.js"
// faylida, Netlify Functions formatida yozasiz (handler(event) shaklida).
//
// MUHIM: TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID endi bu yerda — serverda —
// muhit o'zgaruvchisi sifatida saqlanadi. Hosting platformangizning
// "Environment Variables" bo'limiga qo'shing, hech qachon kodga yozmang
// va hech qachon Git'ga (GitHub'ga) commit qilmang.
 
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
 
  const { name, email, message } = req.body || {};
 
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing fields' });
  }
 
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
 
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID muhit o\'zgaruvchisi topilmadi');
    return res.status(500).json({ error: 'Server misconfigured' });
  }
 
  const text =
    `📬 *Portfolio'dan yangi xabar!*\n\n` +
    `👤 *Ism:* ${name}\n` +
    `📧 *Email:* ${email}\n` +
    `💬 *Xabar:* ${message}`;
 
  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'Markdown',
      }),
    });
 
    if (!tgResponse.ok) {
      return res.status(502).json({ error: 'Telegram API error' });
    }
 
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal error' });
  }
}