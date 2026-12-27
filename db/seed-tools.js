/**
 * Seed 4 tools baru yang diadaptasi dari TOOLS WEB.zip
 * (LyricsCodeV2, MediaDownloader, QRCode, dll) ke tabel tools.
 * Jalankan: node db/seed-tools.js
 */
require('dotenv').config();
const { getDb } = require('./database');

const tools = [
  {
    name: 'Lyrics Code V2',
    category: 'Music',
    icon: '🎵',
    kind: 'js',
    endpoint: null,
    js_code: `// Lyrics Code V2 placeholder - isi kode asli dari frontend jika perlu`,
    fields: JSON.stringify([]),
    is_premium: 0
  },
  {
    name: 'Media Downloader',
    category: 'Download',
    icon: '⬇️',
    kind: 'js',
    endpoint: null,
    js_code: `// Media Downloader placeholder`,
    fields: JSON.stringify([]),
    is_premium: 0
  },
  {
    name: 'QR Code Generator',
    category: 'Utility',
    icon: '📱',
    kind: 'js',
    endpoint: null,
    js_code: `// QR Code Generator placeholder`,
    fields: JSON.stringify([]),
    is_premium: 0
  },
  {
    name: 'Video Tools',
    category: 'Video',
    icon: '🎬',
    kind: 'js',
    endpoint: null,
    js_code: `// Video Tools placeholder`,
    fields: JSON.stringify([]),
    is_premium: 0
  }
];

async function main() {
  const db = await getDb();
  for (const t of tools) {
    const existing = await db.execute({
      sql: 'SELECT id FROM tools WHERE name = ?',
      args: [t.name]
    });
    if (existing.rows.length) {
      console.log(`Tool "${t.name}" sudah ada, skip.`);
      continue;
    }
    await db.execute({
      sql: `INSERT INTO tools (name, category, icon, kind, endpoint, js_code, fields, is_premium, enabled)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      args: [t.name, t.category, t.icon, t.kind, t.endpoint, t.js_code, t.fields, t.is_premium]
    });
    console.log(`Tool "${t.name}" ditambahkan.`);
  }
  console.log('Seed tools selesai.');
}

main().catch(err => { console.error(err); process.exit(1); });
