require('dotenv').config();
const bcrypt = require('bcryptjs');
const { getDb } = require('./database');

async function main() {
  const db = getDb();
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  if (password === 'admin123') {
    console.warn('WARNING: pakai password default "admin123". Ganti ADMIN_PASSWORD di env sebelum production!');
  }

  const existing = await db.execute({ sql: 'SELECT id FROM admins WHERE username = ?', args: [username] });
  if (existing.rows.length) {
    console.log(`Admin "${username}" sudah ada, tidak dibuat ulang. Kalau lupa password, hapus barisnya dari tabel admins lalu seed ulang.`);
    return;
  }

  const hash = bcrypt.hashSync(password, 12);
  await db.execute({ sql: 'INSERT INTO admins (username, password_hash) VALUES (?, ?)', args: [username, hash] });
  console.log(`Admin "${username}" berhasil dibuat. Sekarang bisa login lewat menu Admin di situs.`);
}

main().catch(err => { console.error(err); process.exit(1); });
