/**
 * Seed 4 tools baru yang diadaptasi dari TOOLS WEB.zip
 * (LyricsCodeV2, MemeStarboy, MemeTanda, PaperVideo)
 *
 * Versi ini dibuat agar JALAN di browser (customjs),
 * karena original butuh Node + canvas native + ffmpeg.
 *
 * Jalankan: node db/seed-tools.js
 */
require('dotenv').config();
const { getDb } = require('./database');

const tools = [
  {
    id: 'ct-lyrics-finder-v2',
    name: 'Lyrics Finder V2',
    category: 'Musik',
    icon: 'music-2',
    kind: 'customjs',
    is_premium: 0,
    fields: [
      { k: 'title', l: 'Judul Lagu', ph: 'Contoh: Shape of You' },
      { k: 'artist', l: 'Artis (opsional)', ph: 'Contoh: Ed Sheeran' }
    ],
    jsCode: `
const title = (v.title || '').trim();
const artist = (v.artist || '').trim();
if (!title) return '<p style="color:#f66">Masukkan judul lagu dulu.</p>';

const q = encodeURIComponent(artist ? title + ' ' + artist : title);
const apis = [
  'https://api.lyrics.ovh/v1/' + encodeURIComponent(artist || ' ') + '/' + encodeURIComponent(title),
  'https://lyrist.vercel.app/api/' + q
];

async function tryFetch(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

let lyrics = null;
let source = '';

// Coba lyrics.ovh dulu
let data = await tryFetch(apis[0]);
if (data && data.lyrics) {
  lyrics = data.lyrics;
  source = 'lyrics.ovh';
}

// Fallback lyrist
if (!lyrics) {
  data = await tryFetch(apis[1]);
  if (data && (data.lyrics || data.plainLyrics)) {
    lyrics = data.lyrics || data.plainLyrics;
    source = 'lyrist';
  }
}

if (!lyrics) {
  return `
    <div style="padding:16px;background:#1a1a1a;border-radius:12px;color:#eee">
      <p style="color:#f66;margin:0 0 8px">Lyrics tidak ditemukan.</p>
      <p style="margin:0;font-size:13px;opacity:.7">Coba judul + artis yang lebih spesifik, atau cek ejaan.</p>
    </div>
  `;
}

const safe = esc(lyrics).replace(/\n/g, '<br>');
return `
  <div style="padding:16px;background:#0f0f0f;border-radius:12px;border:1px solid #333;color:#eee;max-height:420px;overflow:auto">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <strong style="font-size:15px">${esc(title)}${artist ? ' — ' + esc(artist) : ''}</strong>
      <span style="font-size:11px;opacity:.5">via ${source}</span>
    </div>
    <div style="font-size:14px;line-height:1.7;white-space:pre-wrap;font-family:ui-monospace,monospace">${safe}</div>
  </div>
`;
`.trim()
  },
  {
    id: 'ct-meme-starboy',
    name: 'Meme Starboy Style',
    category: 'Meme',
    icon: 'star',
    kind: 'customjs',
    is_premium: 0,
    fields: [
      { k: 'img', l: 'URL Gambar', ph: 'https://...jpg / png' },
      { k: 'text', l: 'Teks Overlay (opsional)', ph: 'STARBOY' }
    ],
    jsCode: `
const imgUrl = (v.img || '').trim();
const text = (v.text || 'STARBOY').trim().toUpperCase();
if (!imgUrl) return '<p style="color:#f66">Masukkan URL gambar dulu.</p>';

return new Promise((resolve) => {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');

    // Background merah gelap khas Starboy
    ctx.fillStyle = '#1a0505';
    ctx.fillRect(0, 0, size, size);

    // Gambar + duotone biru
    ctx.drawImage(img, 0, 0, size, size);
    const id = ctx.getImageData(0, 0, size, size);
    const d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = d[i]*0.3 + d[i+1]*0.59 + d[i+2]*0.11;
      d[i]   = Math.min(255, gray * 0.35);      // R rendah
      d[i+1] = Math.min(255, gray * 0.45);      // G
      d[i+2] = Math.min(255, gray * 1.1 + 40);  // B lebih kuat
    }
    ctx.putImageData(id, 0, 0);

    // Overlay gelap
    ctx.fillStyle = 'rgba(10,0,30,0.35)';
    ctx.fillRect(0, 0, size, size);

    // Teks besar
    ctx.fillStyle = '#e8e8ff';
    ctx.font = 'bold 64px Impact, Arial Black, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,80,0.8)';
    ctx.shadowBlur = 12;
    ctx.fillText(text, size/2, size - 70);

    const dataUrl = c.toDataURL('image/jpeg', 0.92);
    resolve(`<img src="${dataUrl}" style="max-width:100%;border-radius:12px;display:block;margin:0 auto" alt="starboy meme">`);
  };
  img.onerror = () => resolve('<p style="color:#f66">Gagal load gambar. Pastikan URL valid & allow CORS, atau coba gambar lain.</p>');
  img.src = imgUrl;
});
`.trim()
  },
  {
    id: 'ct-meme-tanda',
    name: 'Meme Tanda (Tall)',
    category: 'Meme',
    icon: 'message-square-text',
    kind: 'customjs',
    is_premium: 0,
    fields: [
      { k: 'top', l: 'Teks Atas', ph: 'Kalau dia bilang...' },
      { k: 'bottom', l: 'Teks Bawah', ph: 'Tapi kenyataan:' },
      { k: 'color', l: 'Warna Teks', ph: '#ffffff' }
    ],
    jsCode: `
const top = (v.top || 'Teks atas').trim();
const bottom = (v.bottom || 'Teks bawah').trim();
const color = (v.color || '#ffffff').trim();

const W = 540, H = 960;
const c = document.createElement('canvas');
c.width = W; c.height = H;
const ctx = c.getContext('2d');

// Background gradient gelap
const g = ctx.createLinearGradient(0, 0, 0, H);
g.addColorStop(0, '#0d0d1a');
g.addColorStop(1, '#1a0a0a');
ctx.fillStyle = g;
ctx.fillRect(0, 0, W, H);

// Garis dekorasi
ctx.strokeStyle = 'rgba(255,255,255,0.08)';
ctx.lineWidth = 1;
for (let y = 40; y < H; y += 40) {
  ctx.beginPath(); ctx.moveTo(30, y); ctx.lineTo(W-30, y); ctx.stroke();
}

function wrapText(text, maxWidth, font) {
  ctx.font = font;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

ctx.fillStyle = color;
ctx.textAlign = 'center';
ctx.shadowColor = 'rgba(0,0,0,0.7)';
ctx.shadowBlur = 8;

// Teks atas
let lines = wrapText(top, W - 80, 'bold 36px system-ui, sans-serif');
ctx.font = 'bold 36px system-ui, sans-serif';
let y = 180;
lines.forEach(l => { ctx.fillText(l, W/2, y); y += 48; });

// Garis tengah
ctx.strokeStyle = 'rgba(255,100,100,0.4)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(80, H/2);
ctx.lineTo(W-80, H/2);
ctx.stroke();

// Teks bawah
lines = wrapText(bottom, W - 80, 'bold 36px system-ui, sans-serif');
y = H/2 + 80;
lines.forEach(l => { ctx.fillText(l, W/2, y); y += 48; });

const dataUrl = c.toDataURL('image/png');
return `<img src="${dataUrl}" style="max-width:100%;border-radius:12px;display:block;margin:0 auto" alt="meme tanda">`;
`.trim()
  },
  {
    id: 'ct-paper-lyric',
    name: 'Paper Lyric Preview',
    category: 'Video',
    icon: 'clapperboard',
    kind: 'customjs',
    is_premium: 0,
    fields: [
      { k: 'lyric', l: 'Lirik (satu baris)', ph: 'I just wanna be yours' },
      { k: 'title', l: 'Judul Lagu (opsional)', ph: 'Arctic Monkeys' }
    ],
    jsCode: `
const lyric = (v.lyric || 'Write your lyric here').trim();
const title = (v.title || '').trim();

const W = 540, H = 960;
const c = document.createElement('canvas');
c.width = W; c.height = H;
const ctx = c.getContext('2d');

// Background kertas gelap
ctx.fillStyle = '#121212';
ctx.fillRect(0, 0, W, H);

// Texture kertas halus
for (let i = 0; i < 3000; i++) {
  const x = Math.random() * W;
  const y = Math.random() * H;
  ctx.fillStyle = `rgba(255,255,255,${Math.random()*0.03})`;
  ctx.fillRect(x, y, 1, 1);
}

// Judul kecil di atas
if (title) {
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = '18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title.toUpperCase(), W/2, 80);
}

// Lirik besar di tengah
ctx.fillStyle = '#f5f0e6';
ctx.font = 'bold 42px Georgia, "Times New Roman", serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

function wrap(text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line); line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

const lines = wrap(lyric, W - 100);
const lineH = 58;
const startY = H/2 - ((lines.length - 1) * lineH) / 2;
lines.forEach((l, i) => {
  ctx.fillText(l, W/2, startY + i * lineH);
});

// Garis bawah tipis
ctx.strokeStyle = 'rgba(245,240,230,0.25)';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(100, H - 120);
ctx.lineTo(W - 100, H - 120);
ctx.stroke();

ctx.fillStyle = 'rgba(255,255,255,0.3)';
ctx.font = '14px system-ui';
ctx.fillText('PAPER LYRIC PREVIEW', W/2, H - 80);

const dataUrl = c.toDataURL('image/png');
return `
  <div style="text-align:center">
    <img src="${dataUrl}" style="max-width:100%;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.4)" alt="paper lyric">
    <p style="font-size:12px;opacity:.6;margin-top:10px">Ini preview statis. Versi full video butuh ffmpeg di server.</p>
  </div>
`;
`.trim()
  }
];

async function main() {
  const db = await getDb();
  console.log('Seed tools baru...');

  for (const t of tools) {
    const existing = await db.execute({ sql: 'SELECT id FROM tools WHERE id = ?', args: [t.id] });
    if (existing.rows.length) {
      // update
      await db.execute({
        sql: `UPDATE tools SET name=?, category=?, icon=?, kind=?, js_code=?, fields=?, is_premium=?, enabled=1, updated_at=datetime('now') WHERE id=?`,
        args: [t.name, t.category, t.icon, t.kind, t.jsCode, JSON.stringify(t.fields), t.is_premium, t.id]
      });
      console.log('  updated:', t.name);
    } else {
      await db.execute({
        sql: `INSERT INTO tools (id, name, category, icon, kind, endpoint, js_code, fields, enabled, is_premium, created_by)
              VALUES (?, ?, ?, ?, ?, '', ?, ?, 1, ?, 'seed')`,
        args: [t.id, t.name, t.category, t.icon, t.kind, t.jsCode, JSON.stringify(t.fields), t.is_premium]
      });
      console.log('  inserted:', t.name);
    }
  }
  console.log('Selesai. 4 tools baru siap.');
}

main().catch(e => { console.error(e); process.exit(1); });
