/* Shared settings for the wishes pages. The key below is the public (anon) key:
   guests can only call the functions the database allows; private data is behind the PIN. */
window.EZ = (() => {
  const SB = 'https://dyjnryfsmqbyzojteain.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5am5yeWZzbXFieXpvanRlYWluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTY1MDMsImV4cCI6MjExMTg5MjUwM30.eePsfx1FYX0MxI-tBOdNAyDFM5BdJtU6snfEkSRLGyo';
  const H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  const SITE = 'https://akash-2176.github.io/goutham-kiruthika-engagement/';
  const COUPLE = { groom: 'Goutham', bride: 'Kiruthika', full: 'Goutham M & Kiruthika R', date: 'Monday, 14 December 2026' };
  const RX = { heart: '❤️', pray: '🙏', smile: '😊', tears: '🥹' };
  const pub = p => `${SB}/storage/v1/object/public/wishes/${p}`;
  async function rpc(fn, args) {
    const r = await fetch(`${SB}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }
  async function publicWishes(limit = 500) {
    const r = await fetch(`${SB}/rest/v1/wishes?select=id,name,message,audio_path,image_path,reaction,created_at&order=created_at.desc&limit=${limit}`, { headers: H });
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const who = w => (w.name || '').trim() || 'A well-wisher';
  const when = iso => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const qrSvg = (text, cell = 4) => { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: cell, margin: 0, scalable: true }); };
  return { SB, H, SITE, COUPLE, RX, pub, rpc, publicWishes, el, who, when, qrSvg };
})();
