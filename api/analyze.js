// Vercel serverless function: POST /api/analyze  { image: <base64>, mime: "image/jpeg" }
// Keeps the Gemini API key on the server (env GEMINI_API_KEY) so judges and users
// never need their own key. Optional env GEMINI_MODEL (default gemini-3.8-flash).
const { buildPrompt } = require('../prompt.js');

const MODELS = [process.env.GEMINI_MODEL || 'gemini-3.8-flash', 'gemini-3.6-flash'];

function todayIST() {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'no_server_key' });

  const { image, mime } = req.body || {};
  if (!image || typeof image !== 'string') return res.status(400).json({ error: 'image missing' });
  if (image.length > 4_000_000) return res.status(413).json({ error: 'image too large' });
  const safeMime = /^image\/(jpeg|png|webp)$/.test(mime) ? mime : 'image/jpeg';

  const body = {
    contents: [{ parts: [{ text: buildPrompt(todayIST()) }, { inline_data: { mime_type: safeMime, data: image } }] }],
    generationConfig: { responseMimeType: 'application/json' }
  };

  let lastErr = 'unknown';
  for (const model of [...new Set(MODELS)]) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body)
      });
      const j = await r.json();
      if (!r.ok) { lastErr = (j.error && j.error.message) || r.status; continue; }
      const text = (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
      return res.status(200).json({ text, model });
    } catch (e) { lastErr = e.message; }
  }
  return res.status(502).json({ error: String(lastErr) });
};
